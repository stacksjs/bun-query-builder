import type { Catalog, CatalogTable } from '../src/catalog'
import { SQL } from 'bun'
import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { readCatalog } from '../src/catalog'
import { MYSQL_URL, probeMysql } from './mysql'
import { PG_URL, probePostgres } from './pg'

const mark = `cat_${crypto.randomUUID().slice(0, 8)}`
const runner = (sql: SQL) => async (text: string, params: unknown[]): Promise<any[]> => [...await sql.unsafe(text, params as any[])]
const find = (catalog: Catalog, name: string, schema?: string): CatalogTable => catalog.tables.find(table => table.name === name && (!schema || table.schema === schema))!

const postgres = await probePostgres()
describe.skipIf(!postgres)('PostgreSQL catalog', () => {
  let sql: SQL
  let catalog: Catalog
  beforeAll(async () => {
    sql = new SQL(PG_URL, { max: 1 })
    for (const line of [
      `CREATE SCHEMA ${mark}`, `CREATE SCHEMA ${mark}_b`,
      `CREATE TYPE ${mark}.mood AS ENUM ('sad', 'it''s ok', 'happy')`,
      `CREATE TABLE ${mark}.users (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email varchar(120) NOT NULL, mood ${mark}.mood DEFAULT 'happy', tags text[], total numeric(12,2), twice numeric GENERATED ALWAYS AS (total * 2) STORED, gone int)`,
      `ALTER TABLE ${mark}.users DROP COLUMN gone`,
      `COMMENT ON TABLE ${mark}.users IS 'People'`, `COMMENT ON COLUMN ${mark}.users.email IS 'Where to write'`,
      `CREATE UNIQUE INDEX users_email ON ${mark}.users (lower(email)) INCLUDE (total)`,
      `CREATE INDEX users_big ON ${mark}.users (total) WHERE total > 100`,
      `CREATE TABLE ${mark}_b.users (b int, a int, PRIMARY KEY (b, a))`,
      `CREATE TABLE ${mark}.links (id serial PRIMARY KEY, x int, y int, FOREIGN KEY (y, x) REFERENCES ${mark}_b.users (b, a) ON DELETE CASCADE)`,
      `CREATE VIEW ${mark}.names AS SELECT email FROM ${mark}.users`, `CREATE MATERIALIZED VIEW ${mark}.totals AS SELECT sum(total) AS sum FROM ${mark}.users`,
      `CREATE TABLE ${mark}.logs (day date NOT NULL) PARTITION BY RANGE (day)`, `CREATE TABLE ${mark}.logs_old PARTITION OF ${mark}.logs FOR VALUES FROM ('2000-01-01') TO ('2010-01-01')`,
      `CREATE FUNCTION ${mark}.add(a int, b int) RETURNS int LANGUAGE sql AS 'SELECT a + b'`,
      `INSERT INTO ${mark}.users (email, total) VALUES ('a', 1), ('b', 2)`, `ANALYZE ${mark}.users`,
    ])
      await sql.unsafe(line)
    catalog = await readCatalog(runner(sql), 'postgres', { schemas: [mark, `${mark}_b`] })
  })
  afterAll(async () => {
    await sql.unsafe(`DROP SCHEMA ${mark} CASCADE`)
    await sql.unsafe(`DROP SCHEMA ${mark}_b CASCADE`)
    await sql.end()
  })

  test('kinds, estimates and comments', () => {
    expect(catalog.tables.map(table => `${table.name} ${table.kind}`)).toEqual(['links table', 'logs table', 'logs_old partition', 'names view', 'totals materialized-view', 'users table', 'users table'])
    expect(find(catalog, 'users', mark)).toMatchObject({ rows: 2, comment: 'People', primaryKey: ['id'], rowid: null })
    expect(find(catalog, 'links').rows).toBeNull()
    expect(catalog.schemas).toEqual(expect.arrayContaining(['public', mark]))
    expect(catalog.schemas.some(name => name.startsWith('pg_') || name === 'information_schema')).toBe(false)
    expect(catalog.routines).toEqual([{ schema: mark, name: 'add', kind: 'function', arguments: 'a integer, b integer', returns: 'integer' }])
  })

  test('columns', () => {
    const columns = Object.fromEntries(find(catalog, 'users', mark).columns.map(column => [column.name, column]))
    expect(Object.keys(columns)).toEqual(['id', 'email', 'mood', 'tags', 'total', 'twice'])
    expect(columns.id).toMatchObject({ type: 'bigint', nullable: false, primaryKey: true, autoIncrement: true, generated: false })
    expect(columns.email).toMatchObject({ type: 'character varying(120)', comment: 'Where to write' })
    expect(columns.mood!.options).toEqual(['sad', 'it\'s ok', 'happy'])
    expect(columns.tags!.type).toBe('text[]')
    expect(columns.twice!.generated).toBe(true)
    expect(find(catalog, 'links').columns[0]).toMatchObject({ autoIncrement: true })
  })

  test('indexes and keys, in their own order and across schemas', () => {
    const indexes = Object.fromEntries(find(catalog, 'users', mark).indexes.map(index => [index.name, index]))
    expect(indexes.users_email).toMatchObject({ columns: ['lower(email::text)'], unique: true, partial: false, method: 'btree' })
    expect(indexes.users_big).toMatchObject({ columns: ['total'], partial: true })
    expect(find(catalog, 'users', `${mark}_b`).primaryKey).toEqual(['b', 'a'])
    expect(find(catalog, 'links').foreignKeys).toEqual([{ name: expect.any(String), columns: ['y', 'x'], schema: `${mark}_b`, table: 'users', references: ['b', 'a'], onUpdate: 'NO ACTION', onDelete: 'CASCADE' }])
  })
})

