/**
 * Reading a database's structure and what a script would do, on their own:
 * no configuration, no driver and nothing from Bun, so a helper process starts
 * at once and a page can use them too.
 */
export { readCatalog } from './catalog'
export type { Catalog, CatalogColumn, CatalogForeignKey, CatalogIndex, CatalogRoutine, CatalogRunner, CatalogTable, CatalogTableKind, ReadCatalogOptions } from './catalog'
export { isReadOnlySql, scanStatements } from './sql-scan'
export type { ScannedStatement, StatementKind } from './sql-scan'
export type { SupportedDialect } from './types'
