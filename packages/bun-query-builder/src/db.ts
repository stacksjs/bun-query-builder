import type { DatabaseConfig, PoolConfig, SupportedDialect } from './types'
import type { Changes, SQLQueryBindings, Statement } from 'bun:sqlite'
import type { DeferredInsert } from './sqlite-deferred-inserts'
import { SQL } from 'bun'
import { serializeBindings, withDateBindings } from './bindings'
import { settle, wait } from './settle'
import { closeSyncDriver } from './sync-transport'

/**
 * The query object returned by `connection.unsafe(...)` / a tagged template.
 * Both Bun's native `SQL` query and our `createSQLiteSQL` wrapper satisfy this.
 * See stacksjs/bun-query-builder#1044.
 */
/**
 * What a value interpolated into a tagged template can turn out to be.
 *
 * Three things arrive here: a plain bind param, a nested query (carries `sql`
 * plus a `values` ARRAY), and a raw-SQL marker (carries `__raw`/`raw` and no
 * `values`). Naming the shape is what lets the branches below read properties
 * without an `any` - and the order of those branches is load-bearing, see
 * stacksjs/bun-query-builder#1084.
 */
export interface EmbeddedValue {
  sql?: unknown
  values?: unknown
  __raw?: unknown
  raw?: unknown
  value?: unknown
}

/**
 * The one place user values become driver bindings.
 *
 * Everything a caller interpolates arrives as `unknown` - that is honest, we
 * do not know what it is. bun:sqlite accepts a narrower set. The conversion is
 * otherwise unchecked because the driver itself is the validator: it throws a
 * clear "can't bind" for anything it cannot take, and a check here would only
 * duplicate that rule and drift from it. Kept as one named function so the
 * boundary is visible, rather than an `any` at each of the six call sites.
 *
 * The exception is `Date`, which bun:sqlite does NOT refuse: it binds it as
 * NULL, silently. Dates are sent as ISO-8601 text instead, the same value the
 * libSQL and Postgres paths send (see bindings.ts).
 */
export function toBindings(params: readonly unknown[]): SQLQueryBindings[] {
  return serializeBindings(params) as SQLQueryBindings[]
}

/** A template value seen as a possible fragment; null when it is a plain bind param. */
export function asEmbeddedValue(value: unknown): EmbeddedValue | null {
  return value !== null && typeof value === 'object' ? value as EmbeddedValue : null
}

export interface DriverQuery {
  execute: () => Promise<any>
  /** Native synchronous execution, when the driver supports it. */
  executeSync?: () => any
  values?: () => any
  raw?: () => any
  toString: () => string
  cancel?: () => void
  readonly sql?: string
  // Escape hatch: the two driver implementations expose slightly different
  // extras; the index signature keeps unknown members typed `any` (no cast)
  // while the named members above are properly typed.
  [key: string]: any
}

/** An `unsafe(...)` result: a query object that is ALSO directly awaitable. */
export type AwaitableDriverQuery = DriverQuery & PromiseLike<any>

/**
 * The shared connection surface used across the dispatch path — both the
 * `bun:sqlite` wrapper and Bun's native `SQL` satisfy it. Typing `_sql` against
 * this (instead of `any`) is what lets the ~hundreds of `(_sql as any).unsafe`
 * casts be dropped. See stacksjs/bun-query-builder#1044.
 */
export interface DriverConnection {
  /** Tagged-template form: `` sql`SELECT 1` ``. */
  (strings: TemplateStringsArray, ...values: unknown[]): DriverQuery
  /** Function form for raw identifiers / value helpers: `sql('col')`. */
  (value: any): any
  unsafe: (sql: string, values?: unknown[]) => AwaitableDriverQuery
  query?: (sql: string, params?: unknown[]) => any
  close?: () => Promise<void> | void
  deferInsert?: DeferredInsert
  flushDeferredInserts?: () => void
  _prepareStatement?: (sql: string) => any
  [key: string]: any
}
import { Database } from 'bun:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import process from 'node:process'
import { config } from './config'
import { createLibSQLSQL, isLibSQLUrl } from './libsql'
import { applySqliteBootstrapPragmas } from './sqlite-pragmas'
import { SQLiteDeferredInserts } from './sqlite-deferred-inserts'

/**
 * SQLite wrapper that provides a SQL-like tagged template literal interface
 * using bun:sqlite's Database class for better compiled binary support.
 */
/**
 * Give `$1`-style placeholders their Postgres meaning on SQLite: `$n` is the
 * n-th value, wherever it appears and however often.
 *
 * bun:sqlite treats `$1` as a NAME, not an index. Handed an array it binds the
 * values to those names in ORDER OF FIRST APPEARANCE and ignores the numbers
 * entirely, so a query whose placeholders are not already in ascending order
 * binds the wrong values and says nothing:
 *
 *   sql.unsafe('SELECT $2 AS a, $1 AS b', ['ONE', 'TWO'])
 *   -> { a: 'ONE', b: 'TWO' }        // both backwards, no error
 *
 * Every caller writing `$n` means the Postgres semantics, because the same
 * query text is expected to run on both drivers. The failure is silent, and it
 * lands hardest in exactly the queries that repeat a parameter - authorisation
 * checks of the shape "owner_id = $2 OR EXISTS (... user_id = $2)" - where the
 * result is a permission answer computed from the wrong values.
 *
 * Rewritten to ordinal `?` here, once, at the only place both `query` and `run`
 * pass through. Placeholders inside string literals, quoted identifiers and
 * comments are left alone: `'$1'` is data, not a parameter. SQL with no
 * numbered placeholders is returned untouched, so `?` queries and Bun's own
 * tagged-template output are unaffected.
 */
