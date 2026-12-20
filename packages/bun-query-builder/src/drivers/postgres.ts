import type { ColumnPlan, IndexPlan, RebuildTableSpec, TablePlan } from '../migrations'
import { decimalTypeSql } from './decimal'
import { qualifiedIndexName } from './index-name'

export interface DialectDriver {
  createEnumType: (enumTypeName: string, values: string[]) => string
  /**
   * Append values to an existing named enum type. Only dialects with named
   * enum types (Postgres) implement it; inline enums (MySQL's `ENUM(...)`,
   * SQLite's CHECK) change with the column definition instead.
   */
  addEnumValues?: (enumTypeName: string, values: string[]) => string
  createTable: (table: TablePlan) => string
  /**
   * `columns` is the table's column plan, which MySQL needs and the others
   * ignore: a key part over a TEXT column has to name a prefix length there,
   * and the length is only knowable from the column's type.
   */
  createIndex: (tableName: string, index: IndexPlan, columns?: readonly ColumnPlan[]) => string
  addForeignKey: (tableName: string, columnName: string, refTable: string, refColumn: string, onDelete?: string, onUpdate?: string, existingConstraintNames?: string[]) => string
  /**
   * Every name a foreign key on this column can carry in a database built
   * from models, for replacing one when live introspection has not said which
   * it is. Drivers that leave this out name it `<table>_<column>_fk` alone.
   */
  foreignKeyConstraintNames?: (tableName: string, columnName: string) => string[]
  addColumn: (tableName: string, column: ColumnPlan) => string
  modifyColumn: (tableName: string, column: ColumnPlan, previous?: ColumnPlan) => string
  /** Rename a column in place (SQLite 3.25+, MySQL 8.0+, Postgres). */
  renameColumn: (tableName: string, from: string, to: string) => string
  /** Rename a table. */
  renameTable: (from: string, to: string) => string
  /**
   * Recreate a table with a new schema, preserving data. Only SQLite needs
   * this (it can't ALTER COLUMN types or DROP constrained columns); the
   * MySQL/Postgres drivers throw since they do those changes in place.
   */
  rebuildTable: (spec: RebuildTableSpec) => string
  dropTable: (tableName: string) => string
  dropColumn: (tableName: string, columnName: string) => string
  dropIndex: (tableName: string, indexName: string) => string
  dropEnumType: (enumTypeName: string) => string
  createMigrationsTable: () => string
  getExecutedMigrationsQuery: () => string
  recordMigrationQuery: () => string

  // ---------------------------------------------------------------------------
  // Query-time fragments
  //
  // DDL is not the only place the dialects disagree, and the disagreements at
  // query time are the expensive ones: a `strftime` or a `json_extract` parses
  // on SQLite and is a syntax error on Postgres, so an application developed
  // against SQLite passes its whole suite and then fails on the live site. The
  // renderers below exist so an application never has to name a dialect.
  // ---------------------------------------------------------------------------

  /**
   * Read one key out of a JSON/JSONB column, yielding text.
   *
   * `key` is SQL, not a value: pass a placeholder (`'?'`, `'$3'`) to bind it, or
   * a quoted literal. SQLite cannot take a bound parameter as a JSON *path* —
   * bound, it is treated as a literal string and matches nothing — so a caller
   * that must interpolate should validate the key against an allowlist first.
   */
  jsonExtract: (column: string, key: string) => string

  /**
   * Truncate a timestamp column to a bucket, rendered as an ISO-8601 string.
   *
   * Every dialect returns the same `YYYY-MM-DDTHH:MM:SS.000Z` shape, because
   * callers compare the result against buckets generated in application code. A
   * format that varied by dialect would line up in development and silently
   * produce empty series in production.
   *
   * `offsetHours` shifts into a target timezone before truncating. Weeks start
   * on Monday everywhere, which SQLite needs to be told and Postgres does not.
   *
   * The column may be a real timestamp or an ISO string in a text column; each
   * driver casts as its dialect requires.
   */
  dateBucket: (column: string, grain: DateBucketGrain, offsetHours?: number) => string

  /**
   * A boolean literal for a SQL statement.
   *
   * SQLite accepts `1` and `0` for a boolean column and Postgres rejects them
   * with `is of type boolean but expression is of type integer`, so an app that
   * writes integers works until the day it meets a stricter database.
   */
  booleanLiteral: (value: boolean) => string
}

