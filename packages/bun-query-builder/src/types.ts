/**
 * # `SupportedDialect`
 *
 * The SQL dialect used to tailor generated SQL and certain features.
 * - 'postgres': Uses `RANDOM()`, supports JSON operators (e.g. `@>`), `FOR SHARE`, `FOR UPDATE`, CTEs
 * - 'mysql': Uses `RAND()`, shared locks via `LOCK IN SHARE MODE`
 * - 'singlestore': MySQL wire-compatible distributed SQL. Shares MySQL's
 *   placeholder/quoting/upsert/`LAST_INSERT_ID` behavior (see `isMysqlLike`),
 *   but its DDL adds distributed-table concepts (`SHARD KEY`, `SORT KEY`,
 *   `ROWSTORE`/columnstore) and drops foreign keys — handled by the dedicated
 *   `SingleStoreDriver`.
 * - 'vitess': MySQL behind vtgate. Shares MySQL's wire protocol and DML (see
 *   `isMysqlLike`). Unsharded keyspaces retain normal MySQL DDL, while a
 *   sharded keyspace rejects foreign keys and AUTO_INCREMENT; select that
 *   stricter profile with `vitess.sharded`.
 * - 'sqlite': Lightweight engine; some features are limited or emulated
 * - 'browser': Browser-compatible mode that uses fetch() API calls instead of direct database connections
 */
export type SupportedDialect = 'postgres' | 'mysql' | 'singlestore' | 'vitess' | 'sqlite' | 'browser'

/**
 * # `TransactionBackoffConfig`
 *
 * Controls exponential backoff between transaction retry attempts.
 *
 * - `baseMs`: Initial delay in milliseconds used for the first retry.
 * - `factor`: Multiplicative growth factor applied per attempt (e.g., 2 = doubles).
 * - `maxMs`: Maximum delay cap in milliseconds; backoff never exceeds this value.
 * - `jitter`: When true, adds a small randomization to the delay to reduce thundering herds.
 *
 * The delay for attempt n (1-indexed) is roughly: min(maxMs, baseMs * factor^(n-1)),
 * optionally adjusted by jitter.
 */
export interface TransactionBackoffConfig {
  /** Initial delay in milliseconds for the first retry attempt. */
  baseMs: number
  /** Multiplicative growth factor per retry attempt (e.g., 2 doubles each time). */
  factor: number
  /** Maximum backoff delay cap in milliseconds. */
  maxMs: number
  /** When true, applies jitter to spread out concurrent retries. */
  jitter: boolean
}

/**
 * # `TransactionDefaultsConfig`
 *
 * Default settings applied to transactional operations.
 *
 * - `retries`: Number of times a transaction may be retried on retriable errors
 *   (e.g., deadlocks, serialization failures).
 * - `isolation`: Transaction isolation level.
 *   - 'read committed': Prevents dirty reads; non-repeatable reads possible.
 *   - 'repeatable read': Ensures stable snapshot for a transaction; phantom reads may vary by DB.
 *   - 'serializable': Highest isolation; transactions appear to run one-by-one.
 * - `sqlStates`: Additional vendor error codes considered retriable.
 * - `backoff`: Backoff configuration applied between retries.
 */
export interface TransactionDefaultsConfig {
  /** Number of retry attempts for retriable transaction errors. */
  retries: number
  /**
   * Transaction isolation level.
   * - 'read committed': Prevents dirty reads; non-repeatable reads possible
   * - 'repeatable read': Stable snapshot; phantom reads vary by DB
   * - 'serializable': Highest isolation; appears fully serialized
   */
  isolation?: 'read committed' | 'repeatable read' | 'serializable'
  /** Vendor-specific SQLSTATE codes considered retriable. */
  sqlStates: string[]
  /** Backoff configuration applied between retries. */
  backoff: TransactionBackoffConfig
}

