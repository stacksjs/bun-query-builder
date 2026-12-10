/**
 * Regression coverage for stacksjs/bun-query-builder#1067.
 *
 * `executeMigration` applied each `.sql` file with no transaction and no lock,
 * recording it afterwards. Two consequences, and they need different dialects
 * to observe, which is worth stating because it is not obvious:
 *
 *  - PARTIAL APPLICATION shows up on SQLite. The sqlite wrapper splits a file
 *    into statements and runs them one at a time, so a file that fails partway
 *    leaves the earlier statements committed. (Postgres does not reproduce it
 *    through this path: Bun sends the file as one multi-statement query, which
 *    the server already runs in an implicit transaction. The wrap still closes
 *    the apply/record gap there, and matters for anyone applying files another
 *    way — but the statement-level hole is a sqlite one.)
 *
 *  - CONCURRENT RUNS need a real pooled driver, so that half is gated on a live
 *    Postgres. SQLite has no advisory-lock primitive and a single-writer file,
 *    so it has no collision to prevent.
 */

import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { SQL } from 'bun'
import { describe, expect, it, setDefaultTimeout } from 'bun:test'

/*
 * Raised from bun:test's 5000ms default, which this file is not slow enough to
 * need and was failing against anyway.
 *
 * Every case here does real I/O — runs concurrent migrations against live Postgres and contends on its lock — so its duration tracks machine load
 * rather than the code under test. Normally about 870ms per test. Under load these crossed
 * the line and failed at 5001–5242ms, and the failing SET changed from run to
 * run, which is the signature of a budget rather than a bug: the runs that
 * produced them took 126–199s against a ~35s baseline.
 *
 * 30s absorbs that inflation while staying bounded enough that a genuine hang
 * fails instead of stalling CI. It governs hooks as well as test bodies, which
 * matters because a timed-out `beforeAll` fails the whole file rather than one
 * case — that is how one slow run here took out the next file too.
 *
 * Deliberately per-file rather than `--timeout` on the test script: that would
 * raise the budget for all 2552 tests, including the pure unit ones where
 * 5000ms is a useful signal that something is wrong.
 */
setDefaultTimeout(30_000)
import { PG_URL, probePostgres } from './pg'

const pgAvailable = await probePostgres()

const SRC = resolve(import.meta.dir, '../src/index.ts')


/** A throwaway workspace with a migrations directory. */
function workspace(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), 'qb-mig-'))
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'probe' }))
  const migrations = join(dir, 'database', 'migrations')
  mkdirSync(migrations, { recursive: true })
  for (const [name, body] of Object.entries(files))
    writeFileSync(join(migrations, name), body)
  return dir
}

function run(dir: string, name: string, script: string): { code: number, out: string, err: string } {
  const path = join(dir, name)
  const resultPath = join(dir, `${name}.result.json`)
  writeFileSync(path, script)
  const proc = Bun.spawnSync({
    cmd: ['bun', path],
    cwd: dir,
    stdout: 'pipe',
    stderr: 'pipe',
    env: { ...process.env, QB_TEST_RESULT_PATH: resultPath },
  })
  return {
    code: proc.exitCode ?? -1,
    out: existsSync(resultPath) ? readFileSync(resultPath, 'utf8').trim() : new TextDecoder().decode(proc.stdout).trim(),
    err: new TextDecoder().decode(proc.stderr).trim(),
  }
}

const lastJson = (out: string): any => JSON.parse(out.split('\n').filter(Boolean).at(-1) ?? '{}')

