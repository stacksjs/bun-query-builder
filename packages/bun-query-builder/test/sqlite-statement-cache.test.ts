import { Database } from 'bun:sqlite'
import { afterEach, beforeEach, describe, expect, it, spyOn } from 'bun:test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { config } from '../src/config'
import { getOrCreateBunSql, resetConnection } from '../src/db'

describe('SQLite statement reuse', () => {
  let snapshot: { dialect: typeof config.dialect, database: typeof config.database }

  beforeEach(() => {
    snapshot = { dialect: config.dialect, database: { ...config.database } }
    config.dialect = 'sqlite'
    config.database.database = ':memory:'
    resetConnection()
  })

  afterEach(() => {
    config.dialect = snapshot.dialect
    Object.assign(config.database, snapshot.database)
    resetConnection()
  })

  it('does not prepare a fresh statement for every parameterized read', async () => {
    const sql = getOrCreateBunSql()
    const prepare = spyOn(Database.prototype, 'prepare')
    try {
      expect(await sql.unsafe('SELECT ? AS value', ['first'])).toEqual([{ value: 'first' }])
      expect(await sql.unsafe('SELECT ? AS value', ['second'])).toEqual([{ value: 'second' }])
      expect(prepare.mock.calls.filter(([query]) => query === 'SELECT ? AS value').length).toBeLessThan(2)
    }
    finally {
      prepare.mockRestore()
    }
  })

  it('does not reuse old bindings when a later read omits its parameters', async () => {
    const sql = getOrCreateBunSql()
    expect(await sql.unsafe('SELECT ? AS value', ['first'])).toEqual([{ value: 'first' }])
    expect(await sql.unsafe('SELECT ? AS value')).toEqual([{ value: null }])
    expect(await sql.unsafe('SELECT ? AS value', ['second'])).toEqual([{ value: 'second' }])
  })

  it('reuses statements without parameters, including placeholder characters in literals', async () => {
    const sql = getOrCreateBunSql()
    const query = "SELECT '? $1 @name :name' AS value"
    const prepare = spyOn(Database.prototype, 'prepare')
    try {
      expect(await sql.unsafe(query)).toEqual([{ value: '? $1 @name :name' }])
      expect(await sql.unsafe(query)).toEqual([{ value: '? $1 @name :name' }])
      expect(prepare.mock.calls.filter(([text]) => text === query).length).toBeLessThan(2)
    }
    finally {
      prepare.mockRestore()
    }
  })

  it('reuses writes without parameters while executing each write', async () => {
    const sql = getOrCreateBunSql()
    await sql.unsafe('CREATE TABLE counters (id INTEGER PRIMARY KEY)')
    const query = 'INSERT INTO counters DEFAULT VALUES'
    const prepare = spyOn(Database.prototype, 'prepare')
    try {
      await sql.unsafe(query)
      await sql.unsafe(query)
      expect(await sql.unsafe('SELECT id FROM counters ORDER BY id')).toEqual([{ id: 1 }, { id: 2 }])
      expect(prepare.mock.calls.filter(([text]) => text === query).length).toBeLessThan(2)
    }
    finally {
      prepare.mockRestore()
    }
  })

  for (const [label, explain, params] of [
    ['with parameters', 'EXPLAIN QUERY PLAN SELECT * FROM plots WHERE id = ?', [1]],
    ['without parameters', 'EXPLAIN QUERY PLAN SELECT * FROM plots', []],
    ['after a comment', '/* why */ -- slow\nexplain SELECT * FROM plots WHERE id = ?', [1]],
  ] as const) {
    it(`reads fresh rows and can still write after an EXPLAIN ${label}`, async () => {
      const directory = mkdtempSync(join(tmpdir(), 'bqb-explain-'))
      const file = join(directory, 'app.sqlite')
      config.database.database = file
      resetConnection()
      const other = new Database(file, { create: true })
      try {
        const sql = getOrCreateBunSql()
        await sql.unsafe('CREATE TABLE plots (id INTEGER PRIMARY KEY, crop TEXT)')
        await sql.unsafe('INSERT INTO plots (crop) VALUES (?)', ['oats'])
        expect((await sql.unsafe(explain, [...params]) as unknown[]).length).toBeGreaterThan(0)
        await sql.unsafe('SELECT * FROM plots')

        // Another connection writes, as a second process or a worker would.
        other.run('UPDATE plots SET crop = ?', ['rye'])

        expect(await sql.unsafe('SELECT crop FROM plots')).toEqual([{ crop: 'rye' }])
        await sql.unsafe('UPDATE plots SET crop = ?', ['barley'])
        expect(other.query('SELECT crop FROM plots').all()).toEqual([{ crop: 'barley' }])
      }
      finally {
        other.close()
        resetConnection()
        rmSync(directory, { recursive: true, force: true })
      }
    })
  }

  it('freshly prepares repeated PRAGMA assignments', async () => {
    const sql = getOrCreateBunSql()
    const prepare = spyOn(Database.prototype, 'prepare')
    try {
      for (const enabled of [true, false, true]) {
        await sql.unsafe(`PRAGMA foreign_keys = ${enabled ? 'ON' : 'OFF'}`)
        expect(await sql.unsafe('PRAGMA foreign_keys')).toEqual([{ foreign_keys: enabled ? 1 : 0 }])
      }
      expect(prepare.mock.calls.filter(([text]) => text.startsWith('PRAGMA foreign_keys = ')).length).toBe(3)
    }
    finally {
      prepare.mockRestore()
    }
  })

  it('does not reuse old bindings when a later write omits its parameters', async () => {
    const sql = getOrCreateBunSql()
    await sql.unsafe('CREATE TABLE values_seen (value TEXT)')
    await sql.unsafe('INSERT INTO values_seen VALUES (?)', ['first'])
    await sql.unsafe('INSERT INTO values_seen VALUES (?)')
    await sql.unsafe('INSERT INTO values_seen VALUES (?)', ['second'])
    expect(await sql.unsafe('SELECT value FROM values_seen ORDER BY rowid')).toEqual([
      { value: 'first' }, { value: null }, { value: 'second' },
    ])
  })

  it('keeps numbered binding order, failed-bind recovery, and schema changes', async () => {
    const sql = getOrCreateBunSql()
    expect(await sql.unsafe('SELECT $2 AS a, $1 AS b, $2 AS c', ['one', 'two'])).toEqual([{ a: 'two', b: 'one', c: 'two' }])
    expect(await sql.unsafe('SELECT $2 AS a, $1 AS b, $2 AS c', ['three', 'four'])).toEqual([{ a: 'four', b: 'three', c: 'four' }])
    await expect(sql.unsafe('SELECT ? AS a, ? AS b', [1]).execute()).rejects.toThrow()
    expect(await sql.unsafe('SELECT ? AS a, ? AS b', [2, 3])).toEqual([{ a: 2, b: 3 }])

    await sql.unsafe('CREATE TABLE items (id INTEGER PRIMARY KEY)')
    await sql.unsafe('INSERT INTO items VALUES (?)', [1])
    expect(await sql.unsafe('SELECT * FROM items WHERE id = ?', [1])).toEqual([{ id: 1 }])
    await sql.unsafe("ALTER TABLE items ADD COLUMN name TEXT DEFAULT 'new'")
    expect(await sql.unsafe('SELECT * FROM items WHERE id = ?', [1])).toEqual([{ id: 1, name: 'new' }])
  })
})