/**
 * # `TimestampConfig`
 *
 * Column naming conventions for timestamp fields used by helpers.
 *
 * - `createdAt`: Column name for row creation time (e.g., 'created_at').
 * - `updatedAt`: Column name for last update time (e.g., 'updated_at').
 * - `defaultOrderColumn`: Column used by helpers like `latest()`/`oldest()`.
 */
export interface TimestampConfig {
  /** Column name for row creation time (e.g., 'created_at'). */
  createdAt: string
  /** Column name for last update time (e.g., 'updated_at'). */
  updatedAt: string
  /** Column used by helpers like `latest()`/`oldest()` when unspecified. */
  defaultOrderColumn: string
}

/**
 * # `PaginationConfig`
 *
 * Defaults for result pagination helpers.
 *
 * - `defaultPerPage`: Default LIMIT used by paginate helpers when not specified.
 * - `cursorColumn`: Default column used for cursor-based pagination (e.g., 'id').
 */
export interface PaginationConfig {
  /** Default LIMIT value used by paginate helpers. */
  defaultPerPage: number
  /** Default column used for cursor-based pagination (e.g., 'id'). */
  cursorColumn: string
}

/**
 * # `AliasingConfig`
 *
 * Controls how selected columns from joined relations are aliased.
 *
 * - `relationColumnAliasFormat`:
 *   - 'table_column': Aliases as `${table}_${column}` (e.g., `posts_title`).
 *   - 'table.dot.column': Aliases with dot notation (e.g., `posts.title`).
 *   - 'camelCase': Aliases as camelCase from `${table}_${column}` (e.g., `postsTitle`).
 */
export interface AliasingConfig {
  /**
   * How to alias selected relation columns.
   * - 'table_column': `${table}_${column}` (e.g., `posts_title`)
   * - 'table.dot.column': Dot notation (e.g., `posts.title`)
   * - 'camelCase': Camel-cased from `${table}_${column}` (e.g., `postsTitle`)
   */
  relationColumnAliasFormat: 'table_column' | 'table.dot.column' | 'camelCase'
}

/**
 * # `RelationsConfig`
 *
 * Conventions for inferring foreign key names and singularization.
 *
 * - `foreignKeyFormat`:
 *   - 'singularParent_id': Uses `${singular(parent)}_id` (e.g., `user_id`).
 *   - 'parentId': Uses camelCase `parentId` (e.g., `userId`).
 * - `singularizeStrategy`:
 *   - 'stripTrailingS': Naively remove trailing 's' when singularizing (default behavior when enabled elsewhere).
 *   - 'none': Do not singularize relation/table names.
 */
export interface RelationsConfig {
  /**
   * Convention for naming foreign key columns.
   * - 'singularParent_id': `${singular(parent)}_id` (e.g., `user_id`)
   * - 'parentId': CamelCase `parentId` (e.g., `userId`)
   */
  foreignKeyFormat: 'singularParent_id' | 'parentId'
  /**
   * Strategy used to singularize parent names when deriving pivot table names
   * and foreign-key columns.
   * - 'stripTrailingS' (default): Naively remove a trailing 's'. Wrong for
   *   every table pluralized with anything other than a bare 's' —
   *   `categories` -> `categorie`, `addresses` -> `addresse`,
   *   `status` -> `statu`.
   * - 'inflect': Exact inverse of the built-in pluralization rules, so
   *   `categories` -> `category`, `boxes` -> `box`, and words that were never
   *   plural (`status`) are left alone.
   * - 'none': Do not singularize
   *
   * Left at 'stripTrailingS' by default because changing it renames pivot
   * tables and FK columns under live schemas.
   */
  singularizeStrategy?: 'stripTrailingS' | 'none' | 'inflect'
  /**
   * Maximum depth for nested relationship loading (e.g., 'posts.comments.author')
   * Default: 10
   */
  maxDepth?: number
  /**
   * Maximum number of relationships that can be eager loaded in a single query
   * Default: 50
   */
  maxEagerLoad?: number
  /**
   * Enable cycle detection to prevent infinite loops in self-referential relationships
   * Default: true
   */
  detectCycles?: boolean
}

