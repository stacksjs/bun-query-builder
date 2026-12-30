import type { SupportedDialect } from './types'

/**
 * Reading a SQL script the way a client has to before it sends it: where each
 * statement starts and ends, and what it can do to the database.
 *
 * This is the second line of defence for a read-only connection, never the
 * only one: a function called by a SELECT can still write, and only the
 * database knows that. Open a read-only session wherever the engine has one.
 */

export type StatementKind =
/** Returns rows and changes nothing, as far as the text can tell. */
| 'read'
/** Changes or locks rows. */
| 'write'
/** Changes the structure, users or permissions. */
| 'schema'
| 'transaction'
/** Changes this connection only, such as `SET` and `USE`. */
| 'session'
/** Not recognised. Treat it as a write. */
| 'unknown'

export interface ScannedStatement {
  /** The statement as written, without its semicolon or the space around it. */
  sql: string
  /** Offsets of `sql` in the script. */
  start: number
  end: number
  /** The first word, in capitals. */
  keyword: string
  kind: StatementKind
  /** An `UPDATE`, `DELETE` or `TRUNCATE` that nothing narrows down. */
  everyRow: boolean
  /** A query without a limit of its own, to which `LIMIT n` can be appended on a new line. */
  limitable: boolean
}

interface Word { text: string, depth: number, before: string }

const READS = new Set(['SELECT', 'WITH', 'VALUES', 'TABLE', 'SHOW', 'DESCRIBE', 'DESC', 'EXPLAIN'])
const WRITES = new Set(['INSERT', 'UPDATE', 'DELETE', 'REPLACE', 'MERGE', 'TRUNCATE', 'COPY', 'LOAD', 'CALL', 'EXEC', 'EXECUTE', 'DO', 'LOCK', 'UNLOCK', 'IMPORT', 'HANDLER', 'REFRESH'])
const SCHEMA = new Set(['CREATE', 'ALTER', 'DROP', 'RENAME', 'GRANT', 'REVOKE', 'COMMENT', 'VACUUM', 'REINDEX', 'ANALYZE', 'OPTIMIZE', 'REPAIR', 'CLUSTER', 'ATTACH', 'DETACH', 'SECURITY', 'REASSIGN', 'INSTALL', 'UNINSTALL', 'FLUSH', 'KILL', 'SHUTDOWN', 'RESTART', 'PURGE', 'RESET', 'CHECKPOINT'])
const TRANSACTION = new Set(['BEGIN', 'START', 'COMMIT', 'ROLLBACK', 'SAVEPOINT', 'RELEASE', 'END', 'ABORT', 'PREPARE', 'XA'])
const SESSION = new Set(['SET', 'USE', 'DISCARD', 'LISTEN', 'UNLISTEN', 'DEALLOCATE', 'DECLARE', 'FETCH', 'CLOSE', 'MOVE'])

/** Words that make a query do more than read, wherever they stand outside quotes. */
const CHANGES = new Set(['INSERT', 'UPDATE', 'DELETE', 'MERGE', 'INTO'])

/** Pragmas that report. Each also accepts a table or index name in brackets. */
const PRAGMA_READS = new Set(['table_info', 'table_xinfo', 'table_list', 'index_list', 'index_info', 'index_xinfo', 'foreign_key_list', 'foreign_key_check', 'database_list', 'compile_options', 'collation_list', 'function_list', 'module_list', 'pragma_list', 'integrity_check', 'quick_check'])
/** Pragmas that report without a value and change something with one, in either spelling. */
const PRAGMA_VALUES = new Set(['journal_mode', 'page_count', 'page_size', 'freelist_count', 'schema_version', 'user_version', 'application_id', 'encoding', 'foreign_keys', 'busy_timeout', 'cache_size', 'synchronous', 'query_only', 'auto_vacuum', 'journal_size_limit', 'mmap_size', 'temp_store', 'data_version'])

/** Statements whose body holds semicolons of its own. */
const ROUTINE = new Set(['TRIGGER', 'PROCEDURE', 'FUNCTION', 'EVENT', 'PACKAGE'])
/** What `END` closes when it does not close a `BEGIN` or a `CASE`. */
const BLOCK_ENDS = new Set(['IF', 'LOOP', 'REPEAT', 'WHILE', 'FOR'])

const DOLLAR_TAG = /\$(?:[A-Z_\u0080-\uFFFF][\w\u0080-\uFFFF]*)?\$/iy
const WORD = /[A-Z_\u0080-\uFFFF][\w$\u0080-\uFFFF]*/iy

function mysqlLike(dialect: SupportedDialect): boolean {
  return dialect === 'mysql' || dialect === 'singlestore' || dialect === 'vitess'
}