/** The buckets {@link DialectDriver.dateBucket} can truncate to. */
export type DateBucketGrain = 'hour' | 'day' | 'week' | 'month' | 'year'

/**
 * The ISO shape every driver's {@link DialectDriver.dateBucket} must produce.
 *
 * Exported so a driver's tests can assert against one definition rather than
 * each restating the format it happens to emit.
 */
export const DATE_BUCKET_FORMAT = 'YYYY-MM-DDTHH:MM:SS.000Z'

export class PostgresDriver implements DialectDriver {
  private quoteIdentifier(id: string): string {
    // Escape double quotes by doubling them, then wrap in quotes
    // This prevents SQL injection through identifier names
    return `"${id.replace(/"/g, '""')}"`
  }

  private getColumnType(column: ColumnPlan): string {
    switch (column.type) {
      // An unbounded `schema.string()` is `text`, not `varchar(255)`. The 255
      // default is a MySQL idiom: there, TEXT cannot be indexed without a
      // prefix length, so a bounded varchar is worth defaulting to. Postgres
      // stores `text` and `varchar(n)` identically and indexes both, so the
      // default bought nothing and cost correctness - a column the model never
      // bounded rejected its own writes with "value too long for type
      // character varying(255)". A declared `.max(n)` is still honoured.
      case 'string': return column.maxLength === undefined ? 'text' : `varchar(${column.maxLength})`
      case 'text': return 'text'
      case 'boolean': return 'boolean'
      case 'integer': return 'integer'
      case 'bigint': return 'bigint'
      case 'float': return 'real'
      case 'double': return 'double precision'
      case 'decimal': return decimalTypeSql(column)
      case 'date': return 'date'
      case 'datetime': return 'timestamp'
      case 'timestamptz': return 'timestamptz'
      case 'json': return 'jsonb'
      case 'enum':
        if (column.enumValues && column.enumValues.length > 0) {
          // Only the generator-stamped, table-qualified name is safe to emit:
          // enum columns sharing a name across tables map to distinct Postgres
          // types, and a guessed `<column>_type` names a type nothing creates,
          // which fails at migration time rather than here. Falling back to
          // text keeps the column usable and its values intact.
          return column.enumTypeName ? this.quoteIdentifier(column.enumTypeName) : 'text'
        }
        return 'text'
      default: return 'text'
    }
  }

  private getPrimaryKeyType(column: ColumnPlan): string {
    switch (column.type) {
      case 'integer': return 'SERIAL'
      case 'bigint': return 'BIGSERIAL'
      default: return this.getColumnType(column)
    }
  }

  private getAutoIncrementClause(_column: ColumnPlan): string {
    // PostgreSQL uses SERIAL types instead of AUTO_INCREMENT
    return ''
  }

  private getDefaultValue(column: ColumnPlan): string {
    if (!column.hasDefault || column.defaultValue === undefined) {
      return ''
    }

    const dv = column.defaultValue
    if (typeof dv === 'string') {
      // Check for raw SQL expressions that should not be quoted
      const upperDv = dv.toUpperCase()

      // The database's own clock in UTC. `CURRENT_TIMESTAMP` is the session's
      // local one, which is a different value on any host not set to UTC and is
      // the bug this spelling exists to avoid.
      if (upperDv === 'UTC_TIMESTAMP')
        return `default (now() AT TIME ZONE 'utc')`

      const rawSqlExpressions = ['CURRENT_TIMESTAMP', 'NOW()', 'NULL', 'CURRENT_DATE', 'CURRENT_TIME']
      if (rawSqlExpressions.includes(upperDv)) {
        return `default ${upperDv}`
      }
      return `default '${dv.replace(/'/g, '\'\'')}'`
    }
    else if (typeof dv === 'number' || typeof dv === 'bigint') {
      return `default ${dv}`
    }
    else if (typeof dv === 'boolean') {
      return `default ${dv ? 'true' : 'false'}`
    }
    else if (dv instanceof Date) {
      return `default '${dv.toISOString()}'`
    }
    return ''
  }