/**
 * # `SqliteConfig`
 *
 * SQLite-specific connection behavior.
 *
 * - `pragmas`: bootstrap pragmas applied to every sqlite connection the
 *   library itself opens (the query-builder connection and the model-layer
 *   executor). Pragmas like `foreign_keys` and `busy_timeout` are
 *   per-connection in SQLite — they cannot be persisted in the database
 *   file — so they must be re-applied on every new connection. When unset,
 *   `DEFAULT_SQLITE_PRAGMAS` is used (WAL journal, `foreign_keys = ON`,
 *   `busy_timeout = 5000`). Setting this REPLACES the default list.
 *   Caller-supplied `Database` instances (`configureOrm({ database: db })`)
 *   are never touched — bring-your-own connection means bring-your-own
 *   pragmas.
 */
export interface SqliteConfig {
  /** Bootstrap pragmas for library-opened sqlite connections. Replaces the defaults when set. */
  pragmas?: string[]
}

/**
 * # `SqlConfig`
 *
 * Dialect-specific SQL toggles.
 *
 * - `randomFunction`:
 *   - 'RANDOM()': PostgreSQL/SQLite style function for random ordering.
 *   - 'RAND()': MySQL style function for random ordering.
 * - `sharedLockSyntax`:
 *   - 'FOR SHARE': PostgreSQL style shared lock.
 *   - 'LOCK IN SHARE MODE': MySQL style shared lock.
 * - `jsonContainsMode`:
 *   - 'operator': Use native operators when available (e.g., Postgres `@>`).
 *   - 'function': Use a function-based approach (e.g., `json_contains`) when operators are not available.
 */
export interface SqlConfig {
  /**
   * Dialect function used for random ordering.
   * - 'RANDOM()': PostgreSQL/SQLite style
   * - 'RAND()': MySQL style
   */
  randomFunction?: 'RANDOM()' | 'RAND()'
  /**
   * Syntax used for shared row locks.
   * - 'FOR SHARE': PostgreSQL style shared lock
   * - 'LOCK IN SHARE MODE': MySQL style shared lock
   */
  sharedLockSyntax?: 'FOR SHARE' | 'LOCK IN SHARE MODE'
  /**
   * Mechanism used to express JSON contains semantics.
   * - 'operator': Use native operators when available (e.g., Postgres `@>`)
   * - 'function': Use function-based approach when operators are unavailable
   */
  jsonContainsMode?: 'operator' | 'function'
}

/**
 * # `QueryHooks`
 *
 * Optional lifecycle hooks around query execution. These are invoked for any
 * statement executed through the builder (select/insert/update/delete/raw).
 */
/** A bound statement parameter: whatever a driver will accept as a value. */
export type QueryParam = string | number | bigint | boolean | Date | Uint8Array | null

/** The kind of statement a hook is reporting on. */
export type QueryKind = 'select' | 'insert' | 'update' | 'delete' | 'raw'

/** The row shape a hook sees. Columns are unknown until the caller narrows. */
export type QueryRecord = Record<string, unknown>

/** A `where` description as the mutation hooks receive it. */
export type QueryWhere = Record<string, unknown>

/** Common fields on every query lifecycle event. */
export interface QueryEvent {
  sql: string
  params?: QueryParam[]
  kind?: QueryKind
}

/** Event delivered when the ORM hydrates an existing database row into a model instance. */
export interface ModelHydrateEvent {
  model: string
  table?: string
}

