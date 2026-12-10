import { expect, test } from 'bun:test'
import { Database } from 'bun:sqlite'
import type { MigrationPlan } from '../src/migrations'
import { generateDiffOperations, generateSqlFiles } from '../src/migrations'

const plan = (values: string[]): MigrationPlan => ({ dialect: 'sqlite', tables: [{ table: 'preferences', indexes: [], columns: [
  { name: 'id', type: 'bigint', isPrimaryKey: true, isUnique: false, isNullable: false, hasDefault: false },
  { name: 'key', type: 'enum', enumValues: values, isPrimaryKey: false, isUnique: false, isNullable: false, hasDefault: false },
] }] })

test('SQLite rebuilds compose with an outer transaction and roll back together with caller metadata', () => {
  const previous = plan(['appearance', 'history'])
  const next = plan(['appearance', 'history', 'usage'])
  const db = new Database(':memory:')
  try {
    for (const sql of generateSqlFiles(previous).statements) db.exec(sql)
    db.exec("INSERT INTO preferences (key) VALUES ('appearance'); CREATE TABLE snapshot (version INTEGER); INSERT INTO snapshot VALUES (1);")
    const diff = generateDiffOperations(previous, next, { externalTransaction: true })
    expect(diff.operations.some(operation => operation.kind === 'rebuild_table')).toBe(true)
    expect(diff.statements.join('\n')).not.toMatch(/\b(?:BEGIN|COMMIT|PRAGMA)\b/)
    db.exec('PRAGMA foreign_keys=OFF')
    expect(() => db.transaction(() => {
      for (const sql of diff.statements) db.exec(sql)
      db.exec('UPDATE snapshot SET version = 2')
      throw new Error('abort the complete migration')
    }).immediate()).toThrow('abort the complete migration')
    expect(db.query('SELECT version FROM snapshot').get()).toEqual({ version: 1 })
    expect(db.query('SELECT key FROM preferences').get()).toEqual({ key: 'appearance' })
    expect(() => db.exec("INSERT INTO preferences (key) VALUES ('usage')")).toThrow()
    db.transaction(() => {
      for (const sql of diff.statements) db.exec(sql)
      expect(db.query('PRAGMA foreign_key_check').all()).toEqual([])
      db.exec('UPDATE snapshot SET version = 2')
    }).immediate()
    db.exec('PRAGMA foreign_keys=ON')
    db.exec("INSERT INTO preferences (key) VALUES ('usage')")
    expect(db.query('SELECT count(*) AS count FROM preferences').get()).toEqual({ count: 2 })
    expect(db.query('SELECT version FROM snapshot').get()).toEqual({ version: 2 })
  }
  finally { db.close() }
})

test('standalone SQLite rebuilds retain their own transaction by default', () => {
  const sql = generateDiffOperations(plan(['a']), plan(['a', 'b'])).statements.join('\n')
  expect(sql).toContain('PRAGMA foreign_keys=OFF;')
  expect(sql).toContain('BEGIN;')
  expect(sql).toContain('COMMIT;')
})

test.each([false, true])('SQLite rebuild rejects a missing parent with externalTransaction=%s', (externalTransaction) => {
  const previous = plan(['appearance'])
  previous.tables[0].columns.push({
    name: 'parent_id', type: 'bigint', isPrimaryKey: false, isUnique: false, isNullable: true, hasDefault: false,
  })
  const next = structuredClone(previous)
  next.tables[0].columns[2].references = { table: 'parents', column: 'id', onDelete: 'restrict' }
  using db = new Database(':memory:')
  db.exec('PRAGMA foreign_keys=ON; CREATE TABLE parents (id INTEGER PRIMARY KEY);')
  for (const sql of generateSqlFiles(previous).statements) db.exec(sql)
  db.exec(`
    CREATE TABLE children (preference_id INTEGER REFERENCES preferences(id) ON DELETE CASCADE);
    INSERT INTO preferences (id, key, parent_id) VALUES (1, 'appearance', 42), (2, 'appearance', NULL);
    INSERT INTO children VALUES (1);
  `)

  const diff = generateDiffOperations(previous, next, { externalTransaction })
  const rebuild = () => {
    for (const sql of diff.statements) db.exec(sql)
  }
  const migrate = externalTransaction ? () => db.transaction(rebuild).immediate() : rebuild
  if (externalTransaction)
    db.exec('PRAGMA foreign_keys=OFF')
  expect(migrate).toThrow(/foreign_key/i)
  expect(db.inTransaction).toBe(false)
  expect(db.query('PRAGMA foreign_key_list(preferences)').all()).toEqual([])
  expect(db.query('SELECT id, parent_id FROM preferences ORDER BY id').all()).toEqual([{ id: 1, parent_id: 42 }, { id: 2, parent_id: null }])

  db.exec('INSERT INTO parents VALUES (42)')
  migrate()
  expect(db.query('PRAGMA foreign_key_check').all()).toEqual([])
  expect(db.query('PRAGMA foreign_key_list(preferences)').all()).toMatchObject([{ table: 'parents', from: 'parent_id', on_delete: 'RESTRICT' }])
  expect(db.query('SELECT * FROM children').all()).toEqual([{ preference_id: 1 }])
})

test.each([
  { empty: false, state: 'rows survive' },
  { empty: true, state: 'all rows were deleted' },
])('SQLite rebuilds preserve the last allocated id when $state', ({ empty }) => {
  const previous = plan(['appearance'])
  const next = plan(['appearance', 'usage'])
  const db = new Database(':memory:')
  try {
    for (const sql of generateSqlFiles(previous).statements) db.exec(sql)
    db.exec("INSERT INTO preferences (id, key) VALUES (4, 'appearance'), (150, 'appearance')")
    db.exec(empty ? 'DELETE FROM preferences' : 'DELETE FROM preferences WHERE id = 150')
    for (const sql of generateDiffOperations(previous, next).statements) db.exec(sql)
    db.exec("INSERT INTO preferences (key) VALUES ('usage')")
    expect(db.query('SELECT id FROM preferences ORDER BY id').all()).toEqual(empty ? [{ id: 151 }] : [{ id: 4 }, { id: 151 }])
  }
  finally { db.close() }
})