  createEnumType(enumTypeName: string, values: string[]): string {
    const enumValues = values.map(v => `'${v.replace(/'/g, '\'\'')}'`).join(', ')
    return `CREATE TYPE ${this.quoteIdentifier(enumTypeName)} AS ENUM (${enumValues});`
  }

  /**
   * `ALTER TYPE ... ADD VALUE IF NOT EXISTS` per value.
   *
   * Allowed inside a transaction since Postgres 12, but a value added in a
   * transaction cannot be USED (as a default, in an UPDATE) until that
   * transaction commits. The differ therefore emits these in a migration file
   * of their own, ahead of the table's alter file, and the runner applies each
   * file in its own transaction.
   */
  addEnumValues(enumTypeName: string, values: string[]): string {
    return values
      .map(v => `ALTER TYPE ${this.quoteIdentifier(enumTypeName)} ADD VALUE IF NOT EXISTS '${v.replace(/'/g, '\'\'')}';`)
      .join('\n')
  }

  createTable(table: TablePlan): string {
    const columns = table.columns.map(c => this.renderColumn(c)).join(',\n  ')
    return `CREATE TABLE IF NOT EXISTS ${this.quoteIdentifier(table.table)} (\n  ${columns}\n);`
  }

  createIndex(tableName: string, index: IndexPlan): string {
    const kind = index.type === 'unique' ? 'UNIQUE ' : ''
    const idxName = qualifiedIndexName(tableName, index.name)
    const columns = index.columns.map(c => this.quoteIdentifier(c)).join(', ')
    const where = index.where ? ` WHERE ${index.where}` : ''
    return `CREATE ${kind}INDEX IF NOT EXISTS ${this.quoteIdentifier(idxName)} ON ${this.quoteIdentifier(tableName)} (${columns})${where};`
  }

  /** Add a foreign key, dropping exact live constraint names when replacing one. */
  addForeignKey(tableName: string, columnName: string, refTable: string, refColumn: string, onDelete?: string, onUpdate?: string, existingConstraintNames: string[] = []): string {
    const fkName = `${tableName}_${columnName}_fk`
    let sql = `ALTER TABLE ${this.quoteIdentifier(tableName)} ADD CONSTRAINT ${this.quoteIdentifier(fkName)} FOREIGN KEY (${this.quoteIdentifier(columnName)}) REFERENCES ${this.quoteIdentifier(refTable)}(${this.quoteIdentifier(refColumn)})`
    if (onDelete)
      sql += ` ON DELETE ${onDelete.toUpperCase()}`
    if (onUpdate)
      sql += ` ON UPDATE ${onUpdate.toUpperCase()}`

    // IF EXISTS: a column's key can carry either name foreignKeyConstraintNames
    // gives, and only one of them is there to drop.
    const drops = [...new Set(existingConstraintNames)]
      .map(name => `ALTER TABLE ${this.quoteIdentifier(tableName)} DROP CONSTRAINT IF EXISTS ${this.quoteIdentifier(name)};`)
      .join('\n')
    return drops ? `${drops}\n${sql};` : `${sql};`
  }

  /**
   * A key added on its own is named `<table>_<column>_fk` (addForeignKey). One
   * declared in CREATE TABLE is an inline REFERENCES, which Postgres names
   * itself: `<table>_<column>_fkey`, shortened to fit an identifier.
   */
  foreignKeyConstraintNames(tableName: string, columnName: string): string[] {
    return [`${tableName}_${columnName}_fk`, postgresObjectName(tableName, columnName, 'fkey')]
  }

  addColumn(tableName: string, column: ColumnPlan): string {
    const typeSql = this.getColumnType(column)
    const parts: string[] = [this.quoteIdentifier(column.name), typeSql]

    if (!column.isNullable && !column.isPrimaryKey) {
      parts.push('not null')
    }

    const defaultValue = this.getDefaultValue(column)
    if (defaultValue) {
      parts.push(defaultValue)
    }

    return `ALTER TABLE ${this.quoteIdentifier(tableName)} ADD COLUMN ${parts.join(' ')};`
  }