export interface QueryHooks {
  /** Called right before a query executes. */
  onQueryStart?: (event: QueryEvent) => void
  /** Called after a query succeeds. */
  onQueryEnd?: (event: QueryEvent & { durationMs: number, rowCount?: number }) => void
  /** Called after a query fails. */
  onQueryError?: (event: QueryEvent & { error: unknown, durationMs: number }) => void
  /** Called when the ORM hydrates an existing database row into a model instance. */
  onModelHydrate?: (event: ModelHydrateEvent) => void
  /** Optional tracer integration. Return an object with end() to finish a span. */
  startSpan?: (event: QueryEvent) => { end: (error?: unknown) => void }
  /**
   * When set, a query whose duration meets/exceeds this many milliseconds is
   * reported as slow (via `onSlowQuery`, or a `console.warn` if no handler is
   * set). Reuses the timing already measured for `onQueryEnd`.
   */
  slowQueryThresholdMs?: number
  /** Called when a query's duration meets/exceeds `slowQueryThresholdMs`. */
  onSlowQuery?: (event: QueryEvent & { durationMs: number }) => void
  /** Called before creating a record. Can modify data or throw to prevent creation. */
  beforeCreate?: (event: { table: string, data: QueryRecord }) => void | Promise<void>
  /** Called after creating a record. */
  afterCreate?: (event: { table: string, data: QueryRecord, result: unknown }) => void | Promise<void>
  /** Called before updating a record. Can modify data or throw to prevent update. */
  beforeUpdate?: (event: { table: string, data: QueryRecord, where?: QueryWhere }) => void | Promise<void>
  /** Called after updating a record. */
  afterUpdate?: (event: { table: string, data: QueryRecord, where?: QueryWhere, result: unknown }) => void | Promise<void>
  /** Called before deleting a record. Can throw to prevent deletion. */
  beforeDelete?: (event: { table: string, where?: QueryWhere }) => void | Promise<void>
  /** Called after deleting a record. */
  afterDelete?: (event: { table: string, where?: QueryWhere, result: unknown }) => void | Promise<void>
}

/**
 * # `FeatureToggles`
 *
 * Optional features that may be enabled per instance.
 *
 * - `distinctOn`: Enables PostgreSQL-like `DISTINCT ON (...)` behavior in builders.
 */
export interface FeatureToggles {
  /** Enables PostgreSQL-like `DISTINCT ON (...)` builder support. */
  distinctOn: boolean
}

/**
 * Connection-pool tuning for the underlying Bun SQL driver (Postgres/MySQL).
 *
 * All fields are optional and only apply to the network drivers — SQLite uses
 * a single `bun:sqlite` handle and ignores pool settings. Timeouts are given in
 * milliseconds here for ergonomics and converted to the driver's second
 * resolution at connect time (sub-second values are rounded).
 *
 * See stacksjs/bun-query-builder#1014.
 */
export interface PoolConfig {
  /** Max connections in the pool. Default: driver-specific (Bun: 10). Maps to Bun SQL `max`. */
  max?: number
  /** Idle time before an open connection is released. Maps to Bun SQL `idleTimeout`. */
  idleTimeoutMs?: number
  /** Max time to wait when establishing/acquiring a connection. Maps to Bun SQL `connectionTimeout`. */
  acquireTimeoutMs?: number
  /** Max lifetime of a connection before it is recycled. Maps to Bun SQL `maxLifetime`. */
  maxLifetimeMs?: number
  /**
   * Minimum idle connections to keep open. Accepted for forward-compatibility;
   * Bun's SQL pool manages idle connections internally and does not currently
   * expose this knob, so it is not yet enforced.
   */
  min?: number
  /**
   * Enable automatic reconnect on a broken connection. Accepted for
   * forward-compatibility; Bun's SQL driver reconnects automatically, so this
   * is effectively always on. Default: true.
   */
  autoReconnect?: boolean
  /**
   * Whether the driver keeps each query as a named prepared statement on the
   * connection. Maps to Bun SQL `prepare`. Default: true (the driver's).
   *
   * A kept statement fixes its result's columns, so after a migration changes
   * a table (a column added under `SELECT *`) PostgreSQL refuses it with
   * "cached plan must not change result type", and that query fails on that
   * connection until the process restarts — the window between a deploy's
   * migration and the new release starting, or another process migrating a
   * shared database. `false` sends unnamed statements, planned per query, so
   * a schema change is simply seen.
   */
  preparedStatements?: boolean
}

