/**
 * A SELECT alias comes back in the case it was written, on Postgres as on
 * SQLite and MySQL.
 *
 * Postgres folds an unquoted identifier to lower case, an alias included, so
 * `select('round_trip as roundTrip')` answered `{ roundtrip: ... }` there and
 * `{ roundTrip: ... }` everywhere else. A caller reading `row.roundTrip` got
 * undefined on Postgres alone, with no error. The statement keeps the alias
 * unquoted, so an `orderBy` on it still matches; the rows get the key back.
 *
 * Runs in a subprocess: `config.dialect` is global and other test files pin it
 * to sqlite, which would mask the network-driver path entirely.
 */

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'bun:test'
import { foldedSelectAliases, restoreSelectAliasCase } from '../src/client'
import { PG_URL, probePostgres } from './pg'

const pgAvailable = await probePostgres()

describe('foldedSelectAliases', () => {
  it('maps the folded name of each mixed-case alias in the SELECT list to the alias', () => {
    expect(foldedSelectAliases('SELECT t.round_trip as roundTrip, address_points AS addressPoints, id as id FROM t')).toEqual(
      new Map([['roundtrip', 'roundTrip'], ['addresspoints', 'addressPoints']]),
    )
  })

  it('reads only the list before the statement\'s own FROM, and raw expressions in it', () => {
    expect(foldedSelectAliases('SELECT count(*) as rowCount, (SELECT max(x) as innerMax FROM u) as maxX FROM t JOIN v as someAlias ON true')).toEqual(
      new Map([['rowcount', 'rowCount'], ['innermax', 'innerMax'], ['maxx', 'maxX']]),
    )
  })

  it('leaves alone aliases folding does not change, two that fold together, and non-selects', () => {
    expect(foldedSelectAliases('SELECT a as total FROM t')).toBeNull()
    expect(foldedSelectAliases('SELECT a as fooBar, b as foobar_x, c as FOOBAR FROM t')).toBeNull()
    expect(foldedSelectAliases('UPDATE t SET a = 1')).toBeNull()
  })

  it('renames the folded keys and keeps a key the driver already returned as asked', () => {
    const rows = restoreSelectAliasCase([{ roundtrip: 1, id: 2 }, { roundTrip: 3, roundtrip: 4 }], new Map([['roundtrip', 'roundTrip']]))
    expect(rows).toEqual([{ roundTrip: 1, id: 2 }, { roundTrip: 3, roundtrip: 4 }])
  })
})

describe.skipIf(!pgAvailable)('SELECT alias case against live Postgres', () => {
  it('answers each alias in the case it was written, through every read', () => {
    const srcEntry = resolve(import.meta.dir, '../src/index.ts')
    const dir = mkdtempSync(join(tmpdir(), 'qb-alias-case-'))
    const scriptPath = join(dir, 'probe.ts')

    writeFileSync(scriptPath, `
import { SQL } from 'bun'
import { setConfig, resetConnection, createQueryBuilder, buildDatabaseSchema, buildSchemaMeta } from ${JSON.stringify(srcEntry)}

const URL = ${JSON.stringify(PG_URL)}
const failures = []
const check = (label, got, want) => {
  const g = JSON.stringify(got), w = JSON.stringify(want)
  if (g !== w) failures.push(label + ': got ' + g + ', want ' + w)
}

const raw = new SQL(URL)
await raw.unsafe('DROP TABLE IF EXISTS _qb_alias_case')
await raw.unsafe('CREATE TABLE _qb_alias_case (id int primary key, round_trip text, address_points int)')
await raw.unsafe(\`INSERT INTO _qb_alias_case VALUES (1, 'a', 10), (2, 'b', 20)\`)
await raw.end()

setConfig({ dialect: 'postgres', database: { url: URL } })
resetConnection()

const models = { _qb_alias_case: { columns: {
  id: { type: 'integer', isPrimaryKey: true }, round_trip: { type: 'string' }, address_points: { type: 'integer' },
} } }
const db = createQueryBuilder({
  schema: buildDatabaseSchema(models),
  meta: buildSchemaMeta(models),
  autoMigration: { enabled: false },
})

const q = () => db.selectFrom('_qb_alias_case').select(['_qb_alias_case.round_trip as roundTrip', 'address_points as addressPoints'])
check('execute', await q().orderBy('id', 'asc').execute(), [{ roundTrip: 'a', addressPoints: 10 }, { roundTrip: 'b', addressPoints: 20 }])
check('get', await q().orderBy('id', 'asc').get(), [{ roundTrip: 'a', addressPoints: 10 }, { roundTrip: 'b', addressPoints: 20 }])
check('first', await q().where('id', '=', 2).first(), { roundTrip: 'b', addressPoints: 20 })
check('pluck', await q().orderBy('id', 'asc').pluck('roundTrip'), ['a', 'b'])
// The alias is still unquoted in the statement, so ordering by it matches.
check('orderBy alias', (await q().orderBy('addressPoints', 'desc').get()).map(r => r.roundTrip), ['b', 'a'])
check('raw expression alias', await db.selectFrom('_qb_alias_case').select([db.raw('count(*)::int as rowCount')]).execute(), [{ rowCount: 2 }])

const cleanup = new SQL(URL)
await cleanup.unsafe('DROP TABLE IF EXISTS _qb_alias_case')
await cleanup.end()

if (failures.length) {
  console.error('FAILURES:\\\\n' + failures.join('\\\\n'))
  process.exit(1)
}
console.log('OK')
`)

    const proc = Bun.spawnSync({ cmd: ['bun', scriptPath], stdout: 'pipe', stderr: 'pipe', cwd: process.cwd(), env: { ...process.env } })
    const dec = new TextDecoder()
    const out = dec.decode(proc.stdout).trim()
    const err = dec.decode(proc.stderr).trim()
    rmSync(dir, { recursive: true, force: true })

    expect(proc.exitCode, `alias case pg probe failed.\nstdout: ${out}\nstderr: ${err}`).toBe(0)
    expect(out).toContain('OK')
  })
})