  /**
   * Bring a column to the state the model declares.
   *
   * Postgres needs a separate ALTER per facet, and only the type one was ever
   * emitted - so making a column nullable, or changing its default, generated a
   * migration that ran cleanly and changed nothing. The schema silently
   * disagreed with the models from then on, and the next diff proposed the same
   * no-op again. MySQL never had this because `MODIFY COLUMN` restates the
   * whole definition at once.
   *
   * All three are emitted unconditionally rather than diffed, because each is
   * declarative: setting a column to the nullability it already has is a no-op.
   * `SET NOT NULL` against existing nulls does fail, and should - that is the
   * model asking for something the data does not support, and silence would
   * leave the two disagreeing again.
   */
  modifyColumn(tableName: string, column: ColumnPlan, previous?: ColumnPlan): string {
    const typeSql = this.getColumnType(column)
    const table = this.quoteIdentifier(tableName)
    const name = this.quoteIdentifier(column.name)

    // When the differ knows what the column was, only the facets that changed
    // are written. Restating the rest is harmless in effect but not in cost:
    // `ALTER COLUMN ... TYPE` takes an ACCESS EXCLUSIVE lock on the table even
    // when the type is unchanged, so a default-only change (every managed
    // `created_at` moving from CURRENT_TIMESTAMP to the UTC clock) locked each
    // of the app's largest tables in turn, during a deploy, for nothing. With
    // no previous column the full restatement below still applies.
    // An enum whose allowed values changed. The type string alone does not
    // show it - `"t_c_type"` before and after - so the old fall-through below
    // emitted `ALTER COLUMN ... TYPE "t_c_type"`, a no-op cast to the type the
    // column already had, and the new values never existed.
    if (previous?.type === 'enum' && column.type === 'enum' && column.enumTypeName && column.enumValues?.length && enumChanged(previous, column))
      return this.changeEnumValues(tableName, column, previous)

    if (previous && this.getColumnType(previous) === typeSql && !enumChanged(previous, column)) {
      const statements: string[] = []
      if (!column.isPrimaryKey && previous.isNullable !== column.isNullable)
        statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} ${column.isNullable ? 'DROP NOT NULL' : 'SET NOT NULL'};`)
      const before = this.getDefaultValue(previous)
      const after = this.getDefaultValue(column)
      if (before !== after)
        statements.push(after ? `ALTER TABLE ${table} ALTER COLUMN ${name} SET ${after};` : `ALTER TABLE ${table} ALTER COLUMN ${name} DROP DEFAULT;`)
      if (statements.length)
        return statements.join('\n')
    }

    // The old default comes off before the type changes, and the new one goes
    // on after.
    //
    // Postgres checks the existing default against the new type, and refuses
    // the whole statement when it cannot cast it: turning a `varchar` column
    // that defaults to `'pending'` into an enum fails with "default for column
    // cannot be cast automatically", naming the type rather than the default,
    // which is the part that actually has to move. The column is left as it
    // was and the same migration is proposed again on the next run.
    //
    // Unconditional because it costs nothing when there is no default, and
    // because the case it protects is exactly the one where the generator
    // cannot tell what the old default was: it only knows what the model says
    // the new one should be.
    const statements = [
      `ALTER TABLE ${table} ALTER COLUMN ${name} DROP DEFAULT;`,
      `ALTER TABLE ${table} ALTER COLUMN ${name} TYPE ${typeSql} USING ${name}::${typeSql};`,
    ]

    // A primary key carries NOT NULL through the constraint itself, and saying
    // it again here would fight with it.
    if (!column.isPrimaryKey)
      statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} ${column.isNullable ? 'DROP NOT NULL' : 'SET NOT NULL'};`)