export interface DatabaseConfig {
  database: string
  username?: string
  password?: string
  host?: string
  url?: string
  port?: number
  /**
   * Require TLS to the database (appends `?ssl=true` to the connection string).
   * Needed by managed clusters like SingleStore Helios and most hosted
   * MySQL/Postgres. Also enabled by the `DB_SSL=true` environment variable.
   */
  ssl?: boolean
  /** Connection-pool tuning passed through to the Bun SQL driver. See {@link PoolConfig}. */
  pool?: PoolConfig
  /**
   * Postgres settings every connection opens with, by name:
   * `{ lock_timeout: 5000 }`. They are sent in the startup message, so they
   * hold on every pooled connection and on the model layer's own; a `SET`
   * reaches only the connection it ran on. `TimeZone` is always UTC. Set it to
   * `undefined` to send none. The other databases ignore it.
   */
  sessionParameters?: Record<string, string | number | undefined>
  /**
   * Bearer token for a libSQL server (a Turso database token).
   *
   * Only read when the dialect is `sqlite` and `url` is a libSQL URL
   * (`libsql://`, `https://`, `http://`, `ws(s)://`). libSQL speaks SQLite's
   * SQL, so it keeps the `sqlite` dialect and only the transport changes.
   */
  authToken?: string
}

/** Vitess topology controls that affect generated DDL. */
export interface VitessConfig {
  /**
   * Whether the target keyspace is sharded. Unsharded keyspaces support
   * ordinary MySQL AUTO_INCREMENT columns and shard-local foreign keys.
   * Defaults to true for backwards compatibility with the original Vitess
   * dialect behavior.
   */
  sharded: boolean
}

/**
 * # `BrowserConfig`
 *
 * Configuration for browser mode that uses fetch() API instead of direct database connections.
 * This enables the query builder to work in browser environments by translating queries to REST API calls.
 */
export interface BrowserConfig {
  /** Base URL for API requests (e.g., 'http://localhost:3000/api') */
  baseUrl: string
  /** Function to get the current auth token for Authorization header */
  getToken?: () => string | null | Promise<string | null>
  /** Callback when a 401 Unauthorized response is received */
  onUnauthorized?: () => void
  /** Custom headers to include with every request */
  headers?: Record<string, string>
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number
  /** Transform response data before returning (e.g., unwrap { data: [...] }) */
  transformResponse?: <T>(response: unknown) => T
  /** Transform request data before sending */
  transformRequest?: <T>(data: T) => any
}

/**
 * # `QueryBuilderConfig`
 *
 * Global configuration for the query builder.
 *
 * - `verbose`: Enables extra logging/diagnostics from the builder.
 * - `dialect`: Target SQL dialect. See `SupportedDialect` for details.
 * - `timestamps`: Timestamp column naming conventions.
 * - `pagination`: Defaults for pagination helpers.
 * - `aliasing`: How relation columns are aliased in SELECT lists.
 * - `relations`: Foreign key naming and singularization conventions.
 * - `transactionDefaults`: Default retry/backoff/isolation behavior for transactions.
 * - `sql`: Dialect-specific SQL toggles.
 * - `features`: Optional feature flags.
 * - `debug.captureText`: When true, the builder exposes a `toText()` method to capture SQL text in memory for debugging.
 */
