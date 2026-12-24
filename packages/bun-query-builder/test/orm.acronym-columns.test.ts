/**
 * The ORM and the migration generator must name a column the same way.
 *
 * The generator keeps an acronym together (`apiURL` -> `api_url`), while the
 * ORM put an underscore before every capital (`api_u_r_l`), so a model with
 * such an attribute could not write to the table its own migration created.
 *
 * Every table here is created from the generated migration, and every value is
 * read back with plain SQL, so the two sides cannot be wrong together.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'bun:test'
import { Database } from 'bun:sqlite'
import { clearModelRegistry, config, configureOrm, createModel, createQueryBuilder, createTableFromModel, registerModel } from '../src'
import { buildMigrationPlan, generateSql } from '../src/migrations'
import type { ModelDefinition } from '../src/orm'

const Client = {
  name: 'AcronymClient',
  table: 'acronym_clients',
  traits: { useTimestamps: true },
  attributes: {
    name: { type: 'string', fillable: true },
    apiURL: { type: 'string', fillable: true },
    oauthID: { type: 'string', fillable: true },
    aBC: { type: 'string', fillable: true },
    displayName: { type: 'string', fillable: true },
    signingKEY: { type: 'string', fillable: true, hidden: true },
  },
} as const satisfies ModelDefinition

const APIKey = {
  name: 'APIKey',
  table: 'acronym_api_keys',
  hasMany: ['AcronymUse'],
  attributes: { label: { type: 'string', fillable: true } },
} as const satisfies ModelDefinition

const Use = {
  name: 'AcronymUse',
  table: 'acronym_uses',
  belongsTo: ['APIKey'],
  attributes: { path: { type: 'string', fillable: true } },
} as const satisfies ModelDefinition

const Clients = createModel(Client)
const Keys = createModel(APIKey)
const Uses = createModel(Use)

const previous = config.dialect
let database: Database

function raw(id: unknown): Record<string, unknown> {
  return database.query('SELECT * FROM acronym_clients WHERE id = ?').get(id as number) as Record<string, unknown>
}

function columnsOf(table: string): string[] {
  return (database.query(`PRAGMA table_info(${table})`).all() as { name: string }[]).map(column => column.name)
}

beforeAll(() => {
  config.dialect = 'sqlite'
  clearModelRegistry()
  registerModel(Client.name, Clients)
  registerModel(APIKey.name, Keys)
  registerModel(Use.name, Uses)
})

beforeEach(() => {
  database = new Database(':memory:')
  configureOrm({ database })
  const plan = buildMigrationPlan({ AcronymClient: Client, APIKey, AcronymUse: Use } as any, { dialect: 'sqlite' })
  for (const statement of generateSql(plan)) database.run(statement)
})

afterAll(() => {
  configureOrm({ database: ':memory:' })
  config.dialect = previous
  clearModelRegistry()
})

describe('attributes with an acronym in the name', () => {
  it('are created under these names by the migration generator', () => {
    // Pinned: a different answer here renames columns in existing databases.
    expect(columnsOf('acronym_clients')).toEqual(expect.arrayContaining(['api_url', 'oauth_id', 'a_bc', 'display_name', 'signing_key']))
  })

  it('create() writes the real column', async () => {
    const row = await Clients.create({ name: 'a', apiURL: 'https://a.test', oauthID: 'o1', aBC: 'x', displayName: 'A' })
    expect(raw(row.id)).toMatchObject({ api_url: 'https://a.test', oauth_id: 'o1', a_bc: 'x', display_name: 'A' })
  })

  it('row.update() writes the real column', async () => {
    const row = await Clients.create({ name: 'a', apiURL: 'before', oauthID: 'before' })
    await row.update({ apiURL: 'after', oauthID: 'o2' })
    expect(raw(row.id)).toMatchObject({ api_url: 'after', oauth_id: 'o2' })
  })

  it('row.save() writes the real column, on insert and on update', async () => {
    const row = Clients.make({ name: 'a' })
    row.set('apiURL', 'inserted')
    row.set('oauthID', 'o1')
    await row.save()
    expect(raw(row.id)).toMatchObject({ api_url: 'inserted', oauth_id: 'o1' })

    row.set('apiURL', 'updated')
    row.set('oauthID', 'o2')
    await row.save()
    expect(raw(row.id)).toMatchObject({ api_url: 'updated', oauth_id: 'o2' })
  })

  it('fill() then save() writes the real column', async () => {
    const row = await Clients.create({ name: 'a', apiURL: 'before' })
    row.fill({ apiURL: 'filled', oauthID: 'o3' })
    await row.save()
    expect(raw(row.id)).toMatchObject({ api_url: 'filled', oauth_id: 'o3' })
  })

  it('reads a stored row under the attribute name and the column name', async () => {
    database.run(`INSERT INTO acronym_clients (name, api_url, oauth_id) VALUES ('stored', 'https://s.test', 'o9')`)
    const row = await Clients.where('name', 'stored').firstOrFail()
    expect(row.get('apiURL')).toBe('https://s.test')
    expect(row.get('api_url')).toBe('https://s.test')
    expect(row.get('oauthID')).toBe('o9')
    expect(row.toJSON()).toMatchObject({ api_url: 'https://s.test', oauth_id: 'o9' })
  })

  it('tracks changes by either name', async () => {
    const row = await Clients.create({ name: 'a', apiURL: 'before', oauthID: 'o1' })
    expect(row.isDirty('apiURL')).toBe(false)
    row.set('apiURL', 'after')
    expect(row.isDirty('apiURL')).toBe(true)
    expect(row.isDirty('api_url')).toBe(true)
    expect(row.isDirty('oauthID')).toBe(false)
    expect(row.getOriginal('apiURL')).toBe('before')
  })

  it('filters, sorts and bulk-updates on the real column', async () => {
    await Clients.create({ name: 'b', apiURL: '2' })
    await Clients.create({ name: 'a', apiURL: '1' })
    expect((await Clients.where('apiURL', '2').firstOrFail()).get('name')).toBe('b')
    expect((await Clients.query().orderBy('apiURL', 'asc').get()).map(row => row.get('name'))).toEqual(['a', 'b'])
    await Clients.where('apiURL', '1').update({ oauthID: 'bulk' })
    expect((database.query(`SELECT oauth_id FROM acronym_clients WHERE api_url = '1'`).get() as any).oauth_id).toBe('bulk')
  })

  it('keeps a hidden attribute out of toJSON()', async () => {
    const row = await Clients.create({ name: 'a', signingKEY: 'secret-value' })
    expect(raw(row.id).signing_key).toBe('secret-value')
    expect(JSON.stringify(row.toJSON())).not.toContain('secret-value')
  })

  it('createTableFromModel() makes the same columns as the migration', async () => {
    const migrated = columnsOf('acronym_clients').sort()
    database.run('DROP TABLE acronym_clients')
    await createTableFromModel(Client)
    expect(columnsOf('acronym_clients').sort()).toEqual(migrated)
  })
})

describe('models with an acronym in the name', () => {
  it('join on the foreign key the migration created', async () => {
    expect(columnsOf('acronym_uses')).toContain('api_key_id')
    const key = await Keys.create({ label: 'k' })
    await Uses.create({ path: '/a', api_key_id: key.id })
    const use = await Uses.query().with('apikey').firstOrFail()
    expect((use as any).getRelation('apikey')?.get('label')).toBe('k')
    const loaded = await Keys.query().with('acronymuse').firstOrFail()
    expect((loaded as any).getRelation('acronymuse')).toHaveLength(1)
  })
})

describe('dynamic where methods without a schema', () => {
  function whereSql(method: string): string {
    return String((createQueryBuilder() as any).selectFrom('acronym_clients')[method]('x').toSQL())
  }

  it('name the real column', () => {
    expect(whereSql('whereApiURL')).toContain('WHERE api_url = ?')
    expect(whereSql('whereOauthID')).toContain('WHERE oauth_id = ?')
    expect(whereSql('whereDisplayName')).toContain('WHERE display_name = ?')
  })
})