export function bindNumberedPlaceholders<T>(sql: string, params: T[]): { sql: string, params: T[] } {
  if (params.length === 0 || !/\$\d/.test(sql))
    return { sql, params }

  const out: T[] = []
  let rewritten = ''
  let highest = 0

  // Walk the statement so string literals, quoted identifiers and comments can
  // be skipped wholesale rather than matched around.
  for (let i = 0; i < sql.length; i++) {
    const char = sql[i]

    if (char === '\'' || char === '"' || char === '`') {
      const end = skipQuoted(sql, i, char)
      rewritten += sql.slice(i, end)
      i = end - 1
      continue
    }

    if (char === '-' && sql[i + 1] === '-') {
      const end = sql.indexOf('\n', i)
      const stop = end === -1 ? sql.length : end
      rewritten += sql.slice(i, stop)
      i = stop - 1
      continue
    }

    if (char === '/' && sql[i + 1] === '*') {
      const end = sql.indexOf('*/', i + 2)
      const stop = end === -1 ? sql.length : end + 2
      rewritten += sql.slice(i, stop)
      i = stop - 1
      continue
    }

    if (char === '$') {
      const digits = /^\d+/.exec(sql.slice(i + 1))?.[0]
      if (digits) {
        const index = Number(digits)
        // Recorded before the range check, so a reference past the end of the
        // array is reported below rather than left in the statement to fail
        // later as an unbound parameter.
        highest = Math.max(highest, index)

        if (index >= 1 && index <= params.length) {
          out.push(params[index - 1])
          rewritten += '?'
          i += digits.length
          continue
        }
      }
    }

    rewritten += char
  }

  if (highest > params.length)
    throw new Error(`SQL references $${highest} but only ${params.length} value${params.length === 1 ? ' was' : 's were'} provided`)

  // Nothing numbered was actually substituted, so the statement is whatever it
  // was: `?` positional, or a `$name` the caller binds some other way.
  if (out.length === 0)
    return { sql, params }

  return { sql: rewritten, params: out }
}

/** Index just past the closing quote of the literal starting at `start`. */
function skipQuoted(sql: string, start: number, quote: string): number {
  for (let i = start + 1; i < sql.length; i++) {
    if (sql[i] !== quote)
      continue
    // A doubled quote is an escaped one and the literal continues.
    if (sql[i + 1] === quote) {
      i++
      continue
    }
    return i + 1
  }
  return sql.length
}

// Only ordinary queries and mutations opt into parameter-free reuse. PRAGMAs
// can apply settings during preparation, so they must still be prepared fresh.
const CACHEABLE_SQLITE_STATEMENT = /^\s*(?:SELECT|WITH|INSERT|UPDATE|DELETE|REPLACE)\b/i

class SQLiteWrapper {
  private db: Database
  private deferredInserts: SQLiteDeferredInserts | undefined
  private closed = false

  constructor(filename: string) {
    // bun:sqlite throws if the parent directory doesn't exist yet — a real
    // footgun for fresh deployments/first-boot where `database/` hasn't
    // been created. `:memory:` and other special names have no real parent
    // dir, so only mkdir for what looks like an actual file path.
    if (filename !== ':memory:' && !filename.startsWith(':')) {
      const dir = dirname(filename)

      if (dir && dir !== '.') {
        mkdirSync(dir, { recursive: true })
      }
    }

    this.db = new Database(filename)
    // WAL for concurrency, foreign_keys enforcement, busy_timeout — all
    // per-connection settings, so every connection the library opens must
    // be bootstrapped (see DEFAULT_SQLITE_PRAGMAS; configurable via
    // `config.sqlite.pragmas`).
    applySqliteBootstrapPragmas(this.db)
  }

  deferInsert: DeferredInsert = (table, record) => {
    if (this.closed)
      return Promise.reject(new Error('Deferred insert connection is closed'))
    if (!this.deferredInserts) {
      const queue = this.deferredInserts = new SQLiteDeferredInserts(this.db)
      const query = this.query.bind(this)
      const run = this.run.bind(this)
      const execute = this.execute.bind(this)
      const beforeStatement = (sql: string) => {
        if (queue.hasPending && !CACHEABLE_SQLITE_STATEMENT.test(sql))
          queue.flush()
        queue.assertUsable()
      }
      // Install barriers only when this connection opts into deferred writes.
      // Ordinary connections keep their existing execution path unchanged.
      this.query = (sql, params) => {
        beforeStatement(sql)
        return query(sql, params)
      }
      this.run = (sql, params) => {
        beforeStatement(sql)
        return run(sql, params)
      }
      // execute() reaches sqlite the same way query()/run() do, so it needs
      // the same flush barrier — without it a deferred insert could still be
      // queued when a read that depends on it runs.
      this.execute = (sql, params) => {
        beforeStatement(sql)
        return execute(sql, params)
      }
    }
    return this.deferredInserts.append(table, record)
  }

  flushDeferredInserts(): void {
    this.deferredInserts?.flush()
  }

  /**
   * Execute a query with parameters and return results.
   * This mimics the SQL tagged template literal behavior.
   */
  query(sql: string, params: SQLQueryBindings[] = []): any[] {
    return this.withStatement(sql, params, (stmt, bindings) => stmt.all(...bindings))
  }

  /**
   * Execute a query that doesn't return results (INSERT, UPDATE, DELETE).
   */
  run(sql: string, params: SQLQueryBindings[] = []): any {
    return this.withStatement(sql, params, (stmt, bindings) => stmt.run(...bindings))
  }

  /**
   * Run a statement and return whatever it actually produces: its rows when it
   * has a result set, a change count when it has none.
   *
   * The caller used to choose by the statement's first word — `SELECT`,
   * `PRAGMA`, or a `RETURNING` anywhere in the text — which is not the same
   * question. A read that opens with a CTE or a comment failed that test and
   * went to `run`, so `WITH t AS (...) SELECT ...` came back as
   * `{ changes: 0, lastInsertRowid: 0 }` on SQLite and as rows on Postgres.
   * Destructuring that, as code written against Postgres does, threw
   * `TypeError: {} is not iterable` far from the cause. `VALUES (...)` and
   * `EXPLAIN` were wrong the same way. See stacksjs/bun-query-builder#1205.
   *
   * `columnNames` is sqlite's own answer, so there is no keyword list to keep
   * up to date: `WITH ... INSERT` without `RETURNING` reports no columns and
   * keeps its change count, `INSERT ... RETURNING` reports its columns, and a
   * pragma that reads reports one while a pragma that only sets reports none.
   */
  execute(sql: string, params: SQLQueryBindings[] = []): unknown[] | Changes {
    return this.withStatement<unknown[] | Changes>(sql, params, (stmt, bindings) =>
      (stmt.columnNames.length > 0 ? stmt.all(...bindings) : stmt.run(...bindings)))
  }