/** The index past a quoted run that opens at `start`, or -1 when nothing closes it. */
function endOfQuoted(sql: string, start: number, close: string, backslash: boolean): number {
  for (let i = start + 1; i < sql.length; i++) {
    if (backslash && sql[i] === '\\') {
      i++
      continue
    }
    if (sql[i] !== close)
      continue
    if (sql[i + 1] !== close)
      return i + 1
    i++
  }
  return -1
}

/** The index past a comment that opens at `start`. PostgreSQL nests block comments; the others do not. */
function endOfComment(sql: string, start: number, nests: boolean): number {
  if (sql[start] !== '/') {
    const line = sql.indexOf('\n', start)
    return line === -1 ? sql.length : line
  }
  let depth = 1
  let i = start + 2
  while (i < sql.length) {
    if (sql[i] === '*' && sql[i + 1] === '/') {
      i += 2
      if (--depth === 0)
        return i
    }
    else if (nests && sql[i] === '/' && sql[i + 1] === '*') {
      depth++
      i += 2
    }
    else {
      i++
    }
  }
  return -1
}

/**
 * Split a script into its statements and say what each one does.
 *
 * Quoting and comments follow `dialect`: a backslash escapes a quote on MySQL
 * and in PostgreSQL's `E'...'` only, `#` opens a comment on MySQL only, and
 * dollar quotes exist on PostgreSQL only. Getting one of these wrong would
 * show a client a harmless statement where the server sees two.
 */
export function scanStatements(sql: string, dialect: SupportedDialect): ScannedStatement[] {
  const mysql = mysqlLike(dialect)
  const postgres = dialect === 'postgres'
  const found: ScannedStatement[] = []

  let start = -1
  let end = 0
  let words: Word[] = []
  let depth = 0
  let blocks = 0
  let previous = ''
  /** Something in it cannot be read with certainty, so neither can what it does. */
  let doubtful = false

  const finish = (): void => {
    if (start !== -1 && end > start) {
      const text = sql.slice(start, end)
      found.push({ sql: text, start, end, ...describe(text, words, dialect, doubtful) })
    }
    start = -1
    words = []
    depth = 0
    blocks = 0
    previous = ''
    doubtful = false
  }
  /** Text from `from` to `to` belongs to the statement. */
  const take = (from: number, to: number, symbol: string): void => {
    if (start === -1)
      start = from
    end = to
    previous = symbol
  }

  for (let i = 0; i < sql.length; ) {
    const char = sql[i]!
    const next = sql[i + 1]

    if (/\s/.test(char)) {
      i++
      continue
    }

    // MySQL reads `--` as a comment only when a space follows: `5--1` is a sum there.
    const dashes = char === '-' && next === '-' && (!mysql || sql[i + 2] === undefined || /\s/.test(sql[i + 2]!))
    if (dashes || (mysql && char === '#') || (char === '/' && next === '*')) {
      const close = endOfComment(sql, i, postgres)
      // MySQL runs what is inside `/*! */`, and an open comment hides whatever follows it.
      if (close === -1 || (mysql && /^\/\*M?!/.test(sql.slice(i, i + 4)))) {
        doubtful = true
        take(i, close === -1 ? sql.length : close, '')
      }
      i = close === -1 ? sql.length : close
      continue
    }

    if (char === '\'' || char === '"' || (char === '`' && !postgres) || (char === '[' && dialect === 'sqlite')) {
      // `E'...'` is one token: the `E` was read as a word just before.
      const escapes = (mysql && char !== '`') || (postgres && char === '\'' && /(?:^|[^\w$])E$/i.test(sql.slice(Math.max(0, i - 2), i)))
      const close = endOfQuoted(sql, i, char === '[' ? ']' : char, escapes)
      if (close === -1)
        doubtful = true
      take(i, close === -1 ? sql.length : close, 'quoted')
      i = close === -1 ? sql.length : close
      continue
    }

    if (postgres && char === '$') {
      DOLLAR_TAG.lastIndex = i
      const tag = DOLLAR_TAG.exec(sql)?.[0]
      if (tag) {
        const close = sql.indexOf(tag, i + tag.length)
        if (close === -1)
          doubtful = true
        take(i, close === -1 ? sql.length : close + tag.length, 'quoted')
        i = close === -1 ? sql.length : close + tag.length
        continue
      }
    }

    WORD.lastIndex = i
    const word = WORD.exec(sql)?.[0]
    if (word) {
      const text = word.toUpperCase()
      // `o.update` is a column, whatever its name.
      if (previous !== '.')
        words.push({ text, depth, before: previous })
      if (ROUTINE.has(words[1]?.text ?? '') || words[0]?.text === 'CREATE' && words.slice(1, 8).some(item => ROUTINE.has(item.text))) {
        if (text === 'BEGIN' || (text === 'CASE' && previous !== 'END'))
          blocks++
        else if (text === 'END' && blocks > 0 && !BLOCK_ENDS.has(wordAfter(sql, i + word.length)))
          blocks--
      }
      take(i, i + word.length, text)
      i += word.length
      continue
    }

    if (char === ';' && blocks === 0) {
      finish()
      i++
      continue
    }
    if (char === '(')
      depth++
    else if (char === ')')
      depth = Math.max(0, depth - 1)
    // A number is taken whole, so `1e5` does not leave a word behind.
    const number = /^\d[\w.]*/.exec(sql.slice(i, i + 64))?.[0]
    take(i, i + (number?.length ?? 1), number ? 'number' : char)
    i += number?.length ?? 1
  }
  finish()
  return found
}