export interface ModelsConfig {
  /**
   * `'sync'` (the default): a model call returns its value where it is
   * written. `const user = User.where(...).first()` is the row, and
   * `await` on it still works. SQLite runs the query in place; MySQL and
   * Postgres run it on a worker thread while the caller waits. Nothing else
   * runs on the calling thread during a query, as with `bun:sqlite`.
   *
   * `'async'`: MySQL and Postgres model calls return promises and other work
   * proceeds while a query is in flight. Every model call then has to be
   * awaited. SQLite is synchronous either way.
   *
   * The query builder (`db.selectFrom(...)`, `db.transaction(...)`) follows
   * the same setting: it runs on the same worker-held pool as the models.
   *
   * @default 'sync'
   */
  execution?: 'sync' | 'async'
  /**
   * How long a MySQL or Postgres query, from a model or the query builder, may take, in milliseconds,
   * before the call stops waiting and throws. The calling thread does nothing
   * else while it waits, so a query that can never finish (one that needs a
   * lock held by an open transaction on the same thread) would otherwise stop
   * the process. `0` waits for as long as the query takes. SQLite has its own
   * `busy_timeout` and is not affected.
   *
   * @default 30000
   */
  timeoutMs?: number
  /**
   * How a MySQL or Postgres query is waited for. `'auto'` waits on the calling
   * thread where the runtime's driver can (a Bun that has `query.wait()`, see
   * stacksjs/bun) and otherwise keeps the connection on a worker thread, which
   * every Bun allows. `'worker'` always uses the worker. The two behave the
   * same; the first has no second thread and no copy of the rows between two.
   *
   * @default 'auto'
   */
  transport?: 'auto' | 'worker'
}

export interface QueryBuilderConfig {
  /** Enables extra logging/diagnostics from the builder. */
  verbose: boolean

  /**
   * Where the model snapshot lives, relative to the workspace root.
   *
   * The snapshot records the last migration plan so the next `migrate` can
   * diff against it. It defaults to `.qb` at the workspace root, which is
   * fine for a standalone project but litters the root of an application that
   * already has a home for generated framework state. Point this at that home
   * instead - for example `storage/framework/database`.
   *
   * Changing it does not migrate an existing snapshot: the next run finds no
   * snapshot at the new path and falls back to diffing the live database,
   * which is the same self-healing path used for a fresh checkout.
   *
   * @default '.qb'
   */
  snapshotDir: string
  /**
   * Directory containing the SQL migration corpus, relative to the workspace
   * root unless absolute. Defaults to `database/migrations`.
   */
  migrationDir: string
  /** Target SQL dialect. */
  dialect: SupportedDialect

  database: DatabaseConfig

  /** How the model layer runs its queries. */
  models?: ModelsConfig

  /** Browser-mode configuration for fetch()-based API calls */
  browser?: BrowserConfig

  /** Timestamp column naming conventions. */
  timestamps: TimestampConfig
  /** Defaults for pagination helpers. */
  pagination: PaginationConfig
  /** How relation columns are aliased in SELECT lists. */
  aliasing: AliasingConfig
  /** Foreign key naming and singularization conventions. */
  relations: RelationsConfig
  /** Default retry/backoff/isolation behavior for transactions. */
  transactionDefaults: TransactionDefaultsConfig
  /** Dialect-specific SQL toggles. */
  sql: SqlConfig
  /** SQLite-specific connection behavior (bootstrap pragmas). */
  sqlite?: SqliteConfig
  /** Vitess keyspace topology. */
  vitess?: VitessConfig
  /** Optional feature flags. */
  features: FeatureToggles
  /** Debug options. */
  debug?: {
    /** When true, capture query text for debugging via `toText()`. */
    captureText: boolean
  }
  /** Lifecycle query hooks for logging/tracing. */
  hooks?: QueryHooks
  /** Soft delete behavior. */
  softDeletes?: {
    /** When true, apply a default `WHERE deleted_at IS NULL` filter. */
    enabled: boolean
    /** Column name used for soft delete flag/timestamp. */
    column: string
    /** When true, default filter is applied unless `.withTrashed()` is called. */
    defaultFilter: boolean
  }
}