describe('migration atomicity (#1067)', () => {
  it('rolls the whole file back when one of its statements fails', () => {
    // Statement 1 is valid, statement 2 is not. Unwrapped, `mig_a` survives the
    // failure and the file is left neither applied nor cleanly re-runnable.
    const dir = workspace({
      '0000000001-partial.sql': [
        'CREATE TABLE mig_a (id INTEGER PRIMARY KEY);',
        'CREATE TABLE mig_b (id INTEGER PRIMARY KEY, oops NOT_A_TYPE CHECK());',
      ].join('\n'),
    })

    const result = run(dir, 'probe.ts', `
import { Database } from 'bun:sqlite'
import { setConfig, executeMigration } from ${JSON.stringify(SRC)}

setConfig({ dialect: 'sqlite', database: { database: './t.sqlite' }, verbose: false })
try { await executeMigration() } catch {}

const db = new Database('./t.sqlite')
// Explicit names, not a LIKE: 'mig_%' also matches the 'migrations' ledger.
const tables = db.query("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('mig_a','mig_b')").all()
await Bun.write(process.env.QB_TEST_RESULT_PATH!, JSON.stringify({ leftBehind: tables.map(r => r.name) }))
`)

    rmSync(dir, { recursive: true, force: true })
    if (result.code !== 0)
      throw new Error(`probe exited ${result.code}: ${result.err || result.out}`)

    // Was ['mig_a'] — the first statement had already committed.
    expect(lastJson(result.out).leftBehind).toEqual([])
  })

  it('applies a file that brackets its own transaction, instead of nesting one', () => {
    // SQLite's table-recreate recipe, as `SQLiteDriver.rebuildTable` emits it:
    // the foreign_keys pragma is ignored inside a transaction, so it has to
    // bracket one the file opens itself. Wrapping that raised `cannot start a
    // transaction within a transaction`, which meant no column whose type or
    // constraint changed could ever be migrated on SQLite.
    const dir = workspace({
      '0000000001-seed.sql': 'CREATE TABLE rebuilt (id INTEGER PRIMARY KEY, qty TEXT);\nINSERT INTO rebuilt (id, qty) VALUES (1, \'7\');',
      '0000000002-rebuild.sql': [
        'PRAGMA foreign_keys=OFF;',
        'BEGIN;',
        'CREATE TABLE "_qb_tmp_rebuilt" ("id" INTEGER PRIMARY KEY, "qty" INTEGER);',
        'INSERT INTO "_qb_tmp_rebuilt" ("id", "qty") SELECT "id", "qty" FROM "rebuilt";',
        'DROP TABLE "rebuilt";',
        'ALTER TABLE "_qb_tmp_rebuilt" RENAME TO "rebuilt";',
        'PRAGMA foreign_key_check;',
        'COMMIT;',
        'PRAGMA foreign_keys=ON;',
      ].join('\n'),
    })

    const result = run(dir, 'probe.ts', `
import { Database } from 'bun:sqlite'
import { setConfig, executeMigration } from ${JSON.stringify(SRC)}

setConfig({ dialect: 'sqlite', database: { database: './t.sqlite' }, verbose: false })
let error = ''
try { await executeMigration() } catch (e) { error = e instanceof Error ? e.message : String(e) }

const db = new Database('./t.sqlite')
const type = db.query("SELECT type FROM pragma_table_info('rebuilt') WHERE name = 'qty'").get()
const rows = db.query('SELECT qty FROM rebuilt').all()
const recorded = db.query("SELECT migration FROM migrations WHERE migration LIKE '%rebuild%'").all()
await Bun.write(process.env.QB_TEST_RESULT_PATH!, JSON.stringify({ error, type: type?.type, rows, recorded: recorded.length }))
`)

    rmSync(dir, { recursive: true, force: true })
    if (result.code !== 0)
      throw new Error(`probe exited ${result.code}: ${result.err || result.out}`)

    const outcome = lastJson(result.out)
    // Was: 'cannot start a transaction within a transaction'.
    expect(outcome.error).toBe('')
    expect(outcome.type).toBe('INTEGER')
    // The rebuild carried the row across rather than dropping it.
    expect(outcome.rows).toEqual([{ qty: 7 }])
    // Unwrapped is still recorded, or it would replay on the next run.
    expect(outcome.recorded).toBe(1)
  })

  it('preserves the migration ledger and restores foreign keys after a failed rebuild', () => {
    const dir = workspace({
      '0000000001-seed.sql': `
        CREATE TABLE parents (id INTEGER PRIMARY KEY);
        CREATE TABLE rebuilt (id INTEGER PRIMARY KEY, parent_id INTEGER);
        INSERT INTO rebuilt VALUES (1, 42);
      `,
    })
    try {
      const result = run(dir, 'probe.ts', `
import { writeFileSync } from 'node:fs'
import { createQueryBuilder, setConfig, executeMigrationWithReport } from ${JSON.stringify(SRC)}
import { SQLiteDriver } from ${JSON.stringify(resolve(import.meta.dir, '../src/drivers/sqlite.ts'))}

setConfig({ dialect: 'sqlite', database: { database: './t.sqlite' }, verbose: false })
await executeMigrationWithReport(undefined, { auditDrift: false })
const driver = new SQLiteDriver()
const column = { type: 'integer', isNullable: false, hasDefault: false, isUnique: false, isPrimaryKey: false }
const target = { table: 'rebuilt', indexes: [], columns: [
  { ...column, name: 'id', isPrimaryKey: true },
  { ...column, name: 'parent_id', references: { table: 'parents', column: 'id', onDelete: 'restrict' } },
] }
writeFileSync('database/migrations/0000000002-rebuild.sql', driver.rebuildTable({
  target, tempName: '_qb_tmp_rebuilt', columnSource: { id: 'id', parent_id: 'parent_id' },
}))
let error = ''
try { await executeMigrationWithReport(undefined, { auditDrift: false }) }
catch (cause) { error = String(cause) }
const qb = createQueryBuilder()
const foreignKeys = await qb.unsafe('PRAGMA foreign_keys').execute()
const recordedBeforeRetry = await qb.unsafe("SELECT migration FROM migrations WHERE migration LIKE '%rebuild%'").execute()
await qb.unsafe('INSERT INTO parents VALUES (42)').execute()
const retry = await executeMigrationWithReport(undefined, { auditDrift: false })
const rows = await qb.unsafe('SELECT * FROM rebuilt').execute()
const violations = await qb.unsafe('PRAGMA foreign_key_check').execute()
await Bun.write(process.env.QB_TEST_RESULT_PATH!, JSON.stringify({ error, foreignKeys, recordedBeforeRetry, executed: retry.executed, rows, violations }))
`)
      if (result.code !== 0)
        throw new Error(`probe exited ${result.code}: ${result.err || result.out}`)
      expect(lastJson(result.out)).toMatchObject({
        error: expect.stringMatching(/foreign_key_check/i),
        foreignKeys: [{ foreign_keys: 1 }],
        recordedBeforeRetry: [],
        executed: ['0000000002-rebuild.sql'],
        rows: [{ id: 1, parent_id: 42 }],
        violations: [],
      })
    }
    finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })
})