function wordAfter(sql: string, from: number): string {
  return /^\s+([A-Z]+)/i.exec(sql.slice(from, from + 40))?.[1]?.toUpperCase() ?? ''
}

function describe(sql: string, words: Word[], dialect: SupportedDialect, doubtful: boolean): Pick<ScannedStatement, 'keyword' | 'kind' | 'everyRow' | 'limitable'> {
  const keyword = words[0]?.text ?? ''
  const top = words.filter(word => word.depth === 0)
  const kind = doubtful ? 'unknown' : kindOf(sql, keyword, words, dialect)
  const narrowed = top.some(word => word.text === 'WHERE')
  // `WITH old AS (...) DELETE FROM x` is still a DELETE.
  const verb = keyword === 'WITH' ? top.find(word => word.text === 'UPDATE' || word.text === 'DELETE')?.text : keyword
  const everyRow = (verb === 'TRUNCATE' || verb === 'UPDATE' || verb === 'DELETE') && kind === 'write' && (verb === 'TRUNCATE' || !narrowed)
  const limitable = kind === 'read' && (keyword === 'SELECT' || keyword === 'WITH') && sql.at(0) !== '('
    && !top.some(word => word.text === 'LIMIT' || word.text === 'FETCH' || word.text === 'OFFSET' || word.text === 'FOR' || word.text === 'PROCEDURE' || (word.text === 'LOCK' && mysqlLike(dialect)))
  return { keyword, kind, everyRow, limitable }
}

function kindOf(sql: string, keyword: string, words: Word[], dialect: SupportedDialect): StatementKind {
  if (keyword === 'PRAGMA')
    return pragmaKind(sql)
  if (keyword === 'EXPLAIN' || ((keyword === 'DESCRIBE' || keyword === 'DESC') && mysqlLike(dialect))) {
    // `EXPLAIN ANALYZE` runs what it explains, so it is whatever that is.
    const runs = words.some(word => word.text === 'ANALYZE' || word.text === 'ANALYSE')
    const inner = words.slice(1).find(word => word.depth === 0 && (READS.has(word.text) || WRITES.has(word.text) || SCHEMA.has(word.text)) && word.text !== 'ANALYZE')
    return runs && inner ? kindOf(sql, inner.text, words.slice(words.indexOf(inner)), dialect) : 'read'
  }
  if (keyword === 'SHOW' || keyword === 'DESCRIBE' || keyword === 'DESC')
    return 'read'
  if (READS.has(keyword)) {
    // `SELECT ... INTO`, `FOR UPDATE`, `FOR SHARE` and a WITH that writes.
    const changes = words.some((word, index) => CHANGES.has(word.text)
      || (word.text === 'REPLACE' && words[index + 1]?.text === 'INTO')
      || (word.before === 'FOR' && (word.text === 'SHARE' || word.text === 'NO' || word.text === 'KEY'))
      || (word.text === 'LOCK' && words[index + 1]?.text === 'IN'))
    return changes ? 'write' : 'read'
  }
  if (TRANSACTION.has(keyword))
    return 'transaction'
  if (WRITES.has(keyword))
    return 'write'
  if (SCHEMA.has(keyword))
    return 'schema'
  if (SESSION.has(keyword)) {
    // MySQL's `SET GLOBAL` and `SET PASSWORD` reach past this connection.
    return keyword === 'SET' && words.slice(1).some(word => word.text === 'GLOBAL' || word.text === 'PERSIST' || word.text === 'PERSIST_ONLY' || word.text === 'PASSWORD') || /@@(?:global|persist)/i.test(sql)
      ? 'schema'
      : 'session'
  }
  return 'unknown'
}

function pragmaKind(sql: string): StatementKind {
  const [, name, rest] = /^PRAGMA\s+(?:\w+\.)?(\w+)\s*([\s\S]*)$/i.exec(sql) ?? []
  if (!name)
    return 'unknown'
  const pragma = name.toLowerCase()
  if (PRAGMA_READS.has(pragma))
    return rest?.startsWith('=') ? 'schema' : 'read'
  return PRAGMA_VALUES.has(pragma) && !rest ? 'read' : 'schema'
}

/** Whether every statement of a script only reads. An empty script does not: there is nothing to run. */
export function isReadOnlySql(sql: string, dialect: SupportedDialect): boolean {
  const statements = scanStatements(sql, dialect)
  return statements.length > 0 && statements.every(statement => statement.kind === 'read')
}