const mysql = await probeMysql()
describe.skipIf(!mysql)('MySQL catalog', () => {
  let sql: SQL
  let catalog: Catalog
  beforeAll(async () => {
    sql = new SQL(MYSQL_URL, { max: 1 })
    for (const line of [
      `CREATE DATABASE ${mark}`, `CREATE DATABASE ${mark}_b`,
      `CREATE TABLE ${mark}_b.users (b int, a int, PRIMARY KEY (b, a))`,
      `CREATE TABLE ${mark}.users (id bigint unsigned NOT NULL AUTO_INCREMENT PRIMARY KEY, email varchar(120) NOT NULL COMMENT 'Where to write', mood enum('sad','it''s ok') DEFAULT 'sad', total decimal(12,2), twice decimal(12,2) AS (total * 2) STORED, at timestamp DEFAULT CURRENT_TIMESTAMP, bio text, UNIQUE KEY email (email), UNIQUE KEY bio (bio(10)), KEY pair (total, email)) COMMENT='People'`,
      `CREATE TABLE ${mark}.links (id int PRIMARY KEY, x int, y int, CONSTRAINT to_users FOREIGN KEY (y, x) REFERENCES ${mark}_b.users (b, a) ON DELETE CASCADE)`,
      `CREATE VIEW ${mark}.names AS SELECT email FROM ${mark}.users`,
      `CREATE PROCEDURE ${mark}.hello() SELECT 1`,
    ])
      await sql.unsafe(line)
    catalog = await readCatalog(runner(sql), 'mysql', { schemas: [mark, `${mark}_b`] })
  })
  afterAll(async () => {
    await sql.unsafe(`DROP DATABASE ${mark}`)
    await sql.unsafe(`DROP DATABASE ${mark}_b`)
    await sql.end()
  })

  test('kinds and comments', () => {
    expect(catalog.tables.map(table => `${table.schema === mark ? '' : 'b.'}${table.name} ${table.kind}`)).toEqual(['links table', 'names view', 'users table', 'b.users table'])
    expect(find(catalog, 'users', mark)).toMatchObject({ comment: 'People', primaryKey: ['id'] })
    expect(find(catalog, 'names')).toMatchObject({ comment: null, rows: null })
    expect(catalog.schemas).toContain(mark)
    expect(catalog.schemas).not.toContain('mysql')
    expect(catalog.routines).toEqual([{ schema: mark, name: 'hello', kind: 'procedure', arguments: '', returns: null }])
  })

  test('columns', () => {
    const columns = Object.fromEntries(find(catalog, 'users', mark).columns.map(column => [column.name, column]))
    expect(columns.id).toMatchObject({ type: 'bigint unsigned', nullable: false, autoIncrement: true, primaryKey: true })
    expect(columns.email).toMatchObject({ comment: 'Where to write', nullable: false })
    expect(columns.mood!.options).toEqual(['sad', 'it\'s ok'])
    expect(columns.twice!.generated).toBe(true)
    expect(columns.at).toMatchObject({ generated: false, default: 'CURRENT_TIMESTAMP' })
  })

  test('indexes and keys', () => {
    const indexes = Object.fromEntries(find(catalog, 'users', mark).indexes.map(index => [index.name, index]))
    expect(indexes.email).toMatchObject({ columns: ['email'], unique: true, partial: false })
    expect(indexes.bio).toMatchObject({ unique: true, partial: true })
    expect(indexes.pair!.columns).toEqual(['total', 'email'])
    expect(find(catalog, 'links').foreignKeys).toEqual([{ name: 'to_users', columns: ['y', 'x'], schema: `${mark}_b`, table: 'users', references: ['b', 'a'], onUpdate: expect.any(String), onDelete: 'CASCADE' }])
  })

  test('reads the selected database when no schema is named', async () => {
    const selected = await readCatalog(runner(sql), 'mysql')
    expect(selected.schema).toBe(new URL(MYSQL_URL).pathname.slice(1))
    expect(selected.tables.every(table => table.schema === selected.schema)).toBe(true)
  })
})