  /**
   * Prepare the statement for a bound query, hand it to `consume`, and finalize
   * it afterwards unless bun:sqlite owns it.
   *
   * `db.query()` statements are cached on the Database and finalized with it.
   * A `db.prepare()` statement is not: its native sqlite3_stmt stays alive
   * until the JS wrapper is garbage collected, and while it does, it keeps the
   * database handle alive too. So `db.close()` returns successfully and the
   * file stays write-locked until a GC that may never arrive.
   *
   * Transactions hit this every time: `BEGIN`, `COMMIT`, `ROLLBACK` and
   * `SAVEPOINT` all miss CACHEABLE_SQLITE_STATEMENT, so each one leaked a
   * statement that outlived the connection. See stacksjs/stacks#2922.
   */
  private withStatement<T>(sql: string, params: SQLQueryBindings[], consume: (stmt: Statement, bindings: SQLQueryBindings[]) => T): T {
    const bound = bindNumberedPlaceholders(sql, params)
    // Statements with no parameter slots are safe to reuse without arguments.
    // A parameterized statement retains old bindings, so omitted arguments
    // still need a fresh statement. Let SQLite identify actual placeholders.
    const cacheable = bound.params.length > 0 || CACHEABLE_SQLITE_STATEMENT.test(bound.sql)
    const prepared = cacheable ? this.db.query(bound.sql) : this.db.prepare(bound.sql)
    const reprepared = cacheable && bound.params.length === 0 && prepared.paramsCount > 0
    const stmt = reprepared ? this.db.prepare(bound.sql) : prepared
    try {
      return consume(stmt, bound.params)
    }
    finally {
      // Ours to finalize only when it did not come out of the Database cache.
      if (reprepared || !cacheable)
        stmt.finalize()
    }
  }

  /**
   * Close the database connection.
   */
  close(): void {
    this.closed = true
    this.deferredInserts?.close()
    this.db.close()
  }

  /**
   * Get the underlying bun:sqlite Database instance.
   */
  get database(): Database {
    return this.db
  }
}

/**
 * Creates a raw SQL identifier marker that will be interpolated directly
 */
function createRawMarker(value: string): { __raw: true, value: string, toString: () => string } {
  return {
    __raw: true,
    value,
    toString: () => value,
  }
}

/**
 * Split SQL content into individual statements, properly handling:
 * - Semicolons inside string literals (single and double quotes)
 * - SQL comments (-- single line and block comments)
 * - Empty statements
 */
/**
 * Strip leading `-- line` and `/* block *\/` comments from a statement
 * segment, returning the SQL that follows (or '' if the segment is only
 * comments). Used so a real statement preceded by doc comments — common in
 * hand-written migrations — is NOT mistaken for a comment-only segment and
 * silently discarded. Inline/trailing comments within the SQL are left
 * untouched; only the leading run is removed.
 */
function stripLeadingComments(segment: string): string {
  let s = segment.trimStart()
  for (;;) {
    if (s.startsWith('--')) {
      const nl = s.indexOf('\n')
      s = nl === -1 ? '' : s.slice(nl + 1).trimStart()
    }
    else if (s.startsWith('/*')) {
      const end = s.indexOf('*/')
      s = end === -1 ? '' : s.slice(end + 2).trimStart()
    }
    else {
      return s
    }
  }
}

export function splitSqlStatements(sql: string): string[] {
  const statements: string[] = []
  let current = ''
  let inSingleQuote = false
  let inDoubleQuote = false
  let inLineComment = false
  let inBlockComment = false

  for (let i = 0; i < sql.length; i++) {
    const char = sql[i]
    const nextChar = sql[i + 1]

    // Handle line comment start
    if (!inSingleQuote && !inDoubleQuote && !inBlockComment && char === '-' && nextChar === '-') {
      inLineComment = true
      current += char
      continue
    }

    // Handle line comment end
    if (inLineComment && (char === '\n' || char === '\r')) {
      inLineComment = false
      current += char
      continue
    }

    // Handle block comment start
    if (!inSingleQuote && !inDoubleQuote && !inLineComment && char === '/' && nextChar === '*') {
      inBlockComment = true
      current += char
      continue
    }

    // Handle block comment end
    if (inBlockComment && char === '*' && nextChar === '/') {
      inBlockComment = false
      current += char + nextChar
      i++ // skip next char
      continue
    }

    // Skip if inside comment
    if (inLineComment || inBlockComment) {
      current += char
      continue
    }

    // Handle single quotes (respecting escape sequences)
    if (char === '\'' && !inDoubleQuote) {
      // Check for escaped quote ('')
      if (inSingleQuote && nextChar === '\'') {
        current += char + nextChar
        i++ // skip next char
        continue
      }
      inSingleQuote = !inSingleQuote
      current += char
      continue
    }

    // Handle double quotes
    if (char === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote
      current += char
      continue
    }

    // Handle statement separator
    if (char === ';' && !inSingleQuote && !inDoubleQuote) {
      // Strip leading comments before deciding: a segment that is comments
      // FOLLOWED by real SQL (e.g. a documented CREATE TABLE) must be kept,
      // not dropped as if it were comment-only.
      const sql = stripLeadingComments(current.trim())
      if (sql) {
        statements.push(sql)
      }
      current = ''
      continue
    }

    current += char
  }

  // Handle last statement without trailing semicolon
  const tail = stripLeadingComments(current.trim())
  if (tail) {
    statements.push(tail)
  }

  return statements
}

/**
 * SQL-compatible wrapper that provides tagged template literal support
 * and returns Promise-based query objects for SQLite.
 *
 * This function creates a callable object that:
 * - Can be used as a tagged template literal: sql`SELECT * FROM users`
 * - Can be called as a function for raw identifiers: sql('column_name')
 * - Has methods like .unsafe(), .raw(), .close(), .query()
 */
