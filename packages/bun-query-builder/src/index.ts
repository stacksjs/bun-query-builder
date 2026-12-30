export * from './actions'
export * from './browser'
export * from './client'
export * from './model'
export * from './config'
export * from './drivers'
export * from './dynamodb-client'
export * from './dynamodb-single-table'
export * from './dynamodb-tooling-adapter'
export * from './dynamodb'
export * from './factory'
export * from './faker-compat'
export * from './inflect'
export * from './libsql'
export * from './loader'
export * from './meta'
export * from './migrations'
export * from './pivot'
export * from './orm'
// The runner the model layer is written with, for code built on top of it that
// wants the same property: synchronous when everything it touches is.
export { answersHere, ASYNC_CALLBACK, declaredAsync, isThenable, settle, standingFor, wait, waitAll } from './settle'
export { StatementTimeoutError } from './sync-driver'
export * from './schema'
export * from './seeder'
export * from './sqlite-pragmas'
export type { DeferredInsert } from './sqlite-deferred-inserts'
export * from './type-inference'
export * from './types'

// Resolve ambiguous re-exports by explicitly choosing which module's version to use
export type { WhereOperator } from './browser'
// The ORM builder that `createModel(...).query()` and `defineModel(...).query()`
// return. It was the DynamoDB interface, which only the dynamodb entry point
// should name that; it stays reachable here under an explicit alias.
export type { ModelQueryBuilder } from './orm'
export type { ModelQueryBuilder as DynamoDBModelQueryBuilder } from './dynamodb'
export type { ColumnName, QueryBuilder } from './client'
export { type ModelDefinition, defineModel } from './model'
export type { ModelRecord } from './schema'
export type { ModelDefinition as OrmModelDefinition, ModelStatic as OrmModelStatic } from './orm'

// Explicit re-exports for model registry functions
export { getModel, getAllModels, getModelRegistry, hasModel, clearModelRegistry, registerModel } from './model'

// Re-export the canonical relation-name inference shared with the ORM.
export type { InferRelationNames } from './type-inference'

// Explicit re-exports for type inference utilities
export type {
  InferAttributes,
  InferFillableAttributes,
  InferPrimaryKey,
  InferTableName,
  InferNumericColumns,
  InferColumnNames,
  InferHiddenKeys,
  InferGuardedKeys,
  InferPivotColumns,
  ModelRow,
  ModelRowLoose,
  ModelCreateData,
  ModelCreateDataLoose,
  RelationCardinality,
} from './type-inference'

export { toDialectPlaceholders } from './sql-fragments'

export { readCatalog } from './catalog'
export type { Catalog, CatalogColumn, CatalogForeignKey, CatalogIndex, CatalogRoutine, CatalogRunner, CatalogTable, CatalogTableKind, ReadCatalogOptions } from './catalog'
export { isReadOnlySql, scanStatements } from './sql-scan'
export type { ScannedStatement, StatementKind } from './sql-scan'

export { auditSchemaDrift, familyOfDeclared, familyOfSqlType, formatSchemaDrift, satisfies } from './actions/schema-drift'
export type { ColumnDrift, SchemaDrift, TypeFamily } from './actions/schema-drift'
