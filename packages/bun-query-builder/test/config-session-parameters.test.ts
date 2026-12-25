/**
 * `database.sessionParameters`: Postgres settings every connection opens with.
 *
 * A `SET` reaches the one pooled connection it ran on. A migration that must
 * not wait on a table lock for ever needs `lock_timeout` on all of them, the
 * model layer's own included, so it goes in the startup message.
 */
import { afterEach, describe, expect, it } from 'bun:test'
import { SQL } from 'bun'
import { config, setConfig } from '../src/config'
import { connectionSignature, getBunSql, networkConnectionTarget } from '../src/db'
import { PG_URL, probePostgres } from './pg'

const original = { dialect: config.dialect, database: { ...config.database } }
const savedConnection = process.env.DB_CONNECTION

afterEach(() => {
  setConfig({ dialect: original.dialect, database: { url: undefined, pool: undefined, sessionParameters: undefined, ...original.database } })
  if (savedConnection === undefined)
    delete process.env.DB_CONNECTION
  else
    process.env.DB_CONNECTION = savedConnection
})

/** Stand in for a server just long enough to read one startup message. */
async function startupParameters(): Promise<Record<string, string>> {
  const received = Promise.withResolvers<Record<string, string>>()
  const server = Bun.listen({
    hostname: '127.0.0.1',
    port: 0,
    socket: {
      data(socket, message) {
        const pairs = message.subarray(8, message.readInt32BE(0)).toString().split('\0')
        const parameters: Record<string, string> = {}
        for (let i = 0; pairs[i]; i += 2)
          parameters[pairs[i]!] = pairs[i + 1]!
        received.resolve(parameters)
        socket.end()
      },
    },
  })
  setConfig({ dialect: 'postgres', database: { url: undefined, host: '127.0.0.1', port: server.port, database: 'app', username: 'app', password: 'app', pool: { max: 1, acquireTimeoutMs: 2000 } } })
  const sql = getBunSql()
  try {
    // The stand-in hangs up, so the query itself always fails.
    void Promise.resolve(sql.unsafe('SELECT 1')).catch(() => {})
    return await received.promise
  }
  finally {
    await sql.close({ timeout: 0 }).catch(() => {})
    server.stop(true)
  }
}

describe('database.sessionParameters', () => {
  it('is sent when a connection opens, beside the UTC time zone', async () => {
    delete process.env.DB_CONNECTION
    setConfig({ database: { sessionParameters: { lock_timeout: 5000 } } })

    expect(await startupParameters()).toMatchObject({ lock_timeout: '5000', TimeZone: 'UTC' })
  })

  it('is sent when DB_CONNECTION decides the connection too', () => {
    process.env.DB_CONNECTION = 'postgres'
    setConfig({ dialect: 'postgres', database: { sessionParameters: { lock_timeout: 5000 } } })

    expect(networkConnectionTarget().options.connection).toEqual({ lock_timeout: '5000', TimeZone: 'UTC' })
  })

  it('sends only the time zone when unset, or set back to undefined', () => {
    delete process.env.DB_CONNECTION
    setConfig({ dialect: 'postgres', database: { sessionParameters: { lock_timeout: 5000 } } })
    setConfig({ database: { sessionParameters: undefined } })

    expect(networkConnectionTarget().options.connection).toEqual({ TimeZone: 'UTC' })
  })

  it('leaves the time zone to the library, which reads every value as UTC', () => {
    setConfig({ dialect: 'postgres', database: { sessionParameters: { TimeZone: 'Asia/Manila' } } })

    expect(networkConnectionTarget().options.connection).toEqual({ TimeZone: 'UTC' })
  })

  it('is not sent to MySQL', () => {
    delete process.env.DB_CONNECTION
    setConfig({ dialect: 'mysql', database: { url: undefined, sessionParameters: { lock_timeout: 5000 } } })

    expect(networkConnectionTarget().options.connection).toBeUndefined()
  })

  it('opens new connections when it changes', () => {
    setConfig({ dialect: 'postgres', database: { sessionParameters: undefined } })
    const before = connectionSignature()
    setConfig({ database: { sessionParameters: { lock_timeout: 5000 } } })

    expect(connectionSignature()).not.toBe(before)
  })
})

const pgAvailable = await probePostgres()

describe.skipIf(!pgAvailable)('lock_timeout as a session parameter (live Postgres)', () => {
  it('gives up on a held table on every pooled connection', async () => {
    const table = `qb_lock_${crypto.randomUUID().replaceAll('-', '').slice(0, 12)}`
    const admin = new SQL({ url: PG_URL, max: 1 })
    const holder = new SQL({ url: PG_URL, max: 1 })
    delete process.env.DB_CONNECTION
    setConfig({ dialect: 'postgres', database: { url: PG_URL, pool: { max: 3 }, sessionParameters: { lock_timeout: 200 } } })
    const sql = getBunSql()
    try {
      await admin.unsafe(`CREATE TABLE ${table} (id int)`)
      await holder.begin(async (tx) => {
        await tx.unsafe(`LOCK TABLE ${table} IN ACCESS SHARE MODE`)
        const outcomes = await Promise.all(Array.from({ length: 3 }, (_, i) =>
          Promise.resolve(sql.unsafe(`ALTER TABLE ${table} ADD COLUMN c${i} int`)).then(() => 'altered', (error: Error) => error.message)))
        for (const outcome of outcomes)
          expect(outcome).toContain('lock timeout')
      })
    }
    finally {
      await sql.close()
      await admin.unsafe(`DROP TABLE IF EXISTS ${table}`)
      await holder.close()
      await admin.close()
    }
  }, 20_000)
})