function createSQLiteSQL(filename: string): SQL {
  const wrapper = new SQLiteWrapper(filename)

  function executeStatement(sql: string, params: unknown[]): any {
    // Decided by the prepared statement's own column list rather than by the
    // first word of the text. See SQLiteWrapper.execute and #1205.
    return wrapper.execute(sql, toBindings(params))
  }

  /**
   * Process a tagged template literal and return a query object
   */
  function processTaggedTemplate(strings: TemplateStringsArray, ...values: unknown[]): any {
    // Build the SQL string with placeholders
    let sql = strings[0]
    const params: unknown[] = []

    for (let i = 0; i < values.length; i++) {
      const value = values[i]

      // Handle query objects (nested queries) FIRST.
      //
      // Order matters, and getting it wrong is stacksjs/bun-query-builder#1084.
      // The queries this wrapper hands back (see the object returned below)
      // carry `raw: () => sql` so callers can read their text — which means
      // they satisfy the raw-marker test underneath as well. With that branch
      // first, interpolating one query into another spliced its SQL TEXT and
      // silently threw away its `values`, so the placeholders arrived with no
      // bindings behind them:
      //
      //   db.selectFrom('t').where('id', '>', 0).paginate(5)
      //   -> SQLite query expected 3 values, received 2
      //
      // and the COUNT half of the same call failed the other way: bun:sqlite
      // only arity-checks when some values are passed, so `WHERE id > ?` bound
      // the placeholder to NULL, matched nothing, and reported total 0 rather
      // than throwing. `paginate` nests twice, which is why it was the loudest
      // victim, but every method that composes a query into a template — the
      // pagination family, exists/first/value, the soft-delete filter — was
      // dropping bindings the same way.
      //
      // The discriminator is `values` being an ARRAY: raw markers carry
      // `__raw` and no `values`, and Bun's native query objects expose `values`
      // as a method, so neither is captured here.
      const embedded = asEmbeddedValue(value)

      if (embedded && typeof embedded.sql === 'string' && Array.isArray(embedded.values)) {
        sql += embedded.sql + (strings[i + 1] || '')
        params.push(...embedded.values)
      }
      // Handle raw SQL markers (from sql('identifier') or sql.raw())
      else if (embedded && (embedded.__raw || embedded.raw)) {
        const raw = embedded.raw
        const rawValue = embedded.__raw ? embedded.value : (typeof raw === 'string' ? raw : (raw as () => string)())
        sql += rawValue + (strings[i + 1] || '')
      }
      // Handle arrays - expand to placeholders
      else if (Array.isArray(value)) {
        const placeholders = value.map(() => '?').join(', ')
        sql += placeholders + (strings[i + 1] || '')
        params.push(...value)
      }
      // Regular value - use placeholder
      else {
        sql += `?${strings[i + 1] || ''}`
        params.push(value)
      }
    }

    // Both interfaces execute the same statement exactly once. The native
    // interface lets query hooks observe completion before a reset or raw
    // transaction boundary can run in the caller's next synchronous step.
    const executeSync = () => executeStatement(sql, params)
    return {
      sql,
      values: params,
      executeSync,
      execute: () => {
        try {
          return Promise.resolve(executeSync())
        }
        catch (error) {
          return Promise.reject(error)
        }
      },
      raw: () => sql,
      toString: () => sql,
      cancel: () => {}, // No-op for SQLite
    }
  }

  /**
   * The main SQL function that handles both:
   * - Tagged template literals: sql`SELECT * FROM users`
   * - Function calls for raw identifiers: sql('column_name')
   */
  function sqlFunction(stringsOrValue: TemplateStringsArray | string, ...values: unknown[]): any {
    // If called with a template literal (array of strings)
    if (Array.isArray(stringsOrValue) && 'raw' in stringsOrValue) {
      return processTaggedTemplate(stringsOrValue as TemplateStringsArray, ...values)
    }

    // If called as a regular function with a string argument: sql('identifier')
    // Return a raw SQL marker that will be interpolated directly
    if (typeof stringsOrValue === 'string') {
      return createRawMarker(stringsOrValue)
    }

    // Fallback: treat as empty query
    return processTaggedTemplate([''] as unknown as TemplateStringsArray)
  }

  // Add .raw() method for creating raw SQL expressions
  sqlFunction.raw = (str: string) => createRawMarker(str)

  // Add .unsafe() method for raw SQL with parameters (like Bun's SQL.unsafe)
  sqlFunction.unsafe = (sql: string, params: unknown[] = []) => {
    const executeSync = () => executeStatement(sql, params)
    const execute = (): Promise<any> => {
      try {
        return Promise.resolve(executeSync())
      }
      catch (error) {
        return Promise.reject(error)
      }
    }

    // Make the returned builder Promise/A+ conformant. Without `.then`,
    // `await db.unsafe(...)` yields the builder object itself rather
    // than the rows — diverging from Bun's native (Postgres) `sql.unsafe`,
    // which IS thenable. The documented signature `(...) => Promise<any>`
    // and the JSDoc example `const rows = await db.unsafe('SELECT 1')`
    // both assume auto-execute; aligning the SQLite path closes a
    // silent driver-skew bug. See
    // https://github.com/stacksjs/bun-query-builder/issues/1017
    return {
      sql,
      values: params,
      execute,
      executeSync,
      then: (onFulfilled: (rows: any) => any, onRejected?: (err: any) => any) => execute().then(onFulfilled, onRejected),
      raw: () => sql,
      toString: () => sql,
      cancel: () => {},
    }
  }

  // Raw deferred INSERTs share this connection's transaction/lifecycle barriers.
  sqlFunction.deferInsert = wrapper.deferInsert
  sqlFunction.flushDeferredInserts = () => wrapper.flushDeferredInserts()

  // Add .close() method
  sqlFunction.close = () => {
    wrapper.close()
    return Promise.resolve()
  }

  // Add .query() method for direct SQL execution
  sqlFunction.query = (sql: string, params?: unknown[]) => {
    try {
      const result = wrapper.query(sql, toBindings(params || []))
      return Promise.resolve(result)
    }
    catch (error) {
      return Promise.reject(error)
    }
  }

  // Add .file() method for executing SQL from a file
  sqlFunction.file = async (filePath: string, _params?: unknown[]) => {
    const { readFileSync } = await import('node:fs')
    const statements = splitSqlStatements(readFileSync(filePath, 'utf-8'))
    const ownedTransaction = !wrapper.database.inTransaction
    const foreignKeys = ownedTransaction && statements.some(sql => /^\s*PRAGMA\s+foreign_keys\s*=/i.test(sql))
      ? wrapper.database.query<{ foreign_keys: number }, []>('PRAGMA foreign_keys').get()?.foreign_keys
      : undefined

    try {
      for (const statement of statements) {
        const trimmed = statement.trim()
        if (!trimmed || trimmed.startsWith('--')) {
          continue
        }
        const upper = trimmed.toUpperCase()
        if (upper.startsWith('SELECT') || upper.startsWith('PRAGMA')) {
          wrapper.query(statement)
        }
        else {
          wrapper.run(statement)
        }
      }

    }
    catch (error) {
      // A self-contained migration can fail before its trailing COMMIT and
      // PRAGMA. Leave the connection ready for the caller to correct and retry.
      if (ownedTransaction && wrapper.database.inTransaction)
        wrapper.run('ROLLBACK')
      if (foreignKeys !== undefined)
        wrapper.run(foreignKeys ? 'PRAGMA foreign_keys=ON' : 'PRAGMA foreign_keys=OFF')
      throw error
    }
    return []
  }

  // Transaction support. Bun's native `SQL` exposes `.begin(fn)` /
  // `.begin(options, fn)`, which the query builder's `db.transaction()` calls.
  // The SQLite wrapper previously had NO `.begin`, so `db.transaction()` threw
  // "bunSql.begin is not a function" on the sqlite dialect — transactions were
  // entirely broken there (and untested at runtime). bun:sqlite is synchronous,
  // so BEGIN/COMMIT/ROLLBACK are plain statements; nesting uses SAVEPOINTs.
  let txDepth = 0
  //
  // Done when it returns, when the callback is: BEGIN, the callback and COMMIT
  // run where `begin()` is called. A callback that answers with a promise is
  // waited for, and the transaction is then a promise.
  sqlFunction.begin = (fnOrName: any, maybeFn?: any): any => settle(function* (): Generator<unknown, any, unknown> {
    const fn = typeof fnOrName === 'function' ? fnOrName : maybeFn
    if (typeof fn !== 'function')
      throw new TypeError('[query-builder] sqlite begin(): a transaction callback is required')

    const mode = typeof fnOrName === 'string' ? fnOrName.trim().toUpperCase() : 'DEFERRED'
    if (!['DEFERRED', 'IMMEDIATE', 'EXCLUSIVE'].includes(mode))
      throw new TypeError('[query-builder] sqlite begin(): expected DEFERRED, IMMEDIATE or EXCLUSIVE')
    const isSavepoint = txDepth > 0
    // Unique per nesting level; savepoint names are plain identifiers.
    const spName = `qb_sp_${txDepth}`
    if (isSavepoint)
      wrapper.run(`SAVEPOINT ${spName}`)
    else
      wrapper.run(mode === 'DEFERRED' ? 'BEGIN' : `BEGIN ${mode}`)
    txDepth++

    try {
      // The transaction handle IS this same connection — bun:sqlite is a single
      // connection, so statements run on the open BEGIN/SAVEPOINT scope.
      const result = yield* wait(fn(sqlFunction))
      txDepth--
      if (isSavepoint)
        wrapper.run(`RELEASE SAVEPOINT ${spName}`)
      else
        wrapper.run('COMMIT')
      return result
    }
    catch (err) {
      txDepth--
      try {
        if (isSavepoint) {
          // Roll back the inner work but keep the outer transaction alive,
          // then release the (now-rolled-back) savepoint.
          wrapper.run(`ROLLBACK TO SAVEPOINT ${spName}`)
          wrapper.run(`RELEASE SAVEPOINT ${spName}`)
        }
        else {
          wrapper.run('ROLLBACK')
        }
      }
      catch {
        // If the rollback itself fails (e.g. the connection is already in an
        // aborted state), surface the ORIGINAL error rather than the cleanup one.
      }
      throw err
    }
  })

  // Nested transactions use savepoint() (matching Bun's native SQL tx API).
  // begin() already switches to SAVEPOINT when txDepth > 0, so aliasing is
  // correct: a nested call always runs with txDepth > 0.
  sqlFunction.savepoint = sqlFunction.begin

  // Postgres two-phase commit — not supported by SQLite. Throw a clear error
  // instead of "not a function" if someone calls it on the sqlite dialect.
  sqlFunction.beginDistributed = async (): Promise<never> => {
    throw new Error('[query-builder] beginDistributed() (two-phase commit) is not supported on SQLite. Use begin()/transaction().')
  }

  // Store the wrapper for access
  sqlFunction._wrapper = wrapper

  return sqlFunction as unknown as SQL
}

