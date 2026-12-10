/**
 * `bigint` keys read back as numbers on Postgres, as they do on SQLite.
 *
 * The migration generator makes every primary key `BIGSERIAL` and every
 * foreign key `bigint`, and Bun's Postgres driver returns each `int8` as a
 * string. So on Postgres `(await Team.create(...)).id` was `"1"` where SQLite
 * gives `1`: passing it on failed the next model's `number()` validation
 * (`TeamMember.create({ team_id: team.id })`), and `team.id === 1` was false.
 * The tables in integration.postgres.test.ts use `serial` (int4), which the
 * driver returns as a number, so nothing caught it.
 *
 * Runs in a subprocess: `config.dialect` is global and other test files pin it
 * to sqlite.
 */

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { describe, expect, it } from 'bun:test'
import { PG_URL, probePostgres } from './pg'

const pgAvailable = await probePostgres()

describe.skipIf(!pgAvailable)('bigint keys on Postgres', () => {
  it('reads keys, foreign keys and integer attributes back as numbers, relates and syncs on them, and keeps text that would round', () => {
    const srcEntry = resolve(import.meta.dir, '../src/index.ts')
    const dir = mkdtempSync(join(tmpdir(), 'qb-pgbigint-'))
    const scriptPath = join(dir, 'probe.ts')
    const suffix = process.pid
    writeFileSync(scriptPath, `
import { SQL } from 'bun'
import { setConfig, defineModel, clearModelRegistry, resetConnection } from ${JSON.stringify(srcEntry)}
const URL = ${JSON.stringify(PG_URL)}
const TEAMS = '_qb_bi_teams_${suffix}', MEMBERS = '_qb_bi_members_${suffix}', TAGS = '_qb_bi_tags_${suffix}', TEAM_TAGS = '_qb_bi_team_tags_${suffix}'
const failures = []
const check = (label, got, want) => {
  const g = JSON.stringify(got), w = JSON.stringify(want)
  if (g !== w) failures.push(label + ': got ' + g + ' (' + typeof got + '), want ' + w)
}
const raw = new SQL(URL)
await raw.unsafe('DROP TABLE IF EXISTS ' + TEAM_TAGS)
await raw.unsafe('DROP TABLE IF EXISTS ' + TAGS)
await raw.unsafe('DROP TABLE IF EXISTS ' + MEMBERS)
await raw.unsafe('DROP TABLE IF EXISTS ' + TEAMS)
// The shapes the migration generator emits on Postgres.
await raw.unsafe('CREATE TABLE ' + TEAMS + ' (id BIGSERIAL PRIMARY KEY, name varchar(255), seats integer, bytes bigint, external_ref varchar(64), created_at timestamp, updated_at timestamp)')
await raw.unsafe('CREATE TABLE ' + MEMBERS + ' (id BIGSERIAL PRIMARY KEY, bteam_id bigint REFERENCES ' + TEAMS + '(id), role varchar(32), created_at timestamp, updated_at timestamp)')
await raw.unsafe('CREATE TABLE ' + TAGS + ' (id BIGSERIAL PRIMARY KEY, label varchar(32), created_at timestamp, updated_at timestamp)')
await raw.unsafe('CREATE TABLE ' + TEAM_TAGS + ' (id BIGSERIAL PRIMARY KEY, bteam_id bigint, btag_id bigint)')
setConfig({ dialect: 'postgres', database: { url: URL } })
resetConnection()
clearModelRegistry()
const Team = defineModel({ name: 'Bteam', table: TEAMS, primaryKey: 'id', autoIncrement: true, hasMany: ['Bmember'],
  belongsToMany: { tags: { model: 'Btag', table: TEAM_TAGS, foreignKey: 'bteam_id', relatedKey: 'btag_id' } },
  attributes: {
    name: { type: 'string', fillable: true },
    seats: { type: 'integer', fillable: true },
    bytes: { type: 'bigint', fillable: true },
    // Digits in a text column stay text: only whole-number columns change.
    external_ref: { type: 'string', fillable: true },
  } })
const Member = defineModel({ name: 'Bmember', table: MEMBERS, primaryKey: 'id', autoIncrement: true, belongsTo: ['Bteam'],
  attributes: { role: { type: 'string', fillable: true } } })
const Tag = defineModel({ name: 'Btag', table: TAGS, primaryKey: 'id', autoIncrement: true, attributes: { label: { type: 'string', fillable: true } } })

const team = await Team.create({ name: 'Acme', seats: 3, bytes: 5000000000, external_ref: '00042' })
check('create().id', team.id, 1)
const member = await Member.create({ bteam_id: team.id, role: 'owner' })
check('belongsTo foreign key from create()', member.get('bteam_id'), 1)

const found = await Team.find(1)
check('find().id', found?.id, 1)
check('integer attribute', found?.get('seats'), 3)
check('bigint attribute', found?.get('bytes'), 5000000000)
check('digits in a text column', found?.get('external_ref'), '00042')
check('where().first().id', (await Team.where('name', 'Acme').first())?.id, 1)
check('all()[0].id', (await Team.all())[0]?.id, 1)
check('found.id === team.id', found?.id === team.id, true)
const loaded = await Member.where('role', 'owner').first()
check('foreign key read back', loaded?.get('bteam_id'), 1)
const withMembers = await Team.where('id', 1).with('bmember').first()
check('eager-loaded child id', withMembers?.getRelation('bmember')?.[0]?.id, 1)

// Pivots: the pivot rows come back as driver text and the ids passed in are
// numbers, so a mismatch would detach and re-attach rows that are already there.
const t1 = await Tag.create({ label: 'a' }), t2 = await Tag.create({ label: 'b' }), t3 = await Tag.create({ label: 'c' })
await team.tags().attach([t1.id, t2.id])
const eager = await Team.where('id', 1).with('tags').first()
check('belongsToMany eager load', (eager?.getRelation('tags') ?? []).map(t => t.id).sort(), [1, 2])
const synced = await team.tags().sync([t2.id, t3.id])
check('sync attaches only the new id', synced.attached, [3])
check('sync detaches only the dropped id', synced.detached, [1])
const toggled = await team.tags().toggle([t3.id])
check('toggle detaches an attached id', [toggled.attached, toggled.detached], [[], [3]])
check('pivot rows after sync and toggle', (await raw.unsafe('SELECT btag_id::int AS id FROM ' + TEAM_TAGS + ' ORDER BY btag_id')).map(r => r.id), [2])

// Past 2^53 a number would round, so the driver's text is kept.
await raw.unsafe('INSERT INTO ' + TEAMS + " (id, name, bytes) VALUES (9007199254740993, 'Huge', 9007199254740993)")
const huge = await Team.where('name', 'Huge').first()
check('a key past 2^53 stays text', huge?.id, '9007199254740993')
check('a bigint past 2^53 stays text', huge?.get('bytes'), '9007199254740993')

await raw.unsafe('DROP TABLE IF EXISTS ' + TEAM_TAGS)
await raw.unsafe('DROP TABLE IF EXISTS ' + TAGS)
await raw.unsafe('DROP TABLE IF EXISTS ' + MEMBERS)
await raw.unsafe('DROP TABLE IF EXISTS ' + TEAMS)
await raw.end()
if (failures.length) { console.error(failures.join('\\n')); process.exit(1) }
console.log('OK')
`)
    const proc = Bun.spawnSync({ cmd: ['bun', scriptPath], stdout: 'pipe', stderr: 'pipe', cwd: process.cwd(), env: { ...process.env } })
    const dec = new TextDecoder()
    const out = dec.decode(proc.stdout).trim()
    const err = dec.decode(proc.stderr).trim()
    rmSync(dir, { recursive: true, force: true })
    expect(proc.exitCode, `bigint keys failed.\nstdout: ${out}\nstderr: ${err}`).toBe(0)
    expect(out).toContain('OK')
  })
})
