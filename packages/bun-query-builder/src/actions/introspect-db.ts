import type { ColumnPlan, IndexPlan, MigrationPlan, NormalizedColumnType, PrimitiveDefault, TablePlan } from '../migrations'
import type { OnForeignKeyAction } from '../schema'
import type { SupportedDialect } from '../types'
import { config, isMysqlLike } from '../config'
import { createQueryBuilder } from '../index'

/**
 * Reverse introspection (stacksjs/bun-query-builder#1047): read a LIVE database
 * and emit `defineModel(...)` source, so an existing schema can be adopted
 * without hand-writing models. Complements the forward `introspect(dir)` which
 * loads models and prints the inferred schema.
 */

export interface IntrospectedColumn {
  name: string
  /** Raw dialect column type, e.g. `varchar(255)`, `integer`, `timestamp`. */
  sqlType: string
  nullable: boolean
  isPrimaryKey: boolean
}

export interface IntrospectedModel {
  table: string
  modelName: string
  primaryKey: string
  columns: IntrospectedColumn[]
  /** Generated `defineModel(...)` TypeScript source. */
  source: string
}

// Match the relation and physical attribute number. Joining constraint names
// across information_schema views is expensive and names can repeat by schema.
const PG_PRIMARY_KEY_COLUMN = `EXISTS (
  SELECT 1 FROM pg_catalog.pg_constraint pk
  WHERE pk.conrelid = to_regclass(format('%I.%I', c.table_schema, c.table_name))
    AND pk.contype = 'p' AND c.ordinal_position = ANY(pk.conkey)
)`

/** The attribute `type` we map a raw SQL column type to. */
export type AttrType = 'string' | 'number' | 'boolean' | 'datetime' | 'json'

/** Map a raw SQL column type to a model attribute type. */
export function sqlTypeToAttr(sqlType: string): AttrType {
  const t = sqlType.toLowerCase()
  // tinyint(1) is the conventional MySQL boolean; check before the int rule.
  if (/^bool|boolean|tinyint\(1\)/.test(t))
    return 'boolean'
  if (/int|serial|numeric|decimal|double|real|float|money/.test(t))
    return 'number'
  if (/timestamp|datetime|date|time/.test(t))
    return 'datetime'
  if (/json/.test(t))
    return 'json'
  return 'string'
}

function singularize(name: string): string {
  if (/ies$/i.test(name))
    return name.replace(/ies$/i, 'y')
  if (/ses$/i.test(name))
    return name.replace(/es$/i, '')
  if (/s$/i.test(name) && !/ss$/i.test(name))
    return name.replace(/s$/i, '')
  return name
}