/**
 * Reduce a SQLite URL to the filesystem path `bun:sqlite` expects.
 *
 * Accepts the shapes users actually write:
 *   `sqlite://./app.db` -> `./app.db`      (authority-less relative form)
 *   `sqlite:///var/app.db` -> `/var/app.db` (absolute form)
 *   `sqlite:app.db` / `file:app.db` -> `app.db`
 *   `sqlite::memory:` -> `:memory:`
 * A bare path with no scheme is returned untouched.
 */
function sqliteFileFromUrl(url: string): string {
  const stripped = url.replace(/^(?:sqlite|sqlite3|file):/i, '')
  if (stripped === url)
    return url
  // `//` is the URL authority marker, not part of the path. A third slash is
  // the root of an absolute path and must survive.
  const path = stripped.startsWith('///')
    ? stripped.slice(2)
    : stripped.startsWith('//') ? stripped.slice(2) : stripped
  return path || ':memory:'
}

/**
 * Creates a database connection string based on the configured dialect and database settings.
 *
 * Exported so the `DB_*` env preference (see below) can be pinned by direct
 * unit tests — the same pattern as `resolvePoolOptions`/`splitSqlStatements`.
 * It is not re-exported from `src/index.ts`, so it stays internal.
 */
/**
 * The database the library is actually connected to.
 *
 * Resolved the same way `createConnectionString` resolves it: the configured
 * name, with `DB_DATABASE` taking precedence, quotes stripped. The
 * information_schema lookups in `db:wipe` and `db:optimize` used to read
 * `process.env.DB_NAME` — a variable this library neither documents nor reads
 * anywhere else — and fall back to the literal `'test'`, so on MySQL they
 * listed the tables of whatever database happened to be called `test` and
 * silently did nothing to the real one.
 */
