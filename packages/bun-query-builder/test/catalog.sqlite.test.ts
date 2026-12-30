import type { CatalogTable } from '../src/catalog'
import { Database } from 'bun:sqlite'
import { afterAll, beforeAll, expect, test } from 'bun:test'
import { readCatalog } from '../src/catalog'

const database = new Database(':memory:')
const run = (sql: string, params: unknown[]): unknown[] => database.query(sql).all(...params as string[])
let tables: Record<string, CatalogTable>

beforeAll(async () => {
  database.run(`CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT DEFAULT 'it''s', shout TEXT GENERATED ALWAYS AS (upper(name)))`)
  database.run('CREATE TABLE "odd ""name" (rowid TEXT, b, PRIMARY KEY (b, rowid)) WITHOUT ROWID')
  database.run('CREATE TABLE posts (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users ON DELETE CASCADE, a INT, b INT, FOREIGN KEY (b, a) REFERENCES "odd ""name" (b, rowid))')
  database.run('CREATE UNIQUE INDEX posts_live ON posts (a) WHERE b > 0')
  database.run('CREATE INDEX posts_lower ON posts (abs(a), b)')
  database.run('CREATE VIEW authors AS SELECT email FROM users')
  database.run('CREATE VIEW broken AS SELECT * FROM missing')
  database.run('CREATE VIRTUAL TABLE notes USING fts5(body)')
  database.run('INSERT INTO posts (a, b) VALUES (1, 1), (2, 2)')
  database.run('ANALYZE posts')
  database.run(`ATTACH ':memory:' AS other`)
  database.run('CREATE TABLE other.users (id TEXT PRIMARY KEY)')
  const catalog = await readCatalog(run, 'sqlite')
  tables = Object.fromEntries(catalog.tables.map(table => [table.schema === 'main' ? table.name : `${table.schema}.${table.name}`, table]))
  expect(catalog).toMatchObject({ schema: 'main', schemas: ['main', 'other'], routines: [] })
})
afterAll(() => database.close())

test('lists what can be opened and nothing internal', () => {
  expect(Object.entries(tables).map(([name, table]) => `${name} ${table.kind}`)).toEqual([
    'authors view', 'broken view', 'notes virtual', 'odd "name table', 'posts table', 'users table', 'other.users table',
  ])
  expect(tables.broken!.columns).toEqual([])
})

test('columns say what may be written', () => {
  expect(tables.users!.columns.map(column => [column.name, column.nullable, column.default, column.generated, column.autoIncrement])).toEqual([
    ['id', false, null, false, true],
    ['email', false, null, false, false],
    ['name', true, `'it''s'`, false, false],
    ['shout', true, null, true, false],
  ])
})

test('keys keep their own order, and rowid is offered only where it exists', () => {
  const odd = tables['odd "name']!
  expect(odd.primaryKey).toEqual(['b', 'rowid'])
  expect(odd.rowid).toBeNull()
  expect(tables.posts!.rowid).toBe('rowid')
  expect(tables.authors!.rowid).toBeNull()
})

test('indexes and foreign keys', () => {
  expect(tables.posts!.indexes.map(({ name, columns, unique, partial }) => ({ name, columns, unique, partial }))).toEqual(expect.arrayContaining([
    { name: 'posts_live', columns: ['a'], unique: true, partial: true },
    { name: 'posts_lower', columns: ['(expression)', 'b'], unique: false, partial: false },
  ]))
  expect(tables.posts!.foreignKeys).toEqual(expect.arrayContaining([
    expect.objectContaining({ columns: ['user_id'], table: 'users', references: [], onDelete: 'CASCADE' }),
    expect.objectContaining({ columns: ['b', 'a'], table: 'odd "name', references: ['b', 'rowid'] }),
  ]))
  expect(tables.posts!.rows).toBe(2)
  expect(tables.users!.rows).toBeNull()
})

test('reads only the schemas asked for', async () => {
  const catalog = await readCatalog(run, 'sqlite', { schemas: ['other'] })
  expect(catalog.tables.map(table => table.name)).toEqual(['users'])
  expect(catalog.schemas).toEqual(['main', 'other'])
})
