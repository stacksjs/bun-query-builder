---
title: Inspecting a Database
description: Read any database's tables, keys and indexes, and find out what a SQL script would do before running it.
---

# Inspecting a Database

Two functions for tools that open databases they know nothing about: a client, an importer, an assistant. Neither uses the configured connection, so one process can work with several databases of different kinds at once.

## `readCatalog`

Reads the schemas, tables, views, columns, keys, indexes and routines over a connection you own. You hand it a function that runs one query.

```ts
import { SQL } from 'bun'
import { readCatalog } from 'bun-query-builder'

const sql = new SQL('postgres://localhost/shop', { max: 1 })
const catalog = await readCatalog((text, params) => sql.unsafe(text, params), 'postgres')

for (const table of catalog.tables)
  console.log(table.schema, table.name, table.kind, table.primaryKey)
```

Import from `bun-query-builder/inspect` where only these functions are needed. It loads no configuration and no driver, and it works in a browser.

With `bun:sqlite`:

```ts
const catalog = await readCatalog((text, params) => database.query(text).all(...params), 'sqlite')
```

By default it reads every schema on PostgreSQL and SQLite, and the selected database on MySQL, where a server can hold hundreds. Pass `{ schemas: ['app'] }` to choose. `catalog.schemas` always lists them all.

- `rows` is the server's estimate, or `null` when it has none. It is never an exact count.
- `primaryKey` is in key order, which need not be the order of the columns.
- A unique index with `partial: true` covers only some rows, or on MySQL only the start of a value, so it cannot identify a row.
- `rowid` is the name that reaches a SQLite row's number, for a table without a key. It is `null` where a column took the name or the table has none.
- A SQLite view over a missing table is listed without columns instead of failing the whole read.

## `scanStatements`

Splits a script and says what each statement does, following the dialect's own quoting and comment rules.

```ts
import { scanStatements } from 'bun-query-builder'

scanStatements('SELECT 1; DELETE FROM users', 'postgres')
// [
//   { sql: 'SELECT 1', start: 0, end: 8, keyword: 'SELECT', kind: 'read', everyRow: false, limitable: true },
//   { sql: 'DELETE FROM users', start: 10, end: 27, keyword: 'DELETE', kind: 'write', everyRow: true, limitable: false },
// ]
```

| `kind` | Means |
| --- | --- |
| `read` | Returns rows and changes nothing, as far as the text can tell |
| `write` | Changes or locks rows, including `SELECT ... FOR UPDATE` and a `WITH` that deletes |
| `schema` | Changes the structure, users, permissions or server settings |
| `transaction` | `BEGIN`, `COMMIT` and the like |
| `session` | Changes this connection only |
| `unknown` | Not recognised, or not readable with certainty. Treat it as a write |

`everyRow` marks an `UPDATE`, `DELETE` or `TRUNCATE` that nothing narrows down. `limitable` marks a query you can append `LIMIT n` to, on a new line.

`isReadOnlySql(sql, dialect)` answers for a whole script.

::: warning
This reads text, so it cannot see that a function called by a `SELECT` writes. To enforce read-only access, open a read-only session as well: `SET default_transaction_read_only = on` on PostgreSQL, `SET SESSION TRANSACTION READ ONLY` on MySQL, or `readonly: true` for a SQLite file.
:::