/**
 * # `DeepPartial`
 *
 * Every property of `T`, recursively optional — the shape of configuration
 * INPUT, as opposed to the resolved shape the library reads back out.
 *
 * `QueryBuilderConfig` describes the config AFTER `defaultConfig` has been
 * merged in, so its fields are non-optional on purpose: `getPlaceholder()`,
 * the dialect dispatch, `resolveDialect()` and the model layer all read
 * `config.x.y` without guarding, and that is only sound because every key is
 * guaranteed present. That guarantee is worth keeping.
 *
 * The problem was that consumers were handed the same interface to annotate
 * their own `query-builder.config.ts` with, because it was the only one this
 * package exported. In that role every non-optional field is a bug: adding
 * `migrationDir: string` to the resolved config — and `snapshotDir` before it —
 * broke `tsc --noEmit` in every downstream app until each of them restated
 * `'database/migrations'`, a value this package already defaults in three
 * places (`config.ts`, `workspace.ts:38`, `workspace.ts:39`). Nothing in a
 * config file should ever be required. So consumers get `QueryBuilderOptions`
 * and internal code keeps `QueryBuilderConfig`.
 *
 * The guard clauses are not decoration. A plain
 * `{ [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }` gets
 * each of these wrong, and the order matters:
 *
 *  1. FUNCTIONS FIRST. A function type extends `object`, so a naive recursion
 *     descends into it — but a mapped type copies properties, and a call
 *     signature is not a property. `keyof (() => void)` is `never`, so the
 *     hook collapses to an empty object type: no longer callable, and loose
 *     enough to accept `42`. It also erases type parameters, which would turn
 *     `BrowserConfig.transformResponse` (`<T>(response: unknown) => T`) into a
 *     shape with no signature at all. A hook or a token getter is a leaf.
 *
 *  2. ARRAYS SECOND, because the merge replaces them rather than merging them.
 *     A homomorphic map over `string[]` rewrites `TransactionDefaultsConfig`'s
 *     `sqlStates` as `(string | undefined)[]`, which no longer assigns back to
 *     `string[]`. Same for `SqliteConfig.pragmas`, whose own doc comment
 *     already promises that setting it REPLACES the default list. A
 *     half-supplied array is not a thing, so arrays are leaves — and they come
 *     back out `readonly`, so that a config file written the idiomatic
 *     `export default { … } as const` way still assigns. Nothing in `src/`
 *     mutates a config array, so asking callers for a mutable one bought
 *     nothing and rejected `as const`.
 *
 *  3. INDEX SIGNATURES THIRD, because there is nothing to make optional.
 *     `BrowserConfig.headers` is a `Record<string, string>` bag whose keys are
 *     all optional already, so recursing buys nothing and costs something: it
 *     rewrites the bag as `{ [x: string]: string | undefined }`, which then no
 *     longer assigns back OUT to a `Record<string, string>`, and which reads
 *     worse on hover. (At runtime a bag is indistinguishable from a config
 *     section, so `setConfig` does merge bags key by key — two calls each
 *     naming one header leave you with both.)
 *
 * String-literal unions (`SupportedDialect`, `relationColumnAliasFormat`, …)
 * and primitives need no clause — they are not objects, so the final check
 * passes them through and a typo in `dialect` is still an error.
 *
 * There is no `Date`, `RegExp`, `Map` or `Set` anywhere in
 * `QueryBuilderConfig`. If one is ever added, give it a clause here too: a
 * mapped type shreds its methods exactly like a function's.
 */
// `args` names a parameter in a function TYPE, not a binding, so there is
// nothing that could reference it. The trailing `eslint-disable-line` form this
// used to carry stopped being honoured in pickier 0.1.56; only the
// next-line form is.
// eslint-disable-next-line pickier/no-unused-vars
export type DeepPartial<T> = T extends (...args: any[]) => any
  ? T
  : T extends readonly (infer E)[]
    ? readonly E[]
    : string extends keyof T
      ? T
      : number extends keyof T
        ? T
        : T extends object
          ? { [K in keyof T]?: DeepPartial<T[K]> }
          : T

