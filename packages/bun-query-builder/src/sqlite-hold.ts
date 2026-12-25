/**
 * Waiting for a lock this process holds itself.
 *
 * On SQLite the builder and the model layer each have a connection of their
 * own (orm.ts). A `db.transaction()` whose callback waits keeps its locks
 * while other code runs, and a model call from that other code can need them.
 * SQLite's own answer is to block the thread for `busy_timeout`. That can
 * never help here: the transaction needs the thread to go on. So the process
 * stood still for five seconds and the call then failed with `SQLITE_BUSY`
 * (stacksjs/stacks#3757).
 *
 * `transaction()` holds its database here while it is open. A model statement
 * that meets a held database is tried without blocking, and if it is refused
 * it waits for the transaction with the thread free, and is then a promise, as
 * a statement that waits for a lock is on Postgres and MySQL. One that needs
 * no lock the transaction has is answered in place, as ever.
 */

import { AsyncLocalStorage } from 'node:async_hooks'
import { realpathSync } from 'node:fs'
import { resolve as resolvePath } from 'node:path'
import { Database } from 'bun:sqlite'
import { config } from './config'
import { settle, wait } from './settle'
import { DEFAULT_STATEMENT_TIMEOUT_MS } from './sync-driver'

interface Hold {
  readonly database: Database
  /** Resolves when the transaction has committed or rolled back. Made when someone first waits. */
  settled?: Promise<void>
  release?: () => void
}

/** The open transactions. Empty nearly always, which is all a statement has to ask. */
const holds = new Set<Hold>()

/** The holds this code runs inside of. Waiting for one of them would be waiting for itself. */
const inside = new AsyncLocalStorage<readonly Hold[]>()

/** The file behind a connection, or null for an in-memory database, which no other connection can lock. */
function fileOf(database: Database): string | null {
  const name = database.filename
  if (!name || name === ':memory:' || name.startsWith('file::memory:'))
    return null
  try {
    return realpathSync(name)
  }
  catch {
    return resolvePath(name)
  }
}

/** Whether two connections are on one database file. */
export function sameSqliteFile(left: Database, right: Database): boolean {
  const file = fileOf(left)
  return file !== null && file === fileOf(right)
}

/**
 * Hold a transaction's database until `release`. `run` calls the transaction's
 * callback. Undefined when the connection is not a `bun:sqlite` one.
 */
export function holdSqlite(connection: unknown): { run: <T>(fn: () => T) => T, release: () => void } | undefined {
  const database = (connection as { _wrapper?: { database?: unknown } } | undefined)?._wrapper?.database
  if (!(database instanceof Database))
    return undefined
  const hold: Hold = { database }
  holds.add(hold)
  return {
    run: fn => inside.run([...(inside.getStore() ?? []), hold], fn),
    release: () => {
      holds.delete(hold)
      hold.release?.()
    },
  }
}

/** The transaction elsewhere in this process that `database` may have to wait for. */
function holdOn(database: Database): Hold | undefined {
  const own = inside.getStore()
  for (const hold of holds) {
    if (hold.database !== database && !own?.includes(hold) && sameSqliteFile(hold.database, database))
      return hold
  }
  return undefined
}

function settledHold(hold: Hold): Promise<void> {
  return hold.settled ??= new Promise((resolve) => {
    hold.release = resolve
  })
}

/** Run `statement` once, refused at once rather than after `busy_timeout` if it needs a lock. */
function tryNow<T>(database: Database, statement: () => T): { answer: T } | { refused: unknown } {
  const { timeout } = database.query('PRAGMA busy_timeout').get() as { timeout: number }
  database.run('PRAGMA busy_timeout = 0')
  try {
    return { answer: statement() }
  }
  catch (error) {
    if ((error as { code?: unknown } | null)?.code !== 'SQLITE_BUSY')
      throw error
    return { refused: error }
  }
  finally {
    database.run(`PRAGMA busy_timeout = ${timeout}`)
  }
}

/**
 * Run a model statement on `database`, waiting for this process's own
 * transactions where it needs a lock they have. A statement that SQLite
 * refused has changed nothing, so it is safe to run again.
 *
 * The wait ends at `models.timeoutMs`, as it does on Postgres and MySQL: a
 * transaction that waits for this very statement would otherwise never end.
 */
export function whenSqliteIsFree<T>(database: Database, statement: () => T): T {
  if (holds.size === 0 || !holdOn(database))
    return statement()
  return settle(function* (): Generator<unknown, T, unknown> {
    const limit = config.models?.timeoutMs ?? DEFAULT_STATEMENT_TIMEOUT_MS
    const since = performance.now()
    for (;;) {
      const hold = holdOn(database)
      // What still has the lock is another process, and `busy_timeout` is for that.
      if (!hold)
        return statement()
      const tried = tryNow(database, statement)
      if ('answer' in tried)
        return tried.answer
      if (!(yield* wait(settlesWithin(hold, limit > 0 ? limit - (performance.now() - since) : 0, limit > 0))))
        throw tried.refused
    }
  })
}

/** Whether the transaction ended in time. */
async function settlesWithin(hold: Hold, ms: number, limited: boolean): Promise<boolean> {
  const settled = settledHold(hold).then(() => true)
  if (!limited)
    return settled
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([settled, new Promise<boolean>((resolve) => {
      timer = setTimeout(resolve, Math.max(0, ms), false)
    })])
  }
  finally {
    clearTimeout(timer)
  }
}
