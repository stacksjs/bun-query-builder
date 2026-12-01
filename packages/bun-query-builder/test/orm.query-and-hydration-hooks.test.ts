import { afterEach, describe, expect, it } from 'bun:test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Database } from 'bun:sqlite'
import { clearModelRegistry, configureOrm, createModel, createQueryBuilder, registerModel, releaseOrm, setConfig } from '../src'
import { openModelTransaction } from '../src/model-transaction'
import { setSqlInstance } from '../src/db'

function resetAll(): void {
  setConfig({ dialect: 'sqlite', database: { database: ':memory:' }, hooks: undefined, models: undefined })
  setSqlInstance(null)
  releaseOrm()
  clearModelRegistry()
}

describe('ORM query hooks and model hydration hooks', () => {
  afterEach(() => {
    resetAll()
  })

  it('invokes onQueryStart, onQueryEnd, onQueryError, and onModelHydrate for SQLite model queries', () => {
    const db = new Database(':memory:')
    db.run('CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)')
    configureOrm({ database: db })

    const User = createModel({
      name: 'User',
      table: 'users',
      attributes: {
        name: { type: 'string', fillable: true },
      },
    } as const)

    const starts: Array<{ sql: string, kind?: string }> = []
    const ends: Array<{ sql: string, kind?: string, rowCount?: number, durationMs: number }> = []
    const errors: Array<{ sql: string, error: unknown }> = []
    const hydrated: Array<{ model: string, table?: string }> = []

    setConfig({
      hooks: {
        onQueryStart: event => starts.push({ sql: event.sql, kind: event.kind }),
        onQueryEnd: event => ends.push({ sql: event.sql, kind: event.kind, rowCount: event.rowCount, durationMs: event.durationMs }),
        onQueryError: event => errors.push({ sql: event.sql, error: event.error }),
        onModelHydrate: event => hydrated.push(event),
      },
    })

    // make() constructs an unsaved instance and must NOT fire onModelHydrate
    const draft = User.make({ name: 'Draft' })
    expect(draft.get('name')).toBe('Draft')
    expect(hydrated).toHaveLength(0)

    const alice = User.create({ name: 'Alice' })
    const bob = User.create({ name: 'Bob' })
    expect(alice.get('id')).toBe(1)
    expect(bob.get('id')).toBe(2)

    const found = User.find(1)
    expect(found?.get('name')).toBe('Alice')

    const all = User.all()
    expect(all).toHaveLength(2)

    expect(starts.length).toBeGreaterThanOrEqual(4)
    expect(ends.length).toBe(starts.length)
    expect(ends.some(e => e.kind === 'insert' && e.sql.toUpperCase().includes('INSERT INTO'))).toBe(true)
    expect(ends.some(e => e.kind === 'select' && e.rowCount === 1)).toBe(true)
    expect(ends.some(e => e.kind === 'select' && e.rowCount === 2)).toBe(true)
    expect(ends.every(e => typeof e.durationMs === 'number' && e.durationMs >= 0)).toBe(true)

    // find(1) hydrated 1 + all() hydrated 2 = 3 hydrated User rows
    expect(hydrated).toEqual([
      { model: 'User', table: 'users' },
      { model: 'User', table: 'users' },
      { model: 'User', table: 'users' },
    ])

    // Query errors propagate while firing onQueryError
    expect(() => User.where('nonexistent_column' as any, 'x').get()).toThrow()
    expect(errors).toHaveLength(1)
    expect(errors[0].sql).toContain('nonexistent_column')

    db.close()
  })

  it('observes SQLite model queries executed inside db.transaction()', () => {
    const dir = mkdtempSync(join(tmpdir(), 'bqb-orm-tx-hooks-'))
    const file = join(dir, 'app.sqlite')
    try {
      setConfig({ dialect: 'sqlite', database: { database: file } })
      const qb = createQueryBuilder()
      qb.unsafe('CREATE TABLE items (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL)').execute()

      const Item = createModel({
        name: 'Item',
        table: 'items',
        attributes: {
          title: { type: 'string', fillable: true },
        },
      } as const)

      const seen: Array<{ sql: string, kind?: string, rowCount?: number }> = []
      const hydrated: Array<{ model: string, table?: string }> = []
      setConfig({
        hooks: {
          onQueryEnd: event => seen.push({ sql: event.sql, kind: event.kind, rowCount: event.rowCount }),
          onModelHydrate: event => hydrated.push(event),
        },
      })

      qb.transaction(() => {
        Item.create({ title: 'Inside Tx' })
        const rows = Item.all()
        expect(rows).toHaveLength(1)
      })

      expect(seen.some(e => e.kind === 'insert' && e.sql.includes('items'))).toBe(true)
      expect(seen.some(e => e.kind === 'select' && e.sql.includes('items') && e.rowCount === 1)).toBe(true)
      expect(hydrated).toEqual([{ model: 'Item', table: 'items' }])
    }
    finally {
      resetAll()
      rmSync(dir, { recursive: true, force: true })
    }
  })

  it('invokes query hooks on Postgres and MySQL DriverExecutor standalone and inside transactions', async () => {
    const executed: Array<{ sql: string, params: unknown[] }> = []
    const fakeConnection = {
      unsafe: async (sql: string, params: unknown[] = []) => {
        executed.push({ sql, params })
        if (sql.includes('FAIL_ME') || params.includes('FAIL_ME'))
          throw new Error('driver failure')
        if (sql.startsWith('INSERT'))
          return [{ id: 42 }]
        if (sql.startsWith('SELECT'))
          return [{ id: 42, title: 'Hello' }]
        return { count: 1, affectedRows: 1 }
      },
    }

    const Article = createModel({
      name: 'Article',
      table: 'articles',
      attributes: {
        title: { type: 'string', fillable: true },
      },
    } as const)

    for (const dialect of ['postgres', 'mysql'] as const) {
      executed.length = 0
      const starts: Array<{ sql: string, kind?: string }> = []
      const ends: Array<{ sql: string, kind?: string, rowCount?: number }> = []
      const errors: Array<{ sql: string, error: unknown }> = []
      const hydrated: Array<{ model: string, table?: string }> = []

      setConfig({
        dialect,
        models: { execution: 'async' },
        hooks: {
          onQueryStart: event => starts.push({ sql: event.sql, kind: event.kind }),
          onQueryEnd: event => ends.push({ sql: event.sql, kind: event.kind, rowCount: event.rowCount }),
          onQueryError: event => errors.push({ sql: event.sql, error: event.error }),
          onModelHydrate: event => hydrated.push(event),
        },
      })
      setSqlInstance(fakeConnection as any)

      // Standalone model read + insert on network dialect
      const found = await Article.find(42)
      expect(found?.get('title')).toBe('Hello')
      expect(starts.some(e => e.kind === 'select' && (dialect === 'postgres' ? e.sql.includes('$1') : e.sql.includes('?')))).toBe(true)
      expect(ends.some(e => e.kind === 'select' && e.rowCount === 1)).toBe(true)
      expect(hydrated).toEqual([{ model: 'Article', table: 'articles' }])

      // Inside a held transaction on the same network dialect
      const txScope = openModelTransaction(fakeConnection)
      try {
        await txScope.run(async () => {
          const created = await Article.create({ title: 'Tx Post' })
          expect(created.get('id')).toBe(42)
          await expect(Article.where('title', 'FAIL_ME').get()).rejects.toThrow('driver failure')
        })
      }
      finally {
        txScope.close()
      }

      expect(ends.some(e => e.kind === 'insert' && (dialect === 'postgres' ? e.sql.includes('RETURNING') : e.sql.includes('INSERT')))).toBe(true)
      expect(errors).toHaveLength(1)
      expect(errors[0].error).toBeInstanceOf(Error)
      resetAll()
    }
  })

  it('counts eager-loaded relation models and isolates throwing onModelHydrate listeners', () => {
    const db = new Database(':memory:')
    db.run('CREATE TABLE authors (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)')
    db.run('CREATE TABLE posts (id INTEGER PRIMARY KEY AUTOINCREMENT, author_id INTEGER NOT NULL, title TEXT NOT NULL)')
    configureOrm({ database: db })

    const Author = createModel({
      name: 'Author',
      table: 'authors',
      hasMany: ['Post'],
      attributes: {
        name: { type: 'string', fillable: true },
      },
    } as const)

    const Post = createModel({
      name: 'Post',
      table: 'posts',
      belongsTo: ['Author'],
      attributes: {
        author_id: { type: 'number', fillable: true },
        title: { type: 'string', fillable: true },
      },
    } as const)

    registerModel('Author', Author as any)
    registerModel('Post', Post as any)

    const author = Author.create({ name: 'Ada' })
    Post.create({ author_id: author.get('id') as number, title: 'First' })
    Post.create({ author_id: author.get('id') as number, title: 'Second' })

    const counts: Record<string, number> = {}
    setConfig({
      hooks: {
        onModelHydrate: (event) => {
          counts[event.model] = (counts[event.model] ?? 0) + 1
        },
      },
    })

    const loaded = Author.with('Post').get()
    expect(loaded).toHaveLength(1)
    expect(counts).toEqual({ Author: 1, Post: 2 })

    // A throwing listener must never break hydration
    setConfig({
      hooks: {
        onModelHydrate: () => {
          throw new Error('observer failure')
        },
      },
    })
    expect(Author.all()).toHaveLength(1)

    db.close()
  })
})