function pascalCase(name: string): string {
  return name
    .replace(/[-_\s]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('')
}

/** PascalCase, singular model name for a table (`blog_posts` -> `BlogPost`). */
export function modelNameForTable(table: string): string {
  return pascalCase(singularize(table))
}

async function listTables(qb: any, dialect: SupportedDialect): Promise<string[]> {
  if (dialect === 'postgres') {
    const rows = await qb.unsafe(`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY table_name`)
    return rows.map((r: any) => r.table_name)
  }
  if (isMysqlLike(dialect)) {
    const rows = await qb.unsafe(`SELECT table_name FROM information_schema.tables WHERE table_schema = DATABASE() AND table_type = 'BASE TABLE' ORDER BY table_name`)
    return rows.map((r: any) => r.table_name ?? r.TABLE_NAME)
  }
  const rows = await qb.unsafe(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name`)
  return rows.map((r: any) => r.name)
}

async function readColumns(qb: any, dialect: SupportedDialect, table: string): Promise<IntrospectedColumn[]> {
  if (dialect === 'sqlite') {
    const rows = await qb.unsafe(`PRAGMA table_info(${table})`)
    return rows.map((r: any) => ({
      name: r.name,
      sqlType: String(r.type || ''),
      nullable: Number(r.notnull) === 0,
      isPrimaryKey: Number(r.pk) > 0,
    }))
  }
  if (dialect === 'postgres') {
    const rows = await qb.unsafe(
      `SELECT c.column_name, c.data_type, c.is_nullable,
        ${PG_PRIMARY_KEY_COLUMN} AS is_pk
      FROM information_schema.columns c
      WHERE c.table_name = $1 AND c.table_schema = 'public'
      ORDER BY c.ordinal_position`,
      [table],
    )
    return rows.map((r: any) => ({
      name: r.column_name,
      sqlType: String(r.data_type || ''),
      nullable: String(r.is_nullable).toUpperCase() === 'YES',
      isPrimaryKey: Number(r.is_pk) > 0,
    }))
  }
  // mysql
  const rows = await qb.unsafe(
    `SELECT column_name, data_type, is_nullable, column_key
    FROM information_schema.columns
    WHERE table_name = ? AND table_schema = DATABASE()
    ORDER BY ordinal_position`,
    [table],
  )
  return rows.map((r: any) => ({
    name: r.column_name ?? r.COLUMN_NAME,
    sqlType: String(r.data_type ?? r.DATA_TYPE ?? ''),
    nullable: String(r.is_nullable ?? r.IS_NULLABLE).toUpperCase() === 'YES',
    isPrimaryKey: String(r.column_key ?? r.COLUMN_KEY).toUpperCase() === 'PRI',
  }))
}

/** Generate `defineModel(...)` source for one introspected table. */
export function generateModelSource(table: string, columns: IntrospectedColumn[]): string {
  const modelName = modelNameForTable(table)
  const pk = columns.find(c => c.isPrimaryKey)?.name ?? 'id'
  const attrLines = columns.map((c) => {
    const parts = [`type: '${sqlTypeToAttr(c.sqlType)}'`]
    if (!c.nullable && !c.isPrimaryKey)
      parts.push('required: true')
    return `      ${c.name}: { ${parts.join(', ')} },`
  }).join('\n')
  return `export const ${modelName} = defineModel({
  name: '${modelName}',
  table: '${table}',
  primaryKey: '${pk}',
  attributes: {
${attrLines}
  },
})
`
}

/**
 * Introspect the configured live database and return a generated model per
 * table. Pass `tables` to limit the set.
 */
export async function introspectDatabase(opts: { tables?: string[] } = {}): Promise<IntrospectedModel[]> {
  const dialect = (config.dialect as SupportedDialect) || 'postgres'
  const qb = createQueryBuilder() as any
  const tables = opts.tables?.length ? opts.tables : await listTables(qb, dialect)
  const out: IntrospectedModel[] = []
  for (const table of tables) {
    const columns = await readColumns(qb, dialect, table)
    if (!columns.length)
      continue
    out.push({
      table,
      modelName: modelNameForTable(table),
      primaryKey: columns.find(c => c.isPrimaryKey)?.name ?? 'id',
      columns,
      source: generateModelSource(table, columns),
    })
  }
  return out
}

// ---------------------------------------------------------------------------
// Full-plan introspection: read a live database into a `MigrationPlan` so it
// can serve as the `previous` side of the diff. This is the self-healing path
// used when the `.qb` snapshot is missing/stale or the DB drifted. The reverse
// type mapping is necessarily lossy (e.g. SQLite stores string/text/json all
// as TEXT), so the diff engine compares *physical storage types* — see
// `canonicalStorageType` in migrations.ts — to avoid spurious ALTERs.
// ---------------------------------------------------------------------------

/** Map a raw SQL column type back to a normalized model column type. */
export function sqlTypeToNormalized(rawType: string, dialect: SupportedDialect, ctx?: { enumValues?: string[] }): NormalizedColumnType {
  if (ctx?.enumValues && ctx.enumValues.length > 0)
    return 'enum'

  const t = String(rawType || '').toLowerCase().trim()
  const base = t.replace(/\(.*$/, '').replace(/\s+/g, ' ').trim()

  if (isMysqlLike(dialect) && /^tinyint\(1\)/.test(t))
    return 'boolean'
  if (/^bool/.test(base))
    return 'boolean'
  if (base === 'int8' || base === 'bigint' || base === 'bigserial')
    return 'bigint'
  if (/^(?:int|integer|smallint|mediumint|serial|int2|int4|tinyint)/.test(base))
    return 'integer'
  if (/^(?:varchar|character varying|nvarchar|nchar|char|character|bpchar)/.test(base)) {
    const m = t.match(/\((\d+)\)/)
    const len = m ? Number(m[1]) : undefined
    // MySQL's VARCHAR(n) stays a bounded string regardless of whether n is
    // above 255. The bound is carried separately on ColumnPlan; promoting it
    // to `text` here makes an unchanged varchar(500) look different from the
    // model's string(maxLength: 500) on every reconciliation.
    if (isMysqlLike(dialect))
      return 'string'
    return len !== undefined && len > 255 ? 'text' : 'string'
  }
  if (/text|clob/.test(base))
    return 'text'
  if (base === 'float8' || /^double/.test(base))
    return 'double'
  if (/^(?:real|float4|float)/.test(base))
    return 'float'
  if (/^(?:numeric|decimal|money)/.test(base))
    return 'decimal'
  if (base === 'date')
    return 'date'
  // A timezone-aware timestamp is its own plan type, and collapsing it into
  // `datetime` made the model and the live schema disagree forever: on
  // Postgres, where `canonicalStorageType` compares plan types directly, every
  // reconcile-from-database saw `timestamptz` (model) against `datetime`
  // (introspected) and proposed a destructive type change for every such
  // column, on every run.
  // Tested against the full type, not `base`: `base` is cut at the first `(`,
  // so `timestamp(6) with time zone` loses the very words that distinguish it.
  if (base === 'timestamptz' || /\bwith time zone\b/.test(t))
    return 'timestamptz'
  if (/^(?:timestamp|datetime)/.test(base))
    return 'datetime'
  if (/^time/.test(base))
    return 'string'
  if (/json/.test(base))
    return 'json'
  if (/^enum/.test(base))
    return 'enum'
  return 'string'
}

/**
 * Normalize a MySQL information_schema column without discarding physical
 * details carried only by COLUMN_TYPE (for example TINYINT(1) and VARCHAR(n)).
 */
export function mysqlColumnType(
  dataType: unknown,
  columnType: unknown,
  enumValues?: string[],
): NormalizedColumnType {
  return sqlTypeToNormalized(String(columnType || dataType || ''), 'mysql', { enumValues })
}

/** Preserve the physical bound of a MySQL VARCHAR column for round-trip diffs. */
export function mysqlColumnMaxLength(columnType: unknown): number | undefined {
  const match = String(columnType || '').trim().match(/^varchar\((\d+)\)/i)
  if (!match)
    return undefined
  const length = Number(match[1])
  return Number.isSafeInteger(length) && length > 0 ? length : undefined
}

function asAction(raw: unknown): OnForeignKeyAction | undefined {
  const v = String(raw ?? '').toLowerCase().trim()
  if (v === 'cascade' || v === 'restrict' || v === 'set null')
    return v as OnForeignKeyAction
  // `no action` (the SQL default) and anything unrecognized -> undefined.
  return undefined
}

async function buildSqliteTable(qb: any, table: string): Promise<TablePlan> {
  const colRows = await qb.unsafe(`PRAGMA table_info(${JSON.stringify(table)})`)
  const idxList = await qb.unsafe(`PRAGMA index_list(${JSON.stringify(table)})`)
  const fkList = await qb.unsafe(`PRAGMA foreign_key_list(${JSON.stringify(table)})`)
  const ddlRows = await qb.unsafe(`SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?`, [table])
  const ddl = String(ddlRows?.[0]?.sql ?? '')

  // Map column -> FK reference.
  const fkByColumn = new Map<string, ColumnPlan['references']>()
  for (const fk of fkList) {
    fkByColumn.set(String(fk.from), {
      table: String(fk.table),
      column: String(fk.to ?? 'id'),
      onDelete: asAction(fk.on_delete),
      onUpdate: asAction(fk.on_update),
    })
  }

  // Unique single-column indexes -> column.isUnique; collect index plans.
  const indexes: IndexPlan[] = []
  const uniqueColumns = new Set<string>()
  const inlineUnique = new Set<string>()
  for (const idx of idxList) {
    const origin = String(idx.origin ?? '') // 'c' created, 'u' unique constraint, 'pk'
    const physName = String(idx.name ?? '')
    if (origin === 'u') {
      // Inline constraints own their autoindexes. Never include those names
      // in the list of standalone indexes a migration may drop or recreate.
      const parts = await qb.unsafe(`PRAGMA index_xinfo(${JSON.stringify(physName)})`)
      const keys = parts.filter((part: any) => Number(part.key) === 1)
      if (keys.length === 1 && typeof keys[0].name === 'string') {
        uniqueColumns.add(keys[0].name)
        if (keys[0].coll === 'BINARY')
          inlineUnique.add(keys[0].name)
      }
      continue
    }
    if (origin === 'pk' || physName.startsWith('sqlite_autoindex_'))
      continue
    const info = await qb.unsafe(`PRAGMA index_info(${JSON.stringify(physName)})`)
    const partial = Number(idx.partial) === 1
    const computed = info.some((r: any) => Number(r.cid) === -2)
    const ddl = partial || computed ? await sqliteIndexDefinition(qb, physName) : ''
    const terms = computed ? sqliteDateTerms(ddl, info) : undefined
    const columns = terms?.columns ?? info.map((r: any) => String(r.name)).filter(Boolean)
    if (columns.length === 0)
      continue
    const isUnique = Number(idx.unique) === 1
    // A partial index's predicate only lives in its DDL. Without it, a model's
    // `where` and the live index would diff as different indexes on every
    // reconcile, and a unique partial index would read as a plain unique
    // column.
    const where = partial ? parseIndexPredicate(ddl) : undefined
    if (isUnique && columns.length === 1 && !where && !computed)
      uniqueColumns.add(columns[0])
    indexes.push({ name: physName, columns, ...(terms ? { expressions: terms.expressions } : {}), type: isUnique ? 'unique' : 'index', ...(where ? { where } : {}) })
  }

  const columns: ColumnPlan[] = colRows.map((r: any) => {
    const name = String(r.name)
    const enumValues = parseSqliteCheckEnum(ddl, name)
    const isPrimaryKey = Number(r.pk) > 0
    const dflt = r.dflt_value
    const hasDefault = dflt !== null && dflt !== undefined
    return {
      name,
      type: sqlTypeToNormalized(String(r.type ?? ''), 'sqlite', { enumValues }),
      isPrimaryKey,
      isUnique: uniqueColumns.has(name),
      ...(inlineUnique.has(name) ? { sqliteInlineUnique: true } : {}),
      isNullable: isPrimaryKey ? false : Number(r.notnull) === 0,
      hasDefault,
      defaultValue: hasDefault ? (normalizeRawDefault(dflt) as PrimitiveDefault) : undefined,
      enumValues,
      references: fkByColumn.get(name),
    }
  })

  return { table, columns, indexes }
}

async function sqliteIndexDefinition(qb: any, indexName: string): Promise<string> {
  const rows = await qb.unsafe(`SELECT sql FROM sqlite_master WHERE type = 'index' AND name = ?`, [indexName])
  return String(rows?.[0]?.sql ?? '')
}

// PRAGMA index_info reports cid=-2 and a null name for expressions. Recognize
// only the single-identifier calls we emit, never replay arbitrary DDL as SQL.
function sqliteDateTerms(ddl: string, info: { cid: number, name: string | null }[]) {
  const list = ddl.match(/\bON\s+(?:"(?:[^"]|"")*"|\w+)\s*\((.*?)\)\s*(?:WHERE\s|;?$)/is)?.[1]
  const parts = list?.split(',')
  if (!parts || parts.length !== info.length)
    return
  const expressions: Record<string, 'julianday'> = Object.create(null)
  const columns: string[] = []
  for (const [i, row] of info.entries()) {
    if (row.name !== null) {
      columns.push(row.name)
      continue
    }
    const call = parts[i]?.trim().match(/^julianday\s*\(\s*(?:"((?:[^"]|"")+)"|(\w+))\s*\)$/i)
    const column = call?.[1]?.replaceAll('""', '"') ?? call?.[2]
    if (!column || Number(row.cid) !== -2)
      return
    expressions[column] = 'julianday'
    columns.push(column)
  }
  return { columns, expressions }
}

/** The text after the top-level `WHERE` of a `CREATE INDEX` statement, if any. */
export function parseIndexPredicate(ddl: string): string | undefined {
  // The column list is parenthesised, so the first WHERE after its closing
  // paren at depth zero is the predicate's.
  let depth = 0
  let inLiteral = false
  for (let i = 0; i < ddl.length; i++) {
    const ch = ddl[i]
    if (ch === '\'')
      inLiteral = !inLiteral
    if (inLiteral)
      continue
    if (ch === '(')
      depth++
    else if (ch === ')')
      depth--
    else if (depth === 0 && /^where\b/i.test(ddl.slice(i, i + 6)) && /[\s)]/.test(ddl[i - 1] ?? '')) {
      const predicate = ddl.slice(i + 5).trim().replace(/;\s*$/, '').trim()
      return predicate || undefined
    }
  }
  return undefined
}

/** Parse `CHECK ("col" IN ('a','b'))` out of a SQLite table's DDL for one column. */
function parseSqliteCheckEnum(ddl: string, column: string): string[] | undefined {
  if (!ddl)
    return undefined
  // Match the column's CHECK ... IN (...) clause; column may be quoted or bare.
  const re = new RegExp(`(?:"${column}"|\`${column}\`|\\b${column}\\b)\\s+IN\\s*\\(([^)]*)\\)`, 'i')
  const m = ddl.match(re)
  if (!m)
    return undefined
  const values = m[1]
    .split(',')
    .map(s => s.trim().replace(/^'(.*)'$/s, '$1').replace(/''/g, '\''))
    .filter(s => s.length > 0)
  return values.length > 0 ? values : undefined
}

function normalizeRawDefault(raw: unknown): string | number | boolean {
  if (typeof raw === 'number' || typeof raw === 'boolean')
    return raw
  return String(raw)
}

/**
 * The labels of every enum type in the schema, keyed by type name.
 *
 * Postgres reports an enum column as `data_type = 'USER-DEFINED'` with the type
 * name in `udt_name`, and nothing in `information_schema` says what the type's
 * values are. Without this lookup an enum column normalizes to `string`, the
 * model says `enum`, and the diff proposes a type change for every enum column
 * on every run - which is how a schema that is already correct came back as
 * seventy-five "possible data loss" operations and refused to migrate.
 *
 * Read once per introspection rather than per column: a schema has a handful of
 * enum types and hundreds of columns.
 */
async function pgEnumLabels(qb: any): Promise<Map<string, string[]>> {
  const rows = await qb.unsafe(
    `SELECT t.typname AS type_name, e.enumlabel AS label
    FROM pg_type t
      JOIN pg_enum e ON e.enumtypid = t.oid
      JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = 'public'
    ORDER BY t.typname, e.enumsortorder`,
  )

  const labels = new Map<string, string[]>()
  for (const row of rows) {
    const name = String(row.type_name)
    const existing = labels.get(name)
    if (existing)
      existing.push(String(row.label))
    else
      labels.set(name, [String(row.label)])
  }

  return labels
}

/**
 * The plan type for one Postgres column, given what the catalogue knows.
 *
 * Separated from the query so the enum case can be tested without a live
 * database: `USER-DEFINED` is the whole of what `information_schema` says about
 * an enum column, and getting this wrong is invisible until a diff proposes a
 * type change for a column nobody touched.
 */
export function pgColumnType(
  dataType: string,
  udtName: string,
  enums: Map<string, string[]>,
): { type: NormalizedColumnType, enumValues?: string[], enumTypeName?: string } {
  const enumValues = enums.get(udtName)
  const type = sqlTypeToNormalized(String(dataType || udtName || ''), 'postgres', { enumValues })

  return enumValues ? { type, enumValues, enumTypeName: udtName } : { type }
}

/** Precision/scale of a numeric column as reported by information_schema. */
export function decimalFacets(rawPrecision: unknown, rawScale: unknown): { precision?: number, scale?: number } {
  const asInt = (raw: unknown): number | undefined => {
    if (raw === null || raw === undefined || raw === '')
      return undefined
    const n = Number(raw)
    return Number.isSafeInteger(n) && n >= 0 ? n : undefined
  }
  const precision = asInt(rawPrecision)
  const scale = asInt(rawScale)
  return {
    ...(precision !== undefined && precision > 0 ? { precision } : {}),
    ...(scale !== undefined ? { scale } : {}),
  }
}

/** Precision/scale out of a MySQL COLUMN_TYPE such as `decimal(12,4)`. */
export function mysqlDecimalFacets(columnType: unknown): { precision?: number, scale?: number } {
  const match = String(columnType || '').trim().match(/^(?:decimal|numeric)\((\d+)(?:,(\d+))?\)/i)
  if (!match)
    return {}
  return decimalFacets(match[1], match[2] ?? 0)
}

/** A Postgres `character_maximum_length`, or undefined for an unbounded column. */
export function pgColumnMaxLength(raw: unknown): number | undefined {
  if (raw === null || raw === undefined || raw === '')
    return undefined
  const length = Number(raw)
  return Number.isSafeInteger(length) && length > 0 ? length : undefined
}

async function buildPgTable(qb: any, table: string, enumLabels?: Map<string, string[]>): Promise<TablePlan> {
  const enums = enumLabels ?? await pgEnumLabels(qb)
  const colRows = await qb.unsafe(
    `SELECT c.column_name, c.data_type, c.udt_name, c.is_nullable, c.column_default, c.character_maximum_length,
      c.numeric_precision, c.numeric_scale,
      ${PG_PRIMARY_KEY_COLUMN} AS is_pk
    FROM information_schema.columns c
    WHERE c.table_name = $1 AND c.table_schema = 'public'
    ORDER BY c.ordinal_position`,
    [table],
  )

  // Indexes (and uniqueness) via pg_catalog.
  const idxRows = await qb.unsafe(
    `SELECT i.relname AS index_name, ix.indisunique AS is_unique, ix.indisprimary AS is_primary,
            a.attname AS column_name, array_position(ix.indkey, a.attnum) AS ord,
            pg_get_expr(ix.indpred, ix.indrelid) AS where_clause
    FROM pg_class t
      JOIN pg_index ix ON t.oid = ix.indrelid
      JOIN pg_class i ON i.oid = ix.indexrelid
      JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = ANY(ix.indkey)
    WHERE t.relname = $1 AND t.relkind = 'r'
    ORDER BY i.relname, ord`,
    [table],
  )

  // Foreign keys.
  const fkRows = await qb.unsafe(
    `SELECT kcu.column_name, ccu.table_name AS ref_table, ccu.column_name AS ref_column,
            tc.constraint_name, rc.delete_rule, rc.update_rule
    FROM information_schema.table_constraints tc
      JOIN information_schema.key_column_usage kcu ON kcu.constraint_name = tc.constraint_name
      JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name
      JOIN information_schema.referential_constraints rc ON rc.constraint_name = tc.constraint_name
    WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_name = $1 AND tc.table_schema = 'public'`,
    [table],
  )

  const fkByColumn = new Map<string, ColumnPlan['references']>()
  const fkColumnCounts = new Map<string, number>()
  for (const fk of fkRows) {
    const constraintName = String(fk.constraint_name)
    fkColumnCounts.set(constraintName, (fkColumnCounts.get(constraintName) ?? 0) + 1)
  }
  for (const fk of fkRows) {
    const name = String(fk.column_name)
    const existing = fkByColumn.get(name)
    const constraintName = String(fk.constraint_name)
    const constraintNames = fkColumnCounts.get(constraintName) === 1
      ? [...new Set([...(existing?.constraintNames ?? []), constraintName])]
      : existing?.constraintNames
    fkByColumn.set(name, existing
      ? { ...existing, constraintNames }
      : {
          table: String(fk.ref_table),
          column: String(fk.ref_column ?? 'id'),
          onDelete: asAction(fk.delete_rule),
          onUpdate: asAction(fk.update_rule),
          constraintNames,
        })
  }

  const { indexes, uniqueColumns } = groupPhysicalIndexes(table, idxRows.map((r: any) => ({
    indexName: String(r.index_name),
    isUnique: r.is_unique === true || r.is_unique === 't',
    isPrimary: r.is_primary === true || r.is_primary === 't',
    column: String(r.column_name),
    where: r.where_clause ? String(r.where_clause) : undefined,
  })))

  const columns: ColumnPlan[] = colRows.map((r: any) => {
    const name = String(r.column_name)
    const isPrimaryKey = Number(r.is_pk) > 0
    const rawDefault = r.column_default == null ? null : String(r.column_default)
    // nextval(...) is a serial sequence, not a user default.
    const isSerial = rawDefault != null && /nextval\(/i.test(rawDefault)
    const hasDefault = rawDefault != null && !isSerial
    // `data_type` is `USER-DEFINED` for an enum and the type name is in
    // `udt_name`, so the values have to come from the catalogue.
    const columnType = pgColumnType(String(r.data_type ?? ''), r.udt_name == null ? '' : String(r.udt_name), enums)
    return {
      name,
      ...columnType,
      // The bound of a varchar/char column, so a model's `max(n)` and the live
      // column compare by length rather than as two equal `string`s.
      maxLength: columnType.type === 'string' ? pgColumnMaxLength(r.character_maximum_length) : undefined,
      // Likewise a numeric column's precision and scale. Unconstrained
      // `numeric` reports neither and compares as the default.
      ...(columnType.type === 'decimal' ? decimalFacets(r.numeric_precision, r.numeric_scale) : {}),
      isPrimaryKey,
      isUnique: uniqueColumns.has(name),
      isNullable: isPrimaryKey ? false : String(r.is_nullable).toUpperCase() === 'YES',
      hasDefault,
      defaultValue: hasDefault ? (normalizeRawDefault(rawDefault) as PrimitiveDefault) : undefined,
      references: fkByColumn.get(name),
    }
  })

  return { table, columns, indexes }
}

async function buildMysqlTable(qb: any, table: string): Promise<TablePlan> {
  const colRows = await qb.unsafe(
    `SELECT column_name, data_type, column_type, is_nullable, column_default, column_key
    FROM information_schema.columns
    WHERE table_name = ? AND table_schema = DATABASE()
    ORDER BY ordinal_position`,
    [table],
  )
  const idxRows = await qb.unsafe(
    `SELECT index_name, non_unique, seq_in_index, column_name
    FROM information_schema.statistics
    WHERE table_name = ? AND table_schema = DATABASE()
    ORDER BY index_name, seq_in_index`,
    [table],
  )
  const fkRows = await qb.unsafe(
    `SELECT kcu.column_name, kcu.referenced_table_name AS ref_table, kcu.referenced_column_name AS ref_column,
            kcu.constraint_name, rc.delete_rule, rc.update_rule
    FROM information_schema.key_column_usage kcu
      JOIN information_schema.referential_constraints rc
        ON rc.constraint_name = kcu.constraint_name AND rc.constraint_schema = kcu.table_schema
    WHERE kcu.table_name = ? AND kcu.table_schema = DATABASE() AND kcu.referenced_table_name IS NOT NULL`,
    [table],
  )

  const fkByColumn = new Map<string, ColumnPlan['references']>()
  const fkColumnCounts = new Map<string, number>()
  for (const fk of fkRows) {
    const constraintName = String(fk.constraint_name ?? fk.CONSTRAINT_NAME)
    fkColumnCounts.set(constraintName, (fkColumnCounts.get(constraintName) ?? 0) + 1)
  }
  for (const fk of fkRows) {
    const name = String(fk.column_name ?? fk.COLUMN_NAME)
    const existing = fkByColumn.get(name)
    const constraintName = String(fk.constraint_name ?? fk.CONSTRAINT_NAME)
    const constraintNames = fkColumnCounts.get(constraintName) === 1
      ? [...new Set([...(existing?.constraintNames ?? []), constraintName])]
      : existing?.constraintNames
    fkByColumn.set(name, existing
      ? { ...existing, constraintNames }
      : {
          table: String(fk.ref_table ?? fk.REF_TABLE),
          column: String(fk.ref_column ?? fk.REF_COLUMN ?? 'id'),
          onDelete: asAction(fk.delete_rule ?? fk.DELETE_RULE),
          onUpdate: asAction(fk.update_rule ?? fk.UPDATE_RULE),
          constraintNames,
        })
  }

  const { indexes, uniqueColumns } = groupPhysicalIndexes(table, idxRows.map((r: any) => ({
    indexName: String(r.index_name ?? r.INDEX_NAME),
    isUnique: Number(r.non_unique ?? r.NON_UNIQUE) === 0,
    isPrimary: String(r.index_name ?? r.INDEX_NAME).toUpperCase() === 'PRIMARY',
    column: String(r.column_name ?? r.COLUMN_NAME),
  })))

  const columns: ColumnPlan[] = colRows.map((r: any) => {
    const name = String(r.column_name ?? r.COLUMN_NAME)
    const columnType = String(r.column_type ?? r.COLUMN_TYPE ?? '')
    const enumValues = parseMysqlEnum(columnType)
    const key = String(r.column_key ?? r.COLUMN_KEY ?? '').toUpperCase()
    const isPrimaryKey = key === 'PRI'
    const rawDefault = (r.column_default ?? r.COLUMN_DEFAULT)
    const hasDefault = rawDefault != null
    return {
      name,
      type: mysqlColumnType(r.data_type ?? r.DATA_TYPE, columnType, enumValues),
      isPrimaryKey,
      isUnique: uniqueColumns.has(name),
      isNullable: isPrimaryKey ? false : String(r.is_nullable ?? r.IS_NULLABLE).toUpperCase() === 'YES',
      hasDefault,
      defaultValue: hasDefault ? (normalizeRawDefault(rawDefault) as PrimitiveDefault) : undefined,
      enumValues,
      maxLength: mysqlColumnMaxLength(columnType),
      ...mysqlDecimalFacets(columnType),
      references: fkByColumn.get(name),
    }
  })

  return { table, columns, indexes }
}

function parseMysqlEnum(columnType: string): string[] | undefined {
  const m = columnType.match(/^enum\((.*)\)$/i)
  if (!m)
    return undefined
  return m[1]
    .split(',')
    .map(s => s.trim().replace(/^'(.*)'$/s, '$1').replace(/''/g, '\''))
    .filter(s => s.length > 0)
}

/** Collapse per-(index,column) rows into IndexPlans; track single-col unique columns. */
function groupPhysicalIndexes(
  _table: string,
  rows: Array<{ indexName: string, isUnique: boolean, isPrimary: boolean, column: string, where?: string }>,
): { indexes: IndexPlan[], uniqueColumns: Set<string> } {
  const byName = new Map<string, { isUnique: boolean, isPrimary: boolean, columns: string[], where?: string }>()
  for (const r of rows) {
    if (r.isPrimary)
      continue
    const entry = byName.get(r.indexName) ?? { isUnique: r.isUnique, isPrimary: r.isPrimary, columns: [], where: r.where }
    entry.columns.push(r.column)
    byName.set(r.indexName, entry)
  }

  // Index names are reported exactly as the database holds them. The diff
  // qualifies a model's declared name the same way the driver does before
  // comparing, so no un-prefixing is needed here - and un-prefixing would be
  // wrong anyway, since a model may legitimately declare the fully qualified
  // name itself and stripping maps both spellings onto one.
  const indexes: IndexPlan[] = []
  const uniqueColumns = new Set<string>()
  for (const [physName, entry] of byName) {
    if (entry.columns.length === 0)
      continue
    // A unique PARTIAL index constrains only some rows, so it does not make
    // the column unique — reading it as such diffed against every model that
    // declares it in `indexes` as a uniqueness change.
    if (entry.isUnique && entry.columns.length === 1 && !entry.where)
      uniqueColumns.add(entry.columns[0])
    indexes.push({
      name: physName,
      columns: entry.columns,
      type: entry.isUnique ? 'unique' : 'index',
      where: entry.where,
    })
  }
  return { indexes, uniqueColumns }
}

/**
 * Read the live database into a full `MigrationPlan`. Tables are read in the
 * dialect-native way (PRAGMA / information_schema / pg_catalog). The internal
 * `migrations` bookkeeping table is excluded.
 */
export async function buildPlanFromDatabase(dialect?: SupportedDialect, opts: { tables?: string[] } = {}): Promise<MigrationPlan> {
  const d = dialect || (config.dialect as SupportedDialect) || 'postgres'
  const qb = createQueryBuilder() as any
  const allTables = opts.tables?.length ? opts.tables : await listTables(qb, d)
  const tables = allTables.filter((t: string) => t !== 'migrations')

  // Enum labels are a property of the schema, not of a table, so they are read
  // once rather than once per table.
  const enumLabels = d === 'postgres' ? await pgEnumLabels(qb) : undefined

  const out: TablePlan[] = []
  for (const table of tables) {
    let plan: TablePlan
    if (d === 'sqlite')
      plan = await buildSqliteTable(qb, table)
    else if (d === 'postgres')
      plan = await buildPgTable(qb, table, enumLabels)
    else
      plan = await buildMysqlTable(qb, table)
    if (plan.columns.length > 0)
      out.push(plan)
  }

  return { dialect: d, tables: out }
}