/**
 * # `QueryBuilderOptions`
 *
 * The shape a consumer writes: a `query-builder.config.ts`, an argument to
 * `setConfig()` or `db.configure()`, an embedding framework's own config
 * slice. Everything is optional at every depth — `defaultConfig` supplies the
 * rest, and `setConfig()` deep-merges what you do supply, so naming one leaf
 * of a section keeps the section's other defaults.
 *
 * Type your configuration against THIS, not `QueryBuilderConfig`. That one is
 * the resolved result the library reads; every field added to it would
 * otherwise become a compile error in your app.
 */
export type QueryBuilderOptions = DeepPartial<QueryBuilderConfig>

/**
 * # `QueryBuilderUserConfig`
 *
 * Deep-partial user-facing config type for `config/query-builder.ts` and
 * `query-builder.config.ts` files (e.g. `export default { ... } satisfies QueryBuilderUserConfig`).
 *
 * Equivalent to `QueryBuilderOptions` (`DeepPartial<QueryBuilderConfig>`), so
 * nested sections such as `database`, `sqlite.pragmas`, `timestamps`, and
 * `transactionDefaults` are all optional at every depth while keeping strict
 * type-checking on every supplied field.
 */
export type QueryBuilderUserConfig = QueryBuilderOptions

export interface CliOption {
  verbose: boolean
}

export interface SqlOptions {
  limit?: number
}

export interface WaitReadyOptions {
  attempts?: number
  delay?: number
}

export interface FileOptions {
  params?: string
}

export interface IntrospectOptions {
  verbose?: boolean
}

export interface MigrateOptions {
  dialect?: SupportedDialect
  /**
   * Keep generated migration files and model snapshots while dropping tables.
   * Frameworks use this for `migrate:fresh`, which must replay the existing
   * corpus instead of manufacturing a second full-schema migration batch.
   */
  preserveMigrationState?: boolean
  /** Explicit Vitess topology for reproducible DDL generation. */
  vitessSharded?: boolean
  state?: string
  apply?: boolean
  full?: boolean
  /**
   * Emit data-preserving `RENAME COLUMN` for unambiguous detected renames
   * (default true). Set false to force literal DROP + ADD.
   */
  applyRenames?: boolean
  /**
   * Diff against the *live database* schema instead of the `.qb` snapshot —
   * even when a snapshot exists. Self-heals when the snapshot is stale or the
   * DB drifted. Only tables the models declare are compared, and a live
   * column or index no model declares is kept rather than dropped. Throws when
   * the database cannot be introspected. When the snapshot is absent this is
   * used automatically as a (non-throwing) fallback.
   */
  fromDb?: boolean
  /**
   * Preview only: compute statements/operations without writing migration
   * files or advancing the snapshot. Used to gate destructive changes behind
   * confirmation before generating for real.
   */
  dryRun?: boolean
}

export interface GenerateMigrationResult {
  sql: string
  sqlStatements: string[]
  hasChanges: boolean
  /** The diff the SQL was generated from, as `migrations` describes it. */
  plan: import('./migrations').MigrationPlan
  /**
   * Structured description of each change (drop/rename/modify/rebuild/...), so
   * callers can gate destructive ops and report renames without parsing SQL.
   * Optional for backward compatibility with existing consumers.
   */
  operations?: import('./migrations').MigrationOperation[]
  /**
   * The migration files the SQL groups into, in order — written to disk
   * unless this was a dry run. A caller that persists migrations itself can
   * write these instead of regrouping `sqlStatements`; in particular, an enum
   * `ADD VALUE` arrives in a file of its own, ahead of any table change that
   * might use the new value.
   */
  files?: import('./migrations').GeneratedMigrationFile[]
  /**
   * What model inference could not express faithfully, one message per
   * attribute: a float-validated attribute stored as the two-place
   * `decimal(10,2)` default, for instance. Printed on a writing run; present
   * on a dry run too, so a caller that previews can surface them itself.
   */
  warnings?: string[]
}

export interface UnsafeOptions {
  params?: string
}
