import { afterAll, expect, test } from 'bun:test'
import { Database } from 'bun:sqlite'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildPlanFromDatabase } from '../src/actions/introspect-db'
import { config, setConfig } from '../src/config'
import { resetConnection } from '../src/db'
import { buildMigrationPlan, generateDiffOperations, generateDiffSql, generateSql } from '../src/migrations'
import { defineModels } from '../src/schema'

const dir = mkdtempSync(join(tmpdir(), 'qb-expression-'))
const original = { dialect: config.dialect, database: config.database }
afterAll(() => {
  resetConnection()
  setConfig(original)
  rmSync(dir, { recursive: true, force: true })
})

function models(column = 'placedAt') {
  return defineModels({
    Ticket: {
      name: 'Ticket',
      table: 'tickets',
      primaryKey: 'id',
      attributes: {
        id: { validation: { rule: {} } },
        status: { validation: { rule: {} } },
        placedAt: { validation: { rule: {} } },
      },
      indexes: [{ name: 'tickets_recent', columns: ['status', 'placedAt'], expressions: { [column]: 'julianday' } }],
    },
  })
}

test('SQLite expression indexes survive both model and live database diffs', async () => {
  const plan = buildMigrationPlan(models(), { dialect: 'sqlite' })
  const sql = generateSql(plan)
  expect(sql.join('\n')).toContain('("status", julianday("placed_at"))')
  const file = join(dir, 'app.sqlite')
  const db = new Database(file)
  try {
    db.exec(sql.join('\n'))
    db.exec('CREATE TABLE events (id INTEGER PRIMARY KEY, starts_at TEXT)')
    db.exec('CREATE UNIQUE INDEX events_start ON events (julianday(starts_at)) WHERE (id > 0)')
    db.exec(`INSERT INTO tickets (status, placed_at) VALUES ('open', '2026-04-01 19:00:00'), ('open', '2026-04-01T09:00:00Z')`)
    const query = "SELECT placed_at FROM tickets WHERE status = 'open' ORDER BY julianday(placed_at) DESC"
    expect(db.query(query).get()).toEqual({ placed_at: '2026-04-01 19:00:00' })
    expect(JSON.stringify(db.query('EXPLAIN QUERY PLAN ' + query).all())).toContain('tickets_recent')
  }
  finally {
    db.close()
  }
  setConfig({ dialect: 'sqlite', database: { ...original.database, database: file } })
  resetConnection()
  const partial = await buildPlanFromDatabase('sqlite', { tables: ['events'] })
  expect(partial.tables[0]!.indexes[0]).toMatchObject({
    columns: ['starts_at'], expressions: { starts_at: 'julianday' }, where: '(id > 0)', type: 'unique',
  })
  expect(partial.tables[0]!.columns.find(c => c.name === 'starts_at')!.isUnique).toBe(false)
  const live = await buildPlanFromDatabase('sqlite', { tables: ['tickets'] })
  expect(live.tables[0]!.indexes).toEqual(plan.tables[0]!.indexes)
  expect(generateDiffOperations(live, plan, { preserveUnknownColumns: true }).operations).toEqual([])
  const rebuilt = structuredClone(plan)
  const status = rebuilt.tables[0]!.columns.find(c => c.name === 'status')!
  status.isNullable = !status.isNullable
  const rebuild = generateDiffOperations(plan, rebuilt).operations.find(op => op.kind === 'rebuild_table')
  expect(rebuild?.sql).toContain('julianday("placed_at")')
  const plain = structuredClone(plan)
  delete plain.tables[0]!.indexes[0]!.expressions
  expect(generateDiffSql(plain, plan).join('\n')).toContain('julianday("placed_at")')
  expect(generateDiffSql(plan, plain).join('\n')).toContain('("status", "placed_at")')
})

test('rejects unsupported dialects and expressions outside the declared columns', () => {
  for (const dialect of ['mysql', 'postgres'] as const)
    expect(() => generateSql(buildMigrationPlan(models(), { dialect }))).toThrow(/SQLite/)
  const unsupported = models()
  Object.assign(unsupported.Ticket.indexes![0]!.expressions!, { placedAt: 'other' })
  expect(() => buildMigrationPlan(unsupported, { dialect: 'sqlite' })).toThrow(/julianday/)
  expect(() => generateSql(buildMigrationPlan(models('absent'), { dialect: 'sqlite' }))).toThrow(/absent/)
})
