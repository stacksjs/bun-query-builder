import type { SupportedDialect } from './types'

/**
 * Everything a database client shows about a database, read over a connection
 * the caller owns. Nothing here touches the configured connection, so one
 * process can read many databases, of different kinds, at the same time.
 */

/** Runs one query and answers with its rows as objects. Placeholders are the dialect's own: `$1` or `?`. */
export type CatalogRunner = (sql: string, params: unknown[]) => Promise<unknown[]> | unknown[]

type Rows = (sql: string, params: unknown[]) => Promise<Record<string, unknown>[]>

export type CatalogTableKind = 'table' | 'partition' | 'foreign' | 'virtual' | 'view' | 'materialized-view'

export interface CatalogColumn {
  name: string
  /** As the database writes it: `varchar(255)`, `numeric(10,2)`, `text[]`. Empty when SQLite was given none. */
  type: string
  nullable: boolean
  /** The default as SQL, or null. */
  default: string | null
  primaryKey: boolean
  /** Computed by the database, so it cannot be written. */
  generated: boolean
  /** Filled in by the database when left out. */
  autoIncrement: boolean
  /** The values an enum or set column takes. */
  options: string[] | null
  comment: string | null
}

export interface CatalogIndex {
  name: string
  /** Column names, or the expression where a part is one. */
  columns: string[]
  unique: boolean
  primary: boolean
  /** Covers only some rows, so it cannot identify every one. */
  partial: boolean
  method: string | null
}

export interface CatalogForeignKey {
  name: string
  columns: string[]
  schema: string
  table: string
  /** Empty when SQLite was told only the table: its primary key is meant. */
  references: string[]
  onUpdate: string
  onDelete: string
}

export interface CatalogTable {
  schema: string
  name: string
  kind: CatalogTableKind
  /** The server's estimate, or null when it has none. Never an exact count. */
  rows: number | null
  bytes: number | null
  comment: string | null
  columns: CatalogColumn[]
  /** In key order, which need not be column order. */
  primaryKey: string[]
  indexes: CatalogIndex[]
  foreignKeys: CatalogForeignKey[]
  /** SQLite: the name that still reaches a row's `rowid`, or null when there is none. */
  rowid: string | null
}

export interface CatalogRoutine {
  schema: string
  name: string
  kind: 'function' | 'procedure' | 'aggregate' | 'window'
  arguments: string
  returns: string | null
}

export interface Catalog {
  dialect: SupportedDialect
  version: string
  /** Where an unqualified name is looked up, or null when nothing is selected. */
  schema: string | null
  /** Every schema the connection can see: a database on MySQL, an attached file on SQLite. */
  schemas: string[]
  tables: CatalogTable[]
  routines: CatalogRoutine[]
}

export interface ReadCatalogOptions {
  /**
   * Which schemas to read in full. Left out: all of them on PostgreSQL and
   * SQLite, and the selected database on MySQL, where a server can hold hundreds.
   */
  schemas?: string[]
}

export async function readCatalog(run: CatalogRunner, dialect: SupportedDialect, options: ReadCatalogOptions = {}): Promise<Catalog> {
  const rows: Rows = async (sql, params) => await run(sql, params) as Record<string, unknown>[]
  if (dialect === 'postgres')
    return readPostgres(rows, options)
  // Not `isMysqlLike` from the config: that would load a project's settings into a reader that has none.
  if (dialect === 'mysql' || dialect === 'singlestore' || dialect === 'vitess')
    return readMysql(rows, dialect, options)
  return readSqlite(rows, options)
}

const text = (value: unknown): string => value == null ? '' : value instanceof Uint8Array ? new TextDecoder().decode(value) : String(value)
const textOrNull = (value: unknown): string | null => value == null ? null : text(value) || null
const truthy = (value: unknown): boolean => value === true || value === 't' || Number(value) === 1
/** A count that may arrive as text or a bigint, and is -1 or null where the server does not know. */
const count = (value: unknown): number | null => value == null || Number(value) < 0 || Number.isNaN(Number(value)) ? null : Number(value)
const list = (value: unknown): string[] => Array.isArray(value) ? value.map(text) : value == null ? [] : JSON.parse(text(value))
const keyOf = (schema: unknown, table: unknown): string => `${text(schema)}\0${text(table)}`