    const defaultValue = this.getDefaultValue(column)
    if (defaultValue)
      statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} SET ${defaultValue};`)

    return statements.join('\n')
  }

  /**
   * Bring an enum column's type to the model's value set.
   *
   * Only additions: `ADD VALUE` for each, then any other facet that changed.
   * (A caller that also uses a new value - as the default, say - must commit
   * the ADD VALUE first; the differ does that by emitting it separately.)
   *
   * Any removal: Postgres cannot drop a value from an enum, so the type is
   * rebuilt - the old one renamed aside, the new one created, the column cast
   * across through text, the old type dropped. The cast fails, and the
   * migration with it, if a row still holds a removed value; that is the
   * model asking for something the data does not support.
   */
  private changeEnumValues(tableName: string, column: ColumnPlan, previous: ColumnPlan): string {
    const table = this.quoteIdentifier(tableName)
    const name = this.quoteIdentifier(column.name)
    const newType = column.enumTypeName!
    const oldType = previous.enumTypeName ?? newType
    const before = previous.enumValues ?? []
    const after = column.enumValues ?? []
    const removed = before.filter(v => !after.includes(v))

    const facets = (): string[] => {
      const out: string[] = []
      if (!column.isPrimaryKey && previous.isNullable !== column.isNullable)
        out.push(`ALTER TABLE ${table} ALTER COLUMN ${name} ${column.isNullable ? 'DROP NOT NULL' : 'SET NOT NULL'};`)
      const was = this.getDefaultValue(previous)
      const now = this.getDefaultValue(column)
      if (was !== now)
        out.push(now ? `ALTER TABLE ${table} ALTER COLUMN ${name} SET ${now};` : `ALTER TABLE ${table} ALTER COLUMN ${name} DROP DEFAULT;`)
      return out
    }

    if (removed.length === 0 && oldType === newType) {
      const added = after.filter(v => !before.includes(v))
      return [this.addEnumValues(oldType, added), ...facets()].filter(Boolean).join('\n')
    }

    const statements: string[] = []
    const aside = `${oldType}__qb_old`
    if (oldType === newType)
      statements.push(`ALTER TYPE ${this.quoteIdentifier(oldType)} RENAME TO ${this.quoteIdentifier(aside)};`)
    statements.push(this.createEnumType(newType, after))
    statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} DROP DEFAULT;`)
    statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} TYPE ${this.quoteIdentifier(newType)} USING ${name}::text::${this.quoteIdentifier(newType)};`)
    if (!column.isPrimaryKey)
      statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} ${column.isNullable ? 'DROP NOT NULL' : 'SET NOT NULL'};`)
    const defaultValue = this.getDefaultValue(column)
    if (defaultValue)
      statements.push(`ALTER TABLE ${table} ALTER COLUMN ${name} SET ${defaultValue};`)
    // A legacy, differently named type may be shared with other columns, so
    // only the one this rebuild renamed aside is dropped.
    if (oldType === newType)
      statements.push(`DROP TYPE ${this.quoteIdentifier(aside)};`)
    return statements.join('\n')
  }

  renameColumn(tableName: string, from: string, to: string): string {
    return `ALTER TABLE ${this.quoteIdentifier(tableName)} RENAME COLUMN ${this.quoteIdentifier(from)} TO ${this.quoteIdentifier(to)};`
  }

  renameTable(from: string, to: string): string {
    return `ALTER TABLE ${this.quoteIdentifier(from)} RENAME TO ${this.quoteIdentifier(to)};`
  }

  rebuildTable(): string {
    // Postgres changes column types/constraints in place via ALTER COLUMN —
    // it never needs the SQLite recreate dance.
    throw new Error('[migrations] rebuildTable is only implemented for SQLite; Postgres uses in-place ALTER.')
  }

  dropTable(tableName: string): string {
    return `DROP TABLE IF EXISTS ${this.quoteIdentifier(tableName)} CASCADE`
  }

  dropColumn(tableName: string, columnName: string): string {
    return `ALTER TABLE ${this.quoteIdentifier(tableName)} DROP COLUMN ${this.quoteIdentifier(columnName)};`
  }

  dropIndex(tableName: string, indexName: string): string {
    const fullIndexName = qualifiedIndexName(tableName, indexName)
    return `DROP INDEX IF EXISTS ${this.quoteIdentifier(fullIndexName)};`
  }

  dropEnumType(enumTypeName: string): string {
    return `DROP TYPE IF EXISTS ${this.quoteIdentifier(enumTypeName)} CASCADE`
  }

  createMigrationsTable(): string {
    return `CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      migration VARCHAR(255) NOT NULL UNIQUE,
      executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  }

  getExecutedMigrationsQuery(): string {
    return 'SELECT migration, executed_at FROM migrations ORDER BY executed_at'
  }

  recordMigrationQuery(): string {
    return 'INSERT INTO migrations (migration) VALUES ($1)'
  }

  /**
   * `->>` yields text, matching what SQLite's `json_extract` returns for a
   * scalar, so the two dialects agree on the type a caller gets back.
   *
   * The cast is explicit because a JSON document is very often kept in a text
   * column: `->>` on a `varchar` is an operator-does-not-exist error, and
   * casting an already-`jsonb` column is free.
   */
  jsonExtract(column: string, key: string): string {
    return `(${column}::jsonb ->> ${key})`
  }

  dateBucket(column: string, grain: DateBucketGrain, offsetHours = 0): string {
    const shifted = offsetHours === 0
      ? `${column}::timestamp`
      : `(${column}::timestamp ${offsetHours >= 0 ? '+' : '-'} interval '${Math.abs(offsetHours)} hours')`

    // date_trunc already starts weeks on Monday, which is what the SQLite
    // driver goes to some trouble to arrange.
    const truncated = grain === 'week' ? `date_trunc('week', ${shifted})` : shifted

    switch (grain) {
      case 'hour':
        return `to_char(${truncated}, 'YYYY-MM-DD"T"HH24:00:00.000"Z"')`
      case 'month':
        return `to_char(${truncated}, 'YYYY-MM-01"T"00:00:00.000"Z"')`
      case 'year':
        return `to_char(${truncated}, 'YYYY-01-01"T"00:00:00.000"Z"')`
      case 'week':
      case 'day':
      default:
        return `to_char(${truncated}, 'YYYY-MM-DD"T"00:00:00.000"Z"')`
    }
  }

  booleanLiteral(value: boolean): string {
    return value ? 'TRUE' : 'FALSE'
  }

  private renderColumn(column: ColumnPlan): string {
    const typeSql = column.isPrimaryKey ? this.getPrimaryKeyType(column) : this.getColumnType(column)
    const parts: string[] = [this.quoteIdentifier(column.name), typeSql]

    if (column.isPrimaryKey) {
      parts.push('PRIMARY KEY')
    }

    if (!column.isNullable && !column.isPrimaryKey) {
      parts.push('not null')
    }

    const defaultValue = this.getDefaultValue(column)
    if (defaultValue) {
      parts.push(defaultValue)
    }

    if (column.references) {
      let reference = `REFERENCES ${this.quoteIdentifier(column.references.table)}(${this.quoteIdentifier(column.references.column)})`
      if (column.references.onDelete)
        reference += ` ON DELETE ${column.references.onDelete.toUpperCase()}`
      if (column.references.onUpdate)
        reference += ` ON UPDATE ${column.references.onUpdate.toUpperCase()}`
      parts.push(reference)
    }

    return parts.join(' ')
  }
}

/** Whether an enum column's allowed values differ, which its type string alone does not show. */
/** The longest identifier Postgres keeps, in bytes (NAMEDATALEN - 1). */
const POSTGRES_IDENTIFIER_BYTES = 63

/** The first `bytes` bytes of `text`, cut back to a whole character. */
function clipBytes(text: string, bytes: number): string {
  const encoded = new TextEncoder().encode(text)
  if (encoded.length <= bytes)
    return text
  let end = bytes
  // A UTF-8 continuation byte is 10xxxxxx: step back to the start of its character.
  while (end > 0 && (encoded[end]! & 0xC0) === 0x80)
    end--
  return new TextDecoder().decode(encoded.subarray(0, end))
}

/**
 * The name Postgres gives an object it names itself, as `makeObjectName` in
 * src/backend/commands/indexcmds.c builds it: `<name1>_<name2>_<label>`, with
 * the longer of the two names shortened a byte at a time until it fits.
 * Postgres adds a number to the label when that name is taken, which only
 * happens when a column has two such keys.
 */
export function postgresObjectName(name1: string, name2: string, label: string): string {
  const encoder = new TextEncoder()
  const available = POSTGRES_IDENTIFIER_BYTES - (1 + encoder.encode(label).length + 1)
  let name1Bytes = encoder.encode(name1).length
  let name2Bytes = encoder.encode(name2).length
  while (name1Bytes + name2Bytes > available) {
    if (name1Bytes > name2Bytes)
      name1Bytes--
    else
      name2Bytes--
  }
  return `${clipBytes(name1, name1Bytes)}_${clipBytes(name2, name2Bytes)}_${label}`
}

function enumChanged(a: ColumnPlan, b: ColumnPlan): boolean {
  return JSON.stringify(a.enumValues ?? []) !== JSON.stringify(b.enumValues ?? [])
}
