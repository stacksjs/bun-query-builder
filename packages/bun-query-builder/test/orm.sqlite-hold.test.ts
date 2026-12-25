/**
 * A model call that needs a lock another transaction of the same process has
 * waits for it with the thread free (stacksjs/stacks#3757).
 *
 * Measured before the fix: the first case below stopped the process for the
 * whole `busy_timeout` and then rejected with SQLITE_BUSY.
 *
 * In a subprocess, because the model executor and the shared connection are
 * process-wide.
 */

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { expect, it, setDefaultTimeout } from 'bun:test'

setDefaultTimeout(30_000)

const srcEntry = resolve(import.meta.dir, '../src/index.ts')

const probe = `
import { Database } from 'bun:sqlite'
import { clearModelRegistry, createQueryBuilder, defineModel, getDatabase, resetConnection, setConfig } from ${JSON.stringify(srcEntry)}

const target = process.argv[2]
const failures = []
const check = (label, got, want) => {
  const g = JSON.stringify(got), w = JSON.stringify(want)
  if (g !== w) failures.push(label + ': got ' + g + ', want ' + w)
}
const raw = new Database(target, { create: true })
raw.run('PRAGMA journal_mode = WAL')
raw.run('CREATE TABLE people (id integer primary key autoincrement, name text)')
const committed = () => raw.query('SELECT name FROM people ORDER BY id').all().map(r => r.name)
const statements = []
setConfig({ dialect: 'sqlite', database: { database: target }, models: { timeoutMs: 400 }, hooks: {
  onQueryEnd: event => statements.push('end ' + event.kind),
  onQueryError: event => statements.push('error ' + event.kind),
} })
resetConnection()
clearModelRegistry()
const Person = defineModel({ name: 'Person', table: 'people', primaryKey: 'id', autoIncrement: true, attributes: { name: { fillable: true } } })
const db = createQueryBuilder({ meta: { models: {}, tables: {}, scopes: {}, primaryKeys: {}, modelToTable: {}, tableToModel: {}, relations: {} }, schema: {} })
const isPromise = value => typeof value?.then === 'function'
const timeout = () => getDatabase().query('PRAGMA busy_timeout').get().timeout

check('in place outside a transaction', Person.create({ name: 'first' }).get('name'), 'first')
const before = timeout()

// A transaction that has written waits; a model writes elsewhere meanwhile.
{
  let ticks = 0
  const ticking = setInterval(() => ticks++, 5)
  const tx = db.transaction(async (t) => {
    await t.unsafe("INSERT INTO people (name) VALUES ('in the transaction')")
    await Bun.sleep(120)
  }, { sqliteMode: 'immediate' })
  await Bun.sleep(10)
  // Needs no lock the transaction has, so it answers in place.
  check('read in place', Person.all().map(person => person.get('name')), ['first'])
  statements.length = 0
  const since = performance.now()
  const write = Person.create({ name: 'elsewhere' })
  check('returns at once', performance.now() - since < 50, true)
  check('is a promise', isPromise(write), true)
  const second = Person.create({ name: 'also elsewhere' })
  check('the row', (await write).get('name'), 'elsewhere')
  await second
  await tx
  clearInterval(ticking)
  check('the thread stayed free', ticks > 5, true)
  check('all are written', committed(), ['first', 'in the transaction', 'elsewhere', 'also elsewhere'])
  check('one insert each for the hooks, and none failed', statements.filter(s => s.includes('insert') || s.includes('error')), ['end insert', 'end insert'])
  check('busy_timeout is as it was', timeout(), before)
}

// The transaction rolls back: the write from elsewhere stands on its own.
{
  const tx = db.transaction(async (t) => {
    await t.unsafe("DELETE FROM people")
    await Bun.sleep(60)
    throw new Error('boom')
  }, { sqliteMode: 'immediate' }).catch(error => error.message)
  await Bun.sleep(10)
  await Person.create({ name: 'after a rollback' })
  check('rolled back', await tx, 'boom')
  check('kept', committed().at(-1), 'after a rollback')
}

// Inside its own transaction a model write answers in place and does not wait for itself.
await db.transaction(async (t) => {
  await Bun.sleep(5)
  const row = Person.create({ name: 'inside' })
  check('in place inside', isPromise(row), false)
}, { sqliteMode: 'immediate' })
check('committed with it', committed().at(-1), 'inside')

// A transaction that waits for the write that waits for it: refused after models.timeoutMs, not never.
{
  let start
  const elsewhere = new Promise(resolve => start = resolve).then(() => Person.create({ name: 'never' })).catch(error => error.code)
  await db.transaction(async () => {
    start()
    check('refused', await elsewhere, 'SQLITE_BUSY')
  }, { sqliteMode: 'immediate' })
  check('not written', committed().includes('never'), false)
}

// An error that is no lock is thrown where the call stands, transaction or not.
{
  const tx = db.transaction(async () => { await Bun.sleep(30) }, { sqliteMode: 'immediate' })
  await Bun.sleep(5)
  let message
  try { getDatabase(); Person.where('no_such_column', 1).get() } catch (error) { message = error.message }
  check('other errors', String(message).includes('no_such_column'), true)
  await tx
}

check('in place again', isPromise(Person.create({ name: 'last' })), false)
console.log(JSON.stringify(failures))
process.exit(0)
`

it('waits for a transaction elsewhere in the process without blocking it', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'qb-sqlite-hold-'))
  const child = (() => {
    writeFileSync(join(dir, 'probe.ts'), probe)
    return Bun.spawn([process.execPath, join(dir, 'probe.ts'), join(dir, 'app.sqlite')], { stdout: 'pipe', stderr: 'pipe' })
  })()
  try {
    const [out, err] = await Promise.all([new Response(child.stdout).text(), new Response(child.stderr).text()])
    expect({ failures: out.trim().split('\n').at(-1), err: out.trim() ? '' : err }).toEqual({ failures: '[]', err: '' })
  }
  finally {
    child.kill()
    rmSync(dir, { recursive: true, force: true })
  }
})