describe.skipIf(!pgAvailable)('migration locking (#1067)', () => {
  it('serialises concurrent runs instead of letting both apply', () => {
    // Both processes start against an empty ledger, so without the lock both
    // see the migration as pending, both run it, and the loser dies on
    // 'relation already exists'.
    // `pg_sleep` widens the window on purpose. Without it the two processes may
    // simply not overlap, and the test passes whether or not the lock exists —
    // a concurrency test that only sometimes exercises concurrency is worse
    // than none. One second is far longer than the other process needs to reach
    // the same point, so they are guaranteed to contend.
    const dir = workspace({
      '0000000001-concurrent.sql': [
        'SELECT pg_sleep(1);',
        'CREATE TABLE mig_concurrent (id serial primary key);',
      ].join('\n'),
    })

    writeFileSync(join(dir, 'worker.ts'), `
import { setConfig, executeMigration } from ${JSON.stringify(SRC)}
setConfig({ dialect: 'postgres', database: { url: ${JSON.stringify(PG_URL)} }, verbose: false })
await executeMigration()
`)

    const result = run(dir, 'probe.ts', `
import { SQL } from 'bun'
// Clear only this migration's traces — the ledger is shared with the rest of
// the suite, so dropping it wholesale would delete other files' bookkeeping.
const reset = new SQL(${JSON.stringify(PG_URL)})
await reset.unsafe('DROP TABLE IF EXISTS mig_concurrent')
// DROP the ledger, not just this file's row. Half the race being guarded here
// is in creating that table: \`CREATE TABLE IF NOT EXISTS\` is not atomic in
// Postgres, so concurrent boots collide in the system catalogue. Leaving the
// table in place means the workers never race to create it and the test cannot
// see that half at all — which is exactly why an earlier version passed
// locally while failing in CI. \`resetDatabase()\` drops this table routinely
// elsewhere in the suite, so this is consistent with how the shared database
// is already treated.
await reset.unsafe('DROP TABLE IF EXISTS migrations').catch(() => {})
await reset.end()

// Five, not two. The race this guards lives in the moments before the lock is
// held, so the odds of two processes colliding there are low enough that a
// two-worker version passed locally for a dozen runs while failing in CI. Five
// makes it reliable: with the ledger-creation race present, this reproduces in
// roughly one run out of three rather than one in twenty.
const workers = Array.from({ length: 5 }, () =>
  Bun.spawn({ cmd: ['bun', 'worker.ts'], cwd: process.cwd(), stdout: 'pipe', stderr: 'pipe' }))
const codes = await Promise.all(workers.map(w => w.exited))

// Count only THIS migration. The suite shares one Postgres database, so other
// files leave rows in the ledger and a total count is not ours to assert on.
const check = new SQL(${JSON.stringify(PG_URL)})
const [{ count }] = await check.unsafe(
  "SELECT count(*)::int as count FROM migrations WHERE migration = '0000000001-concurrent.sql'",
)
await check.unsafe('DROP TABLE IF EXISTS mig_concurrent')
await check.unsafe("DELETE FROM migrations WHERE migration = '0000000001-concurrent.sql'")
await check.end()
await Bun.write(process.env.QB_TEST_RESULT_PATH!, JSON.stringify({ codes, recorded: count }))
`)

    rmSync(dir, { recursive: true, force: true })
    if (result.code !== 0)
      throw new Error(`probe exited ${result.code}: ${result.err || result.out}`)

    const { codes, recorded } = lastJson(result.out)
    // Both succeed: the loser waits for the lock, then finds nothing pending.
    expect(codes).toEqual([0, 0, 0, 0, 0])
    // And it is recorded once, not twice.
    expect(recorded).toBe(1)
  })
})