export function resolveDatabaseName(dbConfig: DatabaseConfig = config.database as DatabaseConfig): string {
  const raw = process.env.DB_DATABASE || dbConfig?.database || ''
  return String(raw).replace(/^['"]|['"]$/g, '')
}

/** Encode credentials and database names as URL components, never URL syntax. */
function networkConnectionString(scheme: 'postgres' | 'mysql', options: Omit<DatabaseConfig, 'port'> & { port?: number | string }): string {
  const host = options.host || 'localhost'
  const authority = host.includes(':') && !host.startsWith('[') ? `[${host}]` : host
  const url = new URL(`${scheme}://${authority}${options.port === undefined ? '' : `:${options.port}`}`)
  url.username = encodeURIComponent(options.username ?? '')
  url.password = encodeURIComponent(options.password ?? '')
  url.pathname = `/${encodeURIComponent(options.database ?? '')}`
  if (options.ssl)
    url.searchParams.set('ssl', 'true')
  return url.href
}

export function createConnectionString(dialect: SupportedDialect, dbConfig: DatabaseConfig): string {
  // When the host process declares a matching connection via env, prefer it.
  // Consumers that bundle multiple bun-query-builder instances (e.g. the
  // vendored Stacks framework) can leave a given instance on the built-in
  // `test_db`/`postgres` defaults because `setConfig()` only mutates one
  // instance's module-scoped config. Honoring DB_* env here makes every
  // instance connect to the real database + credentials regardless of which
  // config object setConfig reached.
  if ((dialect === 'postgres' || dialect === 'mysql' || dialect === 'singlestore' || dialect === 'vitess') && process.env.DB_CONNECTION === dialect) {
    const e = process.env
    const envDb = (e.DB_DATABASE || dbConfig.database || '').replace(/^['"]|['"]$/g, '')
    const envUser = e.DB_USERNAME || dbConfig.username
    const envPass = e.DB_PASSWORD ?? dbConfig.password ?? ''
    const envHost = e.DB_HOST || dbConfig.host || 'localhost'
    const envPort = e.DB_PORT || dbConfig.port
    // SingleStore and Vitess both speak the MySQL wire protocol, so they dial
    // over `mysql://`. For Vitess the host is vtgate and the database slot
    // carries a keyspace name.
    const scheme = dialect === 'postgres' ? 'postgres' : 'mysql'
    // Managed SingleStore (Helios) and many hosted MySQL/Postgres require TLS —
    // append `?ssl=true` when DB_SSL is set (or the config asks for it).
    const ssl = e.DB_SSL === 'true' || e.DB_SSL === '1' || dbConfig.ssl
    return networkConnectionString(scheme, { database: envDb, username: envUser, password: envPass, host: envHost, port: envPort, ssl })
  }

  // If a full URL is provided, use it directly
  if (dbConfig.url) {
    // ...except for SQLite, where the "connection string" is handed straight to
    // `new Database(filename)` — a filesystem path, not a URL. Passing
    // `sqlite://./app.db` through verbatim made bun:sqlite create a database
    // at the literal path `sqlite:/app.db`, silently stranding every write in
    // a stray `sqlite:/` directory instead of the intended file.
    return dialect === 'sqlite' ? sqliteFileFromUrl(dbConfig.url) : dbConfig.url
  }

  const { database, username, password, host = 'localhost', port, ssl } = dbConfig
  // TLS suffix for the network dialects (honored by Bun's SQL driver).
  const secure = ssl || process.env.DB_SSL === 'true' || process.env.DB_SSL === '1'

  switch (dialect) {
    case 'postgres':
      return networkConnectionString('postgres', { database, username, password, host, port, ssl: secure })

    case 'mysql':
    // SingleStore and Vitess are MySQL wire-compatible; both connect through
    // Bun's `mysql://` driver. Vitess dials vtgate (default port 15306) and
    // its `database` is a keyspace.
    case 'singlestore':
    case 'vitess':
      return networkConnectionString('mysql', { database, username, password, host, port, ssl: secure })

    case 'sqlite':
      // For SQLite, database is treated as the filename
      if (database === ':memory:') {
        return ':memory:'
      }
      // Return just the filename for bun:sqlite
      return database || ':memory:'

    default:
      throw new Error(`Unsupported dialect: ${dialect}`)
  }
}

/**
 * Map the qb-level `pool` config (ms-based, ergonomic) onto the Bun SQL
 * driver's native option names (second resolution). Only the knobs Bun's
 * `SQL` actually honors are emitted — `min`/`autoReconnect` are accepted on
 * `PoolConfig` for forward-compatibility but the driver manages them itself,
 * so they are intentionally not passed through. See
 * stacksjs/bun-query-builder#1014.
 */
export function resolvePoolOptions(pool?: PoolConfig): {
  max?: number
  idleTimeout?: number
  connectionTimeout?: number
  maxLifetime?: number
  prepare?: boolean
} {
  if (!pool)
    return {}
  const out: { max?: number, idleTimeout?: number, connectionTimeout?: number, maxLifetime?: number, prepare?: boolean } = {}
  // Bun's pool timeouts are in seconds; convert from ms (rounded, floored at 0).
  const toSeconds = (ms: number): number => Math.max(0, Math.round(ms / 1000))
  if (typeof pool.max === 'number' && Number.isFinite(pool.max))
    out.max = pool.max
  if (typeof pool.idleTimeoutMs === 'number' && Number.isFinite(pool.idleTimeoutMs))
    out.idleTimeout = toSeconds(pool.idleTimeoutMs)
  if (typeof pool.acquireTimeoutMs === 'number' && Number.isFinite(pool.acquireTimeoutMs))
    out.connectionTimeout = toSeconds(pool.acquireTimeoutMs)
  if (typeof pool.maxLifetimeMs === 'number' && Number.isFinite(pool.maxLifetimeMs))
    out.maxLifetime = toSeconds(pool.maxLifetimeMs)
  if (typeof pool.preparedStatements === 'boolean')
    out.prepare = pool.preparedStatements
  return out
}

/**
 * Returns a Bun SQL instance configured for the current dialect and database settings.
 * For SQLite, uses bun:sqlite directly for better compiled binary support.
 * Handles connection errors gracefully by falling back to in-memory SQLite.
 */
/**
 * The libSQL server a sqlite-dialect config points at, or null for a file.
 *
 * libSQL is SQLite's SQL behind a network transport, so it is selected by the
 * URL rather than by a dialect of its own: every grammar branch keyed on
 * `sqlite` stays correct, and only the connection differs. `database.url`
 * is the documented place; a URL in `database.database` is accepted too,
 * since that slot is the "where is it" field for sqlite.
 */
export function resolveLibSQLTarget(dbConfig: DatabaseConfig = config.database as DatabaseConfig, dialect: SupportedDialect = config.dialect): { url: string, authToken?: string } | null {
  if (dialect !== 'sqlite' || !dbConfig)
    return null
  const url = isLibSQLUrl(dbConfig.url) ? dbConfig.url : isLibSQLUrl(dbConfig.database) ? dbConfig.database : null
  if (!url)
    return null
  return { url, authToken: dbConfig.authToken || undefined }
}

/**
 * What a network connection is opened with: the URL and Bun's `SQL` options.
 *
 * One place, because two things open that connection: the shared async one
 * below, and the model layer's own (see sync-driver.ts), which has to be the
 * same database in every detail or a model would read from somewhere else.
 */
export function networkConnectionTarget(connectionString: string = createConnectionString(config.dialect, config.database)): { url: string, options: Record<string, unknown> } {
  const poolOptions = resolvePoolOptions(config.database.pool)
  const url = new URL(connectionString)
  // Bun lets PGDATABASE override even an explicit URL's database. Preserve
  // the target selected above as an explicit constructor option as well, so
  // multiple configured databases remain isolated in service environments.
  const database = decodeURIComponent(url.pathname.slice(1))
  const postgres = url.protocol === 'postgres:' || url.protocol === 'postgresql:'
  return {
    url: connectionString,
    options: {
      ...poolOptions,
      ...(database ? { database } : {}),
      ...(postgres ? { connection: { ...POSTGRES_SESSION_PARAMETERS } } : {}),
    },
  }
}

/**
 * The runtime parameters every Postgres connection opens with.
 *
 * `TimeZone: 'UTC'`, because a timestamp written without a zone
 * (`2026-12-01T13:05:09.123`) is how a naive UTC value is spelled, and
 * Postgres reads one going into a `timestamptz` column in the session's zone.
 * That is the server's unless the client asks for another, so on a server set
 * to Asia/Manila every such write was stored 8 hours early. Bun sends these
 * when it opens each connection, so they hold on every pooled connection; a
 * `SET` would reach only the one it ran on.
 */
const POSTGRES_SESSION_PARAMETERS = { TimeZone: 'UTC' } as const

export function getBunSql(): SQL {
  const dialect = config.dialect

  // A libSQL server (Turso, sqld, `turso dev`): SQLite SQL over Hrana/HTTP.
  // Construction cannot fail on the network - nothing is sent until the first
  // query - so a bad URL throws here, loudly, rather than falling back.
  const libsql = resolveLibSQLTarget(config.database as DatabaseConfig, dialect)
  if (libsql)
    return createLibSQLSQL(libsql)

  const connectionString = createConnectionString(dialect, config.database)

  try {
    // For SQLite, use our wrapper that uses bun:sqlite directly
    if (dialect === 'sqlite') {
      return createSQLiteSQL(connectionString)
    }

    // For other databases, use Bun's SQL class, threading through any
    // configured connection-pool options (#1014).
    const target = networkConnectionTarget(connectionString)
    const sql = new SQL(target.url, target.options)

    // NOTE: a Bun `SQL` instance is not a Promise and has no `.catch`, so the
    // previous `if (typeof sql.catch === 'function')` handler here was dead
    // code (and would have re-masked exactly the "database does not exist"
    // errors #1022 made loud). Async connection errors surface at query time
    // and via the process-level handler below. See #1039.
    //
    // Every Date this connection binds goes out as an ISO string: with
    // `prepare: false` Bun sends `String(date)`, which Postgres refuses. A
    // no-op for MySQL. See bindings.ts.
    return withDateBindings(sql)
  }
  catch (error) {
    // Surface the real construction failure UNCONDITIONALLY — never gate it
    // behind `verbose`. The previous silent fallback was the root of the
    // "no such table" confusion in stacksjs/bun-query-builder#1022: a
    // misconfigured Postgres/MySQL connection string (e.g. an unparseable URL
    // from un-encoded credentials/database name) was swapped for a fresh,
    // empty in-memory SQLite, so every subsequent query failed with a
    // misleading "no such table" instead of the actual connection error.
    console.error(
      `[query-builder] Failed to create database connection for dialect '${dialect}': ${(error as Error).message}`,
    )

    // Only the sqlite dialect may fall back to in-memory SQLite. For a real
    // network driver, masking the failure with an empty SQLite db hides the
    // misconfiguration and corrupts every later query (and poisons the cached
    // connection until resetConnection()). Fail loudly instead — re-throw the
    // original error so callers see the precise cause.
    if (dialect === 'sqlite') {
      return createSQLiteSQL(':memory:')
    }
    throw error
  }
}

// Note: Connection is created lazily on first access, not at module load time
let _bunSqlInstance: SQL | null = null
let _currentSignature: string | null = null
/** Whether the cached instance was handed in by a caller (`setSqlInstance`) rather than opened from the config. */
let _bunSqlInjected = false

/**
 * Whether a caller supplied the connection. Such a connection lives on this
 * thread and answers with promises, so nothing can run a query through it
 * synchronously: the model layer keeps its promise-returning path for it.
 */
export function hasInjectedSqlInstance(): boolean {
  return _bunSqlInjected && _bunSqlInstance !== null
}

/**
 * Signature of every config field that affects the connection — so a
 * `setConfig` change to host/port/url/credentials/pool (not just dialect +
 * database name) invalidates the cached connection. Previously only
 * dialect + database.database were compared, so e.g. pointing at a new host
 * via setConfig kept the stale connection. See stacksjs/bun-query-builder#1041.
 */
export function connectionSignature(): string {
  const d = config.database
  return JSON.stringify({
    dialect: config.dialect,
    database: d.database,
    username: d.username,
    password: d.password,
    host: d.host,
    port: d.port,
    url: d.url,
    // Compared, never logged: a rotated token must open a new connection.
    authToken: d.authToken,
    pool: resolvePoolOptions(d.pool),
  })
}

export function getOrCreateBunSql(forceNew = false): SQL {
  const signature = connectionSignature()
  const configChanged = _bunSqlInstance !== null && _currentSignature !== signature

  // If forceNew is true, config changed, or we don't have an instance, create a new one
  if (forceNew || configChanged || !_bunSqlInstance) {
    /*
     * Detach the old instance; do NOT close it.
     *
     * This used to call `resetConnection()`, which closes. But the connection
     * being replaced is not necessarily finished with: callers hold query
     * builders that captured it, and closing it here pulled the handle out from
     * under them. A builder cached by the caller stays non-null and perfectly
     * usable-looking while every query through it throws
     * `RangeError: Cannot use a closed database` - from a config change
     * somewhere else entirely, with nothing linking the two
     * (stacksjs/stacks#2415).
     *
     * Replacing the cache is this function's job; deciding that nobody holds
     * the old connection any more is not something it can know. `closeConnection()`
     * and `resetConnection()` stay exactly as they were for callers who DO know
     * - that is what they are for, and their docs already say so.
     */
    detachCachedConnection()
    _bunSqlInstance = getBunSql()
    _currentSignature = signature
  }
  return _bunSqlInstance
}

function detachCachedConnection(): SQL | null {
  const connection = _bunSqlInstance
  ;(connection as unknown as DriverConnection | null)?.flushDeferredInserts?.()
  _bunSqlInstance = null
  _currentSignature = null
  _bunSqlInjected = false
  return connection
}

async function closeSqlConnection(connection: SQL | null): Promise<void> {
  if (!connection || typeof (connection as any).close !== 'function')
    return

  await (connection as any).close()
}

/**
 * Close and discard the cached connection.
 *
 * Use this when the caller needs to know the pool has fully drained before
 * opening another connection, such as test teardown or a graceful shutdown.
 */
export async function closeConnection(): Promise<void> {
  closeSyncDriver()
  await closeSqlConnection(detachCachedConnection())
}

/**
 * Resets the cached database connection.
 * Call this after changing config via setConfig() to ensure the new config is used.
 */
export function resetConnection(): void {
  closeSyncDriver()
  const closing = closeSqlConnection(detachCachedConnection())
  void closing.catch((error) => {
    console.error(`[query-builder] Failed to close database connection: ${(error as Error).message}`)
  })
}

/**
 * Inject a custom SQL instance. Useful for tests or custom connection setups.
 *
 * The signature is stamped alongside it so `getOrCreateBunSql()` treats the
 * injected instance as current: leaving it null would read as "config changed"
 * on the very next call and the injection would be discarded before it was ever
 * used. It also means a later `setConfig()` that changes the connection still
 * invalidates the injected instance, which is the point of the signature.
 */
export function setSqlInstance(sql: SQL): void {
  detachCachedConnection()
  _bunSqlInstance = withDateBindings(sql)
  _currentSignature = connectionSignature()
  _bunSqlInjected = true
}

// Wrapper that catches "Connection closed" errors and retries with a fresh connection
export async function withFreshConnection<T>(fn: (sql: SQL) => Promise<T>): Promise<T> {
  try {
    return await fn(getOrCreateBunSql())
  }
  catch (error: any) {
    // If connection is closed, create a fresh connection and retry once
    if (error?.code === 'ERR_POSTGRES_CONNECTION_CLOSED' || error?.message?.includes('Connection closed')) {
      console.log('-- Connection closed, creating fresh connection...')
      const freshSql = getOrCreateBunSql(true)
      return await fn(freshSql)
    }
    throw error
  }
}

/**
 * Lazy SQL connection proxy - connection is only created when first accessed.
 * This allows setConfig() to be called before any database connection is made.
 */
function createLazyBunSql(): SQL {
  // Create a proxy that lazily initializes the connection on first use.
  // The target MUST be a function: per spec a Proxy is only callable when its
  // target has [[Call]], so a `{}` target makes the `apply` trap dead and
  // `bunSql`...`` / `bunSql(...)` throw "not a function" — which silently broke
  // every method built on the tagged template (upsert/insertOrIgnore/
  // insertGetId/updateOrInsert/save). See stacksjs/bun-query-builder#1035.
  // eslint-disable-next-line no-empty-function
  return new Proxy((function lazyBunSql() {}) as unknown as SQL, {
    get(_target, prop) {
      // Get or create the actual SQL instance
      const sql = getOrCreateBunSql()
      const value = (sql as any)[prop]
      // If it's a function, bind it to the sql instance
      if (typeof value === 'function') {
        return value.bind(sql)
      }
      return value
    },
    apply(_target, _thisArg, args) {
      // Handle tagged template literal calls: bunSql`SELECT ...`
      const sql = getOrCreateBunSql()
      return (sql as any)(...args)
    },
  })
}

// Export a lazy proxy - no connection is made until first use
export const bunSql: SQL = createLazyBunSql()

// NOTE: this module no longer installs a process-wide `unhandledRejection`
// handler. A library has no business doing so: ANY such listener suppresses the
// runtime's default crash for EVERY unhandled rejection in the consumer's
// process (the old handler's body matched only DB errors but silently swallowed
// the rest), masking genuine production bugs. Expected "database does not exist"
// errors during tests are surfaced/awaited at query time now (#1022); a test
// harness that needs to tolerate a missing DB should install its own handler.
// See stacksjs/bun-query-builder#1040.

// Also export the SQL class for advanced usage
export { SQL } from 'bun'
