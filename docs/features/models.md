# Models answer in place

A model call returns its value where it is written. There is nothing to wait
for, so there is nothing to forget to wait for:

```ts
const user = User
  .where('email', 'like', '%@example.com')
  .orderByDesc('created_at')
  .first()

user.get('email') // the row is already here
```

The awaited form is the same program. `await` on a value is that value, so code
written before this, and code written by habit, keeps working:

```ts
const user = await User
  .where('email', 'like', '%@example.com')
  .orderByDesc('created_at')
  .first()
```

That holds for reads and writes alike, on SQLite, MySQL and Postgres:

```ts
const total = User.count()
const admins = User.where('role', 'admin').get()
const created = User.create({ email: 'ada@example.com' })
created.update({ name: 'Ada' })
if (User.where('email', email).exists())
  throw new Error('That address is taken')
```

A failure is thrown where the call stands, so a plain `try`/`catch` sees it:

```ts
try {
  User.findOrFail(id)
}
catch (error) {
  // not found
}
```

## How

SQLite has always run a query where it is called: `bun:sqlite` is synchronous.
Bun's MySQL and Postgres drivers answer with promises, so for those the model
layer keeps its connection on a worker thread and the caller waits for each
statement. It is the same driver, opened with the same URL and pool options as
the shared connection.

The cost is the one `bun:sqlite` already has: nothing else runs on the calling
thread while a query is in flight. A server process therefore handles one
query at a time, as PHP and Ruby servers do. If that is the wrong trade for an
application, ask for promises instead:

```ts
setConfig({ models: { execution: 'async' } })
```

MySQL and Postgres model calls then return promises, other work proceeds while
a query is in flight, and every model call has to be awaited. SQLite is
synchronous either way.

### Without the worker

The worker thread is there because stock Bun's MySQL and Postgres drivers only
answer through the event loop. A Bun whose drivers can wait for a statement
where it is issued does not need it:
[stacksjs/bun](https://github.com/stacksjs/bun) is Bun with `query.wait()`,
`query.executeSync()` and `sql.reserveSync()` added, rebuilt for every official
release. On that runtime the connection stays on the calling thread, which
blocks on the socket of the one connection that has the answer. There is no
second thread and no copy of the rows between two, and the rows are the
driver's own.

Nothing has to be configured. The model layer and the query builder look at
the runtime when they open their connection and use what it has. The two paths
follow the same rules, including the one below about a transaction held open
across an `await`. To keep the worker on a runtime that could do without it:

```ts
setConfig({ models: { transport: 'worker' } })
```

With [pantry](https://github.com/pantry-pm/pantry) that runtime is
`stacksjs.com/bun`, in place of `bun.com`. Its version is the official one plus
the number of the build: `^1.4.4` takes the newest build of 1.4.4.

```yaml
# deps.yaml
dependencies:
  stacksjs.com/bun: ^1.4.4
```

Code that calls the driver itself on that runtime needs its types, which
`bun-types` does not have, since it describes official Bun. They ship here and
are opt-in, one line in any file of the project:

```ts
/// <reference types="bun-query-builder/bun-sync" />
import { SQL } from 'bun'

const sql = new SQL(process.env.DATABASE_URL!)
const users = sql<{ id: number }[]>`select id from users`.executeSync() // { id: number }[]
const connection = sql.reserveSync() // ReservedSQL | undefined
```

On official Bun those methods are `undefined` whatever the types say, so code
that runs on both asks first (`typeof query.wait === 'function'`). Models and
the query builder need none of this.

### A query that cannot finish

Waiting on the calling thread is safe unless what the query needs can only be
produced by that thread. One thing can: a transaction whose callback is
`async`. It stays open across an `await`, holding its row locks, and the code
that will commit it is waiting for the thread. So while such a transaction (or
a `reserve()`d connection) is open in the process, each statement is watched:
the database is asked whether the statement's connection is waiting on the
open one, and if it is, that call answers with a promise of its result instead
of waiting. It is the one case where a value cannot exist yet. Everything else
still answers in place, and a program whose transaction callbacks are not
`async` never has one open across an `await`.

A statement issued inside such a transaction is in code that awaits it, so it
answers with a promise whenever it has to wait for a lock, whoever holds it.

SQLite follows the same rule for models, which have a connection of their own
beside the builder's. A model call that needs a lock an open transaction has
answers with a promise and runs when that transaction ends; after
`models.timeoutMs` it is refused with `SQLITE_BUSY`. One that needs no such
lock, as a read on a WAL database, answers in place.

A lock held by another process is a different matter: the query waits for it,
as it would in any synchronous program. So a MySQL or Postgres statement, from
a model or from the query builder, has a limit, 30 seconds by default, after
which the call throws a `StatementTimeoutError`
(`code: 'ERR_QB_MODEL_STATEMENT_TIMEOUT'`):

```ts
setConfig({ models: { timeoutMs: 5000 } }) // 0 waits for as long as it takes
```

Postgres cancels the abandoned statement. MySQL's protocol has no cancel, so
an abandoned MySQL statement may still be applied once it is able to run.
Inside a transaction, write through the transaction (`tx.updateTable(...)`),
not through a model.

## When a call does return a promise

A method returns a promise only when something it touched could not answer in
place:

- **An async hook.** A model whose `beforeCreate`, `afterUpdate` and so on are
  `async` functions has to wait for them, so its writes return promises. Reads
  never run a hook and are always values. Hooks that return nothing leave the
  write in place.
- **A mutator that answers with a promise.** A `set` entry that hashes a
  password off the thread is waited for when an instance is saved or updated,
  so that write returns a promise. A mutator that answers in place leaves it in
  place.
- **An async callback you pass in**, such as `chunk(100, async rows => ...)`.
- **`models.execution: 'async'`**, above.
- **A connection you supplied** with `setSqlInstance()`. It lives on the
  calling thread and answers with promises.
- **A libSQL server.** Its transport is `fetch`.

The types follow the first two cases: a write is typed as its value on a model
without async hooks or mutators, and as a promise of it on a model with one.

## What changed for existing code

`await Model.find(1)` and `try { await ... } catch` are unaffected. Two shapes
are not:

```ts
// A value has no .then() or .catch(). Use await, or try/catch.
User.find(1).then(user => ...)
User.findOrFail(1).catch(() => null)

// A failure is thrown, not rejected.
await expect(User.findOrFail(0)).rejects.toThrow() // before
expect(() => User.findOrFail(0)).toThrow() // now
```

The query builder (`db.selectFrom(...)`) is unchanged: it still returns
promises.