function emptyTable(schema: string, name: string, kind: CatalogTableKind): CatalogTable {
  return { schema, name, kind, rows: null, bytes: null, comment: null, columns: [], primaryKey: [], indexes: [], foreignKeys: [], rowid: null }
}

const PG_KINDS: Record<string, CatalogTableKind> = { r: 'table', p: 'table', f: 'foreign', v: 'view', m: 'materialized-view' }
const PG_ACTIONS: Record<string, string> = { a: 'NO ACTION', r: 'RESTRICT', c: 'CASCADE', n: 'SET NULL', d: 'SET DEFAULT' }
const PG_ROUTINES: Record<string, CatalogRoutine['kind']> = { f: 'function', p: 'procedure', a: 'aggregate', w: 'window' }

async function readPostgres(run: Rows, options: ReadCatalogOptions): Promise<Catalog> {
  const [about] = await run(`SELECT current_setting('server_version') AS version, current_schema() AS schema`, [])
  const schemas = (await run(`SELECT nspname AS name FROM pg_catalog.pg_namespace
    WHERE nspname NOT LIKE 'pg\\_%' AND nspname <> 'information_schema' AND pg_catalog.has_schema_privilege(oid, 'USAGE')
    ORDER BY nspname <> 'public', nspname`, [])).map(row => text(row.name))
    const wanted = options.schemas ? schemas.filter(name => options.schemas!.includes(name)) : schemas
    const tables = new Map<string, CatalogTable>()
    const catalog: Catalog = { dialect: 'postgres', version: text(about?.version), schema: textOrNull(about?.schema), schemas, tables: [], routines: [] }
    if (wanted.length === 0)
      return catalog

    // One text value holds every name. Typed as json, Bun would encode the text a second time.
    const names = [JSON.stringify(wanted)]
    const inScope = `n.nspname IN (SELECT pg_catalog.json_array_elements_text($1::text::json))`

    for (const row of await run(`SELECT n.nspname AS schema, c.relname AS name, c.relkind::text AS kind, c.relispartition AS partition,
      CASE WHEN c.relkind IN ('r', 'm', 'p') THEN c.reltuples::float8 END AS rows,
      CASE WHEN c.relkind IN ('r', 'm') THEN pg_catalog.pg_total_relation_size(c.oid)::text END AS bytes,
      pg_catalog.obj_description(c.oid, 'pg_class') AS comment
    FROM pg_catalog.pg_class c JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
    WHERE c.relkind IN ('r', 'p', 'f', 'v', 'm') AND ${inScope} ORDER BY n.nspname, c.relname`, names)) {
      const table = emptyTable(text(row.schema), text(row.name), truthy(row.partition) ? 'partition' : PG_KINDS[text(row.kind)] ?? 'table')
      tables.set(keyOf(row.schema, row.name), Object.assign(table, { rows: count(row.rows), bytes: count(row.bytes), comment: textOrNull(row.comment) }))
    }

    for (const row of await run(`SELECT n.nspname AS schema, c.relname AS "table", a.attname AS name,
      pg_catalog.format_type(a.atttypid, a.atttypmod) AS type, a.attnotnull AS required,
      pg_catalog.pg_get_expr(d.adbin, d.adrelid) AS "default", a.attidentity::text AS identity, a.attgenerated::text AS generated,
      pg_catalog.col_description(c.oid, a.attnum) AS comment,
      CASE WHEN t.typtype = 'e' THEN (SELECT pg_catalog.json_agg(e.enumlabel ORDER BY e.enumsortorder)::text FROM pg_catalog.pg_enum e WHERE e.enumtypid = t.oid) END AS options
    FROM pg_catalog.pg_attribute a
    JOIN pg_catalog.pg_class c ON c.oid = a.attrelid JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
    JOIN pg_catalog.pg_type t ON t.oid = a.atttypid
    LEFT JOIN pg_catalog.pg_attrdef d ON d.adrelid = a.attrelid AND d.adnum = a.attnum
    WHERE a.attnum > 0 AND NOT a.attisdropped AND c.relkind IN ('r', 'p', 'f', 'v', 'm') AND ${inScope}
    ORDER BY c.oid, a.attnum`, names)) {
      const expression = textOrNull(row.default)
      const generated = text(row.generated).trim() !== ''
      tables.get(keyOf(row.schema, row.table))?.columns.push({
        name: text(row.name),
        type: text(row.type),
        nullable: !truthy(row.required),
        default: expression,
        primaryKey: false,
        generated,
        autoIncrement: text(row.identity).trim() !== '' || (!generated && /^nextval\(/i.test(expression ?? '')),
        options: row.options == null ? null : list(row.options),
        comment: textOrNull(row.comment),
      })
    }

    // `indkey` also lists INCLUDE columns, which are not part of the key: stop at `indnkeyatts`.
    for (const row of await run(`SELECT n.nspname AS schema, c.relname AS "table", i.relname AS name, x.indisunique AS "unique", x.indisprimary AS "primary",
      x.indpred IS NOT NULL AS partial, m.amname AS method,
      (SELECT pg_catalog.json_agg(COALESCE(a.attname, pg_catalog.pg_get_indexdef(x.indexrelid, k.position::int, true)) ORDER BY k.position)::text
        FROM pg_catalog.unnest(x.indkey::int2[]) WITH ORDINALITY AS k(attnum, position)
        LEFT JOIN pg_catalog.pg_attribute a ON a.attrelid = x.indrelid AND a.attnum = k.attnum AND k.attnum <> 0
        WHERE k.position <= x.indnkeyatts) AS columns
    FROM pg_catalog.pg_index x
    JOIN pg_catalog.pg_class c ON c.oid = x.indrelid JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
    JOIN pg_catalog.pg_class i ON i.oid = x.indexrelid JOIN pg_catalog.pg_am m ON m.oid = i.relam
    WHERE x.indisvalid AND ${inScope} ORDER BY NOT x.indisprimary, i.relname`, names)) {
      addIndex(tables.get(keyOf(row.schema, row.table)), { name: text(row.name), columns: list(row.columns), unique: truthy(row.unique), primary: truthy(row.primary), partial: truthy(row.partial), method: textOrNull(row.method) })
    }

    const keyNames = (relation: string, key: string): string => `(SELECT pg_catalog.json_agg(a.attname ORDER BY k.position)::text
    FROM pg_catalog.unnest(${key}) WITH ORDINALITY AS k(attnum, position) JOIN pg_catalog.pg_attribute a ON a.attrelid = ${relation} AND a.attnum = k.attnum)`
    for (const row of await run(`SELECT n.nspname AS schema, c.relname AS "table", o.conname AS name, rn.nspname AS target_schema, rc.relname AS target,
      ${keyNames('o.conrelid', 'o.conkey')} AS columns, ${keyNames('o.confrelid', 'o.confkey')} AS targets, o.confupdtype::text AS on_update, o.confdeltype::text AS on_delete
    FROM pg_catalog.pg_constraint o
    JOIN pg_catalog.pg_class c ON c.oid = o.conrelid JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
    JOIN pg_catalog.pg_class rc ON rc.oid = o.confrelid JOIN pg_catalog.pg_namespace rn ON rn.oid = rc.relnamespace
    WHERE o.contype = 'f' AND ${inScope} ORDER BY o.conname`, names)) {
      tables.get(keyOf(row.schema, row.table))?.foreignKeys.push({
        name: text(row.name),
        columns: list(row.columns),
        schema: text(row.target_schema),
        table: text(row.target),
        references: list(row.targets),
        onUpdate: PG_ACTIONS[text(row.on_update)] ?? 'NO ACTION',
        onDelete: PG_ACTIONS[text(row.on_delete)] ?? 'NO ACTION',
      })
    }

    // What an extension installed is the extension's: PostGIS alone brings hundreds of functions.
    catalog.routines = (await run(`SELECT n.nspname AS schema, p.proname AS name, p.prokind::text AS kind,
      pg_catalog.pg_get_function_identity_arguments(p.oid) AS arguments, pg_catalog.pg_get_function_result(p.oid) AS returns
    FROM pg_catalog.pg_proc p JOIN pg_catalog.pg_namespace n ON n.oid = p.pronamespace
    WHERE ${inScope} AND NOT EXISTS (SELECT 1 FROM pg_catalog.pg_depend d WHERE d.classid = 'pg_catalog.pg_proc'::regclass AND d.objid = p.oid AND d.deptype = 'e')
    ORDER BY n.nspname, p.proname`, names)).map(row => ({
      schema: text(row.schema),
      name: text(row.name),
      kind: PG_ROUTINES[text(row.kind)] ?? 'function',
      arguments: text(row.arguments),
      returns: textOrNull(row.returns),
    }))
    catalog.tables = [...tables.values()]
    return catalog
  }

  /** A primary key is an index too: it marks the table and its columns. */
  function addIndex(table: CatalogTable | undefined, index: CatalogIndex): void {
    if (!table)
      return
    table.indexes.push(index)
    if (index.primary)
      setPrimaryKey(table, index.columns)
  }

  function setPrimaryKey(table: CatalogTable, columns: string[]): void {
    table.primaryKey = columns
    for (const column of table.columns)
      column.primaryKey = columns.includes(column.name)
  }

  const MYSQL_SYSTEM = ['information_schema', 'mysql', 'performance_schema', 'sys', 'cluster', 'memsql']

  async function readMysql(run: Rows, dialect: SupportedDialect, options: ReadCatalogOptions): Promise<Catalog> {
    const [about] = await run('SELECT VERSION() AS version, DATABASE() AS `schema`', [])
    const schemas = (await run('SELECT SCHEMA_NAME AS name FROM information_schema.SCHEMATA ORDER BY SCHEMA_NAME', []))
      .map(row => text(row.name)).filter(name => !MYSQL_SYSTEM.includes(name.toLowerCase()))
    const current = textOrNull(about?.schema)
    // A system schema is left out of the list but can still be asked for by name.
    const wanted = options.schemas ?? (current ? [current] : [])
    const tables = new Map<string, CatalogTable>()
    const catalog: Catalog = { dialect, version: text(about?.version), schema: current, schemas, tables: [], routines: [] }
    if (wanted.length === 0)
      return catalog
    const marks = wanted.map(() => '?').join(', ')

    for (const row of await run(`SELECT TABLE_SCHEMA AS \`schema\`, TABLE_NAME AS name, TABLE_TYPE AS kind, TABLE_ROWS AS \`rows\`,
      DATA_LENGTH + INDEX_LENGTH AS bytes, TABLE_COMMENT AS comment
    FROM information_schema.TABLES WHERE TABLE_SCHEMA IN (${marks}) ORDER BY TABLE_SCHEMA, TABLE_NAME`, wanted)) {
      const view = /VIEW/i.test(text(row.kind))
      const table = emptyTable(text(row.schema), text(row.name), view ? 'view' : 'table')
      // MySQL writes the word VIEW where a view's comment would be.
      tables.set(keyOf(row.schema, row.name), Object.assign(table, view ? {} : { rows: count(row.rows), bytes: count(row.bytes), comment: textOrNull(row.comment) }))
    }

    for (const row of await run(`SELECT TABLE_SCHEMA AS \`schema\`, TABLE_NAME AS \`table\`, COLUMN_NAME AS name, COLUMN_TYPE AS type, IS_NULLABLE AS nullable,
      COLUMN_DEFAULT AS \`default\`, EXTRA AS extra, COLUMN_COMMENT AS comment
    FROM information_schema.COLUMNS WHERE TABLE_SCHEMA IN (${marks}) ORDER BY TABLE_SCHEMA, TABLE_NAME, ORDINAL_POSITION`, wanted)) {
      const type = text(row.type)
      const extra = text(row.extra).toUpperCase()
      tables.get(keyOf(row.schema, row.table))?.columns.push({
        name: text(row.name),
        type,
        nullable: text(row.nullable).toUpperCase() === 'YES',
        // MariaDB spells out a missing default as the word NULL.
        default: row.default == null || text(row.default) === 'NULL' ? null : text(row.default),
        primaryKey: false,
        // `DEFAULT_GENERATED` marks a default that is an expression, not a generated column.
        generated: /\b(?:VIRTUAL|STORED|PERSISTENT)\b/.test(extra),
        autoIncrement: extra.includes('AUTO_INCREMENT'),
        options: mysqlOptions(type),
        comment: textOrNull(row.comment),
      })
    }

    const indexes = new Map<string, CatalogIndex>()
    for (const row of await run(`SELECT TABLE_SCHEMA AS \`schema\`, TABLE_NAME AS \`table\`, INDEX_NAME AS name, NON_UNIQUE AS shared, COLUMN_NAME AS \`column\`, SUB_PART AS part, INDEX_TYPE AS method
    FROM information_schema.STATISTICS WHERE TABLE_SCHEMA IN (${marks}) ORDER BY TABLE_SCHEMA, TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX`, wanted)) {
      const key = `${keyOf(row.schema, row.table)}\0${text(row.name)}`
      let index = indexes.get(key)
      if (!index)
        indexes.set(key, index = { name: text(row.name), columns: [], unique: !truthy(row.shared), primary: text(row.name) === 'PRIMARY', partial: false, method: textOrNull(row.method) })
      index.columns.push(row.column == null ? '(expression)' : text(row.column))
      // An index over the first characters of a column does not tell whole values apart.
      if (row.part != null && !index.primary)
        index.partial = true
    }
    for (const [key, index] of indexes)
      addIndex(tables.get(key.slice(0, key.lastIndexOf('\0'))), index)

    const keys = new Map<string, CatalogForeignKey>()
    for (const row of await run(`SELECT k.TABLE_SCHEMA AS \`schema\`, k.TABLE_NAME AS \`table\`, k.CONSTRAINT_NAME AS name, k.COLUMN_NAME AS \`column\`,
      k.REFERENCED_TABLE_SCHEMA AS target_schema, k.REFERENCED_TABLE_NAME AS target, k.REFERENCED_COLUMN_NAME AS target_column, r.UPDATE_RULE AS on_update, r.DELETE_RULE AS on_delete
    FROM information_schema.KEY_COLUMN_USAGE k
    LEFT JOIN information_schema.REFERENTIAL_CONSTRAINTS r ON r.CONSTRAINT_SCHEMA = k.CONSTRAINT_SCHEMA AND r.CONSTRAINT_NAME = k.CONSTRAINT_NAME AND r.TABLE_NAME = k.TABLE_NAME
    WHERE k.TABLE_SCHEMA IN (${marks}) AND k.REFERENCED_TABLE_NAME IS NOT NULL ORDER BY k.TABLE_SCHEMA, k.TABLE_NAME, k.CONSTRAINT_NAME, k.ORDINAL_POSITION`, wanted)) {
      const key = `${keyOf(row.schema, row.table)}\0${text(row.name)}`
      let foreign = keys.get(key)
      if (!foreign) {
        keys.set(key, foreign = { name: text(row.name), columns: [], schema: text(row.target_schema), table: text(row.target), references: [], onUpdate: text(row.on_update) || 'NO ACTION', onDelete: text(row.on_delete) || 'NO ACTION' })
        tables.get(keyOf(row.schema, row.table))?.foreignKeys.push(foreign)
      }
      foreign.columns.push(text(row.column))
      foreign.references.push(text(row.target_column))
    }

    catalog.routines = (await run(`SELECT ROUTINE_SCHEMA AS \`schema\`, ROUTINE_NAME AS name, ROUTINE_TYPE AS kind, DTD_IDENTIFIER AS \`returns\`
    FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA IN (${marks}) ORDER BY ROUTINE_SCHEMA, ROUTINE_NAME`, wanted)).map(row => ({
      schema: text(row.schema),
      name: text(row.name),
      kind: text(row.kind).toUpperCase() === 'PROCEDURE' ? 'procedure' as const : 'function' as const,
      arguments: '',
      returns: textOrNull(row.returns),
    }))
    catalog.tables = [...tables.values()]
    return catalog
  }

  /** The values of `enum('a','it''s')`. */
  function mysqlOptions(type: string): string[] | null {
    const inside = /^(?:enum|set)\((.*)\)/is.exec(type)?.[1]
    return inside === undefined ? null : [...inside.matchAll(/'((?:[^']|'')*)'/g)].map(match => match[1]!.replaceAll('\'\'', '\''))
  }

  const quoted = (name: string): string => `"${name.replaceAll('"', '""')}"`
  const SQLITE_KINDS: Record<string, CatalogTableKind> = { table: 'table', view: 'view', virtual: 'virtual' }

  async function readSqlite(run: Rows, options: ReadCatalogOptions): Promise<Catalog> {
    const [about] = await run('SELECT sqlite_version() AS version', [])
    const schemas = (await run('PRAGMA database_list', [])).map(row => text(row.name))
    const catalog: Catalog = { dialect: 'sqlite', version: text(about?.version), schema: 'main', schemas, tables: [], routines: [] }

    for (const schema of schemas.filter(name => !options.schemas || options.schemas.includes(name))) {
      // Written by ANALYZE and absent until someone runs it.
      const estimates = new Map<string, number>()
      try {
        for (const row of await run(`SELECT tbl AS name, stat FROM ${quoted(schema)}.sqlite_stat1`, []))
          estimates.set(text(row.name), Number.parseInt(text(row.stat), 10))
      }
      catch { /* never analyzed */ }

      for (const row of await run(`PRAGMA ${quoted(schema)}.table_list`, [])) {
        const name = text(row.name)
        const kind = SQLITE_KINDS[text(row.type)]
        // Shadow tables are how a virtual table stores itself, not something to open.
        if (!kind || /^sqlite_/i.test(name))
          continue
        const table = emptyTable(schema, name, kind)
        table.rows = count(estimates.get(name))
        try {
          await readSqliteTable(run, table, truthy(row.wr))
        }
        catch { /* A view over a missing table, or a module this SQLite lacks: list it, without columns. */ }
        catalog.tables.push(table)
      }
    }
    catalog.tables.sort((a, b) => schemas.indexOf(a.schema) - schemas.indexOf(b.schema) || a.name.localeCompare(b.name, 'en'))
    return catalog
  }

  async function readSqliteTable(run: Rows, table: CatalogTable, withoutRowid: boolean): Promise<void> {
    const from = `${quoted(table.schema)}.`
    const [definition] = await run(`SELECT sql FROM ${from}sqlite_master WHERE name = ? AND type IN ('table', 'view')`, [table.name])
    const keys: [position: number, name: string][] = []
    for (const row of await run(`PRAGMA ${from}table_xinfo(${quoted(table.name)})`, [])) {
      // 1 is a virtual table's hidden column; 2 and 3 are generated ones.
      const hidden = Number(row.hidden)
      if (hidden === 1)
        continue
      if (Number(row.pk) > 0)
        keys.push([Number(row.pk), text(row.name)])
      table.columns.push({
        name: text(row.name),
        type: text(row.type),
        nullable: !truthy(row.notnull) && !(Number(row.pk) > 0 && withoutRowid),
        default: textOrNull(row.dflt_value),
        primaryKey: Number(row.pk) > 0,
        generated: hidden > 1,
        autoIncrement: false,
        options: null,
        comment: null,
      })
    }
    if (table.kind === 'view')
      return

    table.primaryKey = keys.sort((a, b) => a[0] - b[0]).map(key => key[1])
    // A lone INTEGER key is the row's own number: SQLite fills it in and never stores NULL there.
    const only = table.primaryKey.length === 1 && table.columns.find(column => column.primaryKey)
    if (only && only.type.toUpperCase() === 'INTEGER' && !withoutRowid && !/\bPRIMARY\s+KEY\s+DESC\b/i.test(text(definition?.sql)))
      Object.assign(only, { autoIncrement: true, nullable: false })
    if (!withoutRowid && table.kind === 'table')
      table.rowid = ['rowid', '_rowid_', 'oid'].find(name => !table.columns.some(column => column.name.toLowerCase() === name)) ?? null

    for (const row of await run(`PRAGMA ${from}index_list(${quoted(table.name)})`, [])) {
      const columns = await run(`PRAGMA ${from}index_info(${quoted(text(row.name))})`, [])
      table.indexes.push({
        name: text(row.name),
        columns: columns.map(column => column.name == null ? '(expression)' : text(column.name)),
        unique: truthy(row.unique),
        primary: text(row.origin) === 'pk',
        partial: truthy(row.partial),
        method: null,
      })
    }

    const foreign = new Map<number, CatalogForeignKey>()
    for (const row of await run(`PRAGMA ${from}foreign_key_list(${quoted(table.name)})`, [])) {
      const id = Number(row.id)
      if (!foreign.has(id))
        foreign.set(id, { name: `fk_${table.name}_${id}`, columns: [], schema: table.schema, table: text(row.table), references: [], onUpdate: text(row.on_update), onDelete: text(row.on_delete) })
      foreign.get(id)!.columns.push(text(row.from))
      if (row.to != null)
        foreign.get(id)!.references.push(text(row.to))
    }
    table.foreignKeys = [...foreign.values()]
  }
