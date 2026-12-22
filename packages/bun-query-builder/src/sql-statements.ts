/** Splitting a SQL script into the statements a driver runs one at a time. */

export interface SplitSqlOptions {
  /**
   * `'inside'` keeps the comments inside a statement and drops those before it, so the statement
   * reaches the database as it was written. `'none'` drops them all, for code that reads the SQL.
   */
  comments?: 'inside' | 'none'
}

/** What `END` closes in a MySQL body when it does not close the `BEGIN` block itself. */
const COMPOUND_END = /^\s+(?:CASE|IF|LOOP|REPEAT|WHILE)\b/i
const CREATE_TRIGGER = /^CREATE\s+(?:OR\s+REPLACE\s+)?(?:DEFINER\s*=\s*\S+\s+)?(?:TEMP\s+|TEMPORARY\s+)?TRIGGER\b/i
const DOLLAR_TAG = /\$(?:[A-Z_]\w*)?\$/iy
const WORD = /[A-Z_][\w$]*/iy

/** The index just past the quoted text that opens at `start`. A doubled quote does not close it. */
function endOfQuoted(sql: string, start: number): number {
  const quote = sql[start]
  for (let i = start + 1; i < sql.length; i++) {
    if (sql[i] !== quote)
      continue
    if (sql[i + 1] !== quote)
      return i + 1
    i++
  }
  return sql.length
}

/**
 * Split a SQL script at the semicolons that end a statement: not those in quoted text, a comment, a
 * Postgres dollar-quoted body, or the body of a trigger.
 *
 * A trigger's body is `BEGIN statement; ... END`. SQLite's own rule for where one is complete is the
 * `END` that directly follows a semicolon, which the `END` of a `CASE` expression never does. A
 * trigger with no `BEGIN`, as on Postgres, ends at its first semicolon like any other statement.
 */
export function splitSqlStatements(sql: string, options: SplitSqlOptions = {}): string[] {
  const keepComments = options.comments !== 'none'
  const statements: string[] = []
  let current = ''
  /** The last word or symbol of the statement, comments and spaces aside. */
  let previous = ''
  /** How many `BEGIN` blocks of a trigger are open. */
  let blocks = 0

  const finish = (): void => {
    const statement = current.trim()
    if (statement)
      statements.push(statement)
    current = ''
    previous = ''
    blocks = 0
  }

  for (let i = 0; i < sql.length;) {
    const char = sql[i]!
    let end = i + 1

    if ((char === '-' && sql[i + 1] === '-') || (char === '/' && sql[i + 1] === '*')) {
      const line = char === '-'
      const close = line ? sql.indexOf('\n', i) : sql.indexOf('*/', i + 2)
      // A line comment leaves its newline, so the words on either side stay apart.
      end = close === -1 ? sql.length : line ? close : close + 2
      // `previous` is empty until the statement has begun: what comes before it is dropped.
      if (keepComments && previous)
        current += sql.slice(i, end)
      else if (!line)
        current += ' '
      i = end
      continue
    }

    if (char === ';' && blocks === 0) {
      finish()
      i = end
      continue
    }

    if (char === '\'' || char === '"' || char === '`') {
      end = endOfQuoted(sql, i)
      previous = char
    }
    else if (char === '$') {
      DOLLAR_TAG.lastIndex = i
      const tag = DOLLAR_TAG.exec(sql)?.[0]
      if (tag) {
        const close = sql.indexOf(tag, i + tag.length)
        end = close === -1 ? sql.length : close + tag.length
      }
      previous = char
    }
    else if (/[A-Z_]/i.test(char)) {
      WORD.lastIndex = i
      const word = WORD.exec(sql)![0]
      end = i + word.length
      const upper = word.toUpperCase()
      if (upper === 'BEGIN' && previous !== '.' && CREATE_TRIGGER.test(current.trimStart()))
        blocks += blocks === 0 || /^(?:;|BEGIN|THEN|ELSE|DO|LOOP|REPEAT|:)$/.test(previous) ? 1 : 0
      else if (upper === 'END' && blocks > 0 && /^(?:;|BEGIN)$/.test(previous) && !COMPOUND_END.test(sql.slice(end, end + 32)))
        blocks--
      previous = upper
    }
    else if (/\d/.test(char)) {
      // A number and the letters in it, so the `e` of `1e5` is not read as a word.
      while (end < sql.length && /[\w.]/.test(sql[end]!))
        end++
      previous = char
    }
    else if (!/\s/.test(char)) {
      previous = char
    }

    current += sql.slice(i, end)
    i = end
  }
  finish()
  return statements
}
