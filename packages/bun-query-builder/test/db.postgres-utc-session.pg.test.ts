import { expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { PG_URL, probePostgres } from './pg'

/**
 * Every Postgres connection the builder opens runs in UTC.
 *
 * A timestamp written without a zone (`2026-12-01T13:05:09.123`) is how a
 * naive UTC value is spelled, and it is what applications built on this
 * library write. Postgres reads one going into a `timestamptz` column in the
 * SESSION's time zone, which is the server's unless the client says otherwise.
 * On a server set to Asia/Manila that value was stored 8 hours early, so a
 * lease heartbeat or an `updated_at` compared hours off against anything
 * written with an explicit zone. CI never saw it: its server runs in UTC.
 *
 * The connection now asks for UTC when it opens (a startup parameter, so it
 * holds on every pooled connection, not just the one a `SET` happens to reach).
 * The database here is created with Manila as its own default, so this fails
 * without the fix on any server, including a UTC one.
 */
const available = await probePostgres()

test.skipIf(!available)('the shared connection and the model layer both read a zone-less timestamp as UTC', () => {
  const directory = mkdtempSync(join(tmpdir(), 'qb-utc-session-'))
  const script = join(directory, 'check.ts')
  writeFileSync(script, `
import assert from 'node:assert/strict'
import { SQL } from 'bun'
import { clearModelRegistry, defineModel, resetConnection, setConfig } from ${JSON.stringify(resolve(import.meta.dir, '../src/index.ts'))}
import { getBunSql } from ${JSON.stringify(resolve(import.meta.dir, '../src/db.ts'))}

const adminUrl = new URL(${JSON.stringify(PG_URL)})
const admin = new SQL(adminUrl.href, { database: decodeURIComponent(adminUrl.pathname.slice(1)) })
const name = 'qb_utc_session_' + crypto.randomUUID().replaceAll('-', '')
const NAIVE = '2026-12-01T13:05:09.123'
const UTC = '2026-12-01 13:05:09.123'
await admin.unsafe('CREATE DATABASE "' + name + '"')
try {
  await admin.unsafe('ALTER DATABASE "' + name + '" SET timezone TO \\'Asia/Manila\\'')
  const target = new URL(adminUrl)
  target.pathname = '/' + name
  setConfig({ dialect: 'postgres', database: { url: target.href, pool: { max: 4 } } })
  resetConnection()

  const sql = getBunSql()
  try {
    const rows = await Promise.all(Array.from({ length: 4 }, () => sql.unsafe(
      "SELECT pg_backend_pid() AS pid, current_setting('TimeZone') AS zone, ('" + NAIVE + "'::timestamptz AT TIME ZONE 'UTC')::text AS stored FROM pg_sleep(0.2)",
    )))
    const seen = rows.map(result => result[0])
    assert.ok(new Set(seen.map(row => row.pid)).size > 1, 'the check must reach more than one pooled connection')
    assert.deepEqual([...new Set(seen.map(row => row.zone))], ['UTC'])
    assert.deepEqual([...new Set(seen.map(row => row.stored))], [UTC])

    await sql.unsafe('CREATE TABLE leases (id int primary key, heartbeat timestamptz)')
  }
  finally { await sql.close() }

  clearModelRegistry()
  const Lease = defineModel({ name: 'UtcSessionLease', table: 'leases', primaryKey: 'id',
    attributes: { id: { type: 'number', fillable: true }, heartbeat: { type: 'string', fillable: true } } })
  await Lease.create({ id: 1, heartbeat: NAIVE })
  const check = new SQL(target.href, { database: name, connection: { TimeZone: 'UTC' } })
  try {
    const [row] = await check.unsafe("SELECT (heartbeat AT TIME ZONE 'UTC')::text AS stored FROM leases WHERE id = 1")
    assert.equal(row.stored, UTC, 'a model write must store the zone-less value as UTC')
  }
  finally { await check.close() }
  console.log('UTC session verified')
}
finally {
  resetConnection()
  await admin.unsafe('DROP DATABASE "' + name + '" WITH (FORCE)')
  await admin.close()
}
process.exit(0)
`)
  try {
    const child = Bun.spawnSync({ cmd: [process.execPath, script], stdout: 'pipe', stderr: 'pipe', env: { ...process.env }, timeout: 60_000 })
    const out = child.stdout.toString()
    const err = child.stderr.toString()
    expect(child.exitCode, `stdout: ${out}\nstderr: ${err}`).toBe(0)
    expect(out).toContain('UTC session verified')
  }
  finally {
    rmSync(directory, { recursive: true, force: true })
  }
}, 90_000)
