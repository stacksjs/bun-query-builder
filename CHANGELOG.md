[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.18...v0.6.19)

## ✨ Features

- load the catalog reader and the statement scanner on their own ([31deaba](https://github.com/stacksjs/bun-query-builder/commit/31deaba)) _(by Chris <chris@stacksjs.com>)_

## ✅ Tests

- give the packing fixture the inspect entry ([08103d7](https://github.com/stacksjs/bun-query-builder/commit/08103d7)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.19 ([d8b370a](https://github.com/stacksjs/bun-query-builder/commit/d8b370a)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.17...v0.6.18)

## ✨ Features

- read any database's catalog and say what a script does ([16f7a95](https://github.com/stacksjs/bun-query-builder/commit/16f7a95)) _(by Chris <chris@stacksjs.com>)_

## 🐛 Bug Fixes

- **catalog**: keep any out of the published runner type ([4562755](https://github.com/stacksjs/bun-query-builder/commit/4562755)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.18 ([2217af1](https://github.com/stacksjs/bun-query-builder/commit/2217af1)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.16...v0.6.17)

## 🐛 Bug Fixes

- **sqlite**: finalize EXPLAIN statements instead of caching them ([53a41e6](https://github.com/stacksjs/bun-query-builder/commit/53a41e6)) _(by Chris <chris@stacksjs.com>)_
- **sqlite**: let a model call wait for an open transaction without blocking (#1224) ([b08771b](https://github.com/stacksjs/bun-query-builder/commit/b08771b)) _(by Chris <chris@stacksjs.com>)_ ([#1224](https://github.com/stacksjs/bun-query-builder/issues/1224), [#1224](https://github.com/stacksjs/bun-query-builder/issues/1224), [#3757](https://github.com/stacksjs/bun-query-builder/issues/3757))

## 🔧 Chores

- release v0.6.17 ([6610b9d](https://github.com/stacksjs/bun-query-builder/commit/6610b9d)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.15...v0.6.16)

## ✨ Features

- **postgres**: open connections with configured session parameters ([9f3e773](https://github.com/stacksjs/bun-query-builder/commit/9f3e773)) _(by Chris <chris@stacksjs.com>)_

## 🐛 Bug Fixes

- **orm**: name acronym columns the way migrations do ([367a946](https://github.com/stacksjs/bun-query-builder/commit/367a946)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.16 ([4c21085](https://github.com/stacksjs/bun-query-builder/commit/4c21085)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.14...v0.6.15)

## 🐛 Bug Fixes

- **migrations**: keep the body of a trigger in one statement ([cf0680d](https://github.com/stacksjs/bun-query-builder/commit/cf0680d)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.15 ([91d1e5c](https://github.com/stacksjs/bun-query-builder/commit/91d1e5c)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.13...v0.6.14)

## ✨ Features

- **migrations**: model SQLite Julian day indexes and reconcile them from live schemas ([310546b](https://github.com/stacksjs/bun-query-builder/commit/310546b)) _(by Chris Breuer <chris@stacksjs.com>)_ ([#1222](https://github.com/stacksjs/bun-query-builder/issues/1222))

## 🐛 Bug Fixes

- **postgres**: drop the name Postgres gave an inline foreign key when replacing it ([5f448d9](https://github.com/stacksjs/bun-query-builder/commit/5f448d9)) _(by Chris <chris@stacksjs.com>)_
- **sqlite**: recognize inline unique constraints during model reconciliation ([e79a801](https://github.com/stacksjs/bun-query-builder/commit/e79a801)) _(by Chris Breuer <chris@stacksjs.com>)_ ([#368](https://github.com/stacksjs/bun-query-builder/issues/368))

## 🔧 Chores

- release v0.6.14 ([75fcdd2](https://github.com/stacksjs/bun-query-builder/commit/75fcdd2)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.12...v0.6.13)

## 🐛 Bug Fixes

- **types**: narrow query-builder, schema, and ORM static inference ([df31dc6](https://github.com/stacksjs/bun-query-builder/commit/df31dc6)) _(by Chris Breuer <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.13 ([67a257b](https://github.com/stacksjs/bun-query-builder/commit/67a257b)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.11...v0.6.12)

## 🐛 Bug Fixes

- **migrations**: reject orphaned rows during SQLite rebuilds ([e1df033](https://github.com/stacksjs/bun-query-builder/commit/e1df033)) _(by Chris Breuer <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.12 ([910d4a8](https://github.com/stacksjs/bun-query-builder/commit/910d4a8)) _(by Chris Breuer <chris@stacksjs.com>)_

## Contributors

- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.10...v0.6.11)

## 🐛 Bug Fixes

- **client**: answer SELECT aliases in the case they were written on Postgres ([18beadb](https://github.com/stacksjs/bun-query-builder/commit/18beadb)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.11 ([cb55777](https://github.com/stacksjs/bun-query-builder/commit/cb55777)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.9...v0.6.10)

## 🐛 Bug Fixes

- **orm**: read bigint keys back as numbers on Postgres ([72ddf6d](https://github.com/stacksjs/bun-query-builder/commit/72ddf6d)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.8...v0.6.9)

## ⚡ Performance Improvements

- **build**: externalize dependencies and mark package sideEffects false ([6b0a18c](https://github.com/stacksjs/bun-query-builder/commit/6b0a18c)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.9 ([4795410](https://github.com/stacksjs/bun-query-builder/commit/4795410)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.7...v0.6.8)

## ✨ Features

- **types**: export QueryBuilderUserConfig for config files ([7403aa1](https://github.com/stacksjs/bun-query-builder/commit/7403aa1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.6.8 ([c74f73b](https://github.com/stacksjs/bun-query-builder/commit/c74f73b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.6...v0.6.7)

## 🐛 Bug Fixes

- **orm**: redact a multi-word hidden attribute under its column name ([37a9f03](https://github.com/stacksjs/bun-query-builder/commit/37a9f03)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.7 ([ab7a4b2](https://github.com/stacksjs/bun-query-builder/commit/ab7a4b2)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.5...v0.6.6)

## 🐛 Bug Fixes

- **postgres**: open every connection in UTC ([b853003](https://github.com/stacksjs/bun-query-builder/commit/b853003)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🔧 Chores

- release v0.6.6 ([16f1304](https://github.com/stacksjs/bun-query-builder/commit/16f1304)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.4...v0.6.5)

## ✨ Features

- **orm**: invoke query hooks across model executors and add onModelHydrate ([5ed3e45](https://github.com/stacksjs/bun-query-builder/commit/5ed3e45)) _(by Chris Breuer <chris@stacksjs.com>)_ ([#3532](https://github.com/stacksjs/bun-query-builder/issues/3532))

## 🐛 Bug Fixes

- **migrations**: preserve SQLite autoincrement sequences across rebuilds ([df9ad63](https://github.com/stacksjs/bun-query-builder/commit/df9ad63)) _(by Chris Breuer <chrisbreuer93@gmail.com>)_
- **migrations**: warn when a float attribute gets the decimal(10,2) default (#1213) ([68e54dc](https://github.com/stacksjs/bun-query-builder/commit/68e54dc)) _(by Chris <chris@stacksjs.com>)_ ([#1213](https://github.com/stacksjs/bun-query-builder/issues/1213), [#1213](https://github.com/stacksjs/bun-query-builder/issues/1213))

## 💚 Continuous Integration

- name the Pantry publish token PANTRY_TOKEN ([7b0067c](https://github.com/stacksjs/bun-query-builder/commit/7b0067c)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.6.5 ([049c22f](https://github.com/stacksjs/bun-query-builder/commit/049c22f)) _(by Chris Breuer <chris@stacksjs.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.3...v0.6.4)

## 🐛 Bug Fixes

- **client**: insertOrIgnore and upsert return the rows they wrote ([16f0c5a](https://github.com/stacksjs/bun-query-builder/commit/16f0c5a)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.6.4 ([4dead0a](https://github.com/stacksjs/bun-query-builder/commit/4dead0a)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.2...v0.6.3)

## 🔧 Chores

- release v0.6.3 ([8a04a0e](https://github.com/stacksjs/bun-query-builder/commit/8a04a0e)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **orm**: state the Bun floor, and drop a flag `held` makes moot ([a79fbc4](https://github.com/stacksjs/bun-query-builder/commit/a79fbc4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.1...v0.6.2)

## 🐛 Bug Fixes

- **client**: run a transaction callback in its caller's async context ([4fef0ad](https://github.com/stacksjs/bun-query-builder/commit/4fef0ad)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1212](https://github.com/stacksjs/bun-query-builder/issues/1212), [#3269](https://github.com/stacksjs/bun-query-builder/issues/3269))
- **orm**: a model write inside db.transaction() is part of the transaction ([046f837](https://github.com/stacksjs/bun-query-builder/commit/046f837)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1212](https://github.com/stacksjs/bun-query-builder/issues/1212), [#3269](https://github.com/stacksjs/bun-query-builder/issues/3269))

## 🔧 Chores

- release v0.6.2 ([e2b0ea5](https://github.com/stacksjs/bun-query-builder/commit/e2b0ea5)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.6.0...v0.6.1)

## ✨ Features

- **types**: bun-query-builder/bun-sync declares the calls stacksjs/bun adds ([464e836](https://github.com/stacksjs/bun-query-builder/commit/464e836)) _(by Chris <chrisbreuer93@gmail.com>)_

## ✅ Tests

- **types**: the build fixture has the bun-sync declarations the build copies ([e826f52](https://github.com/stacksjs/bun-query-builder/commit/e826f52)) _(by Chris <chrisbreuer93@gmail.com>)_

## 💚 Continuous Integration

- run the suite on a Bun that waits on the calling thread ([8f35ecf](https://github.com/stacksjs/bun-query-builder/commit/8f35ecf)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.6.1 ([a1d44d0](https://github.com/stacksjs/bun-query-builder/commit/a1d44d0)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.5.2...v0.6.0)

## ✨ Features

- wait for a statement on the calling thread where the runtime can ([8cd04bc](https://github.com/stacksjs/bun-query-builder/commit/8cd04bc)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.6.0 ([76761e0](https://github.com/stacksjs/bun-query-builder/commit/76761e0)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.5.1...v0.5.2)

## 🐛 Bug Fixes

- **orm**: inside an async transaction a statement waits for any lock as a promise ([a4eebf3](https://github.com/stacksjs/bun-query-builder/commit/a4eebf3)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.5.2 ([924c8ba](https://github.com/stacksjs/bun-query-builder/commit/924c8ba)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.5.0...v0.5.1)

## 🐛 Bug Fixes

- **orm**: a wait for a statement ends even when the program has stopped its clock ([aa15e1e](https://github.com/stacksjs/bun-query-builder/commit/aa15e1e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.5.1 ([46f8673](https://github.com/stacksjs/bun-query-builder/commit/46f8673)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.4.2...v0.5.0)

## ✨ Features

- the query builder returns its value where it is written ([1fc1ad1](https://github.com/stacksjs/bun-query-builder/commit/1fc1ad1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.5.0 ([00ecd25](https://github.com/stacksjs/bun-query-builder/commit/00ecd25)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.4.1...v0.4.2)

## 🐛 Bug Fixes

- **orm**: a mutator that answers with a promise is waited for ([61cfc83](https://github.com/stacksjs/bun-query-builder/commit/61cfc83)) _(by Chris <chrisbreuer93@gmail.com>)_
- **orm**: load worker capabilities when the network driver opens ([27d7530](https://github.com/stacksjs/bun-query-builder/commit/27d7530)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.4.2 ([15a7abe](https://github.com/stacksjs/bun-query-builder/commit/15a7abe)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.4.0...v0.4.1)

## 🐛 Bug Fixes

- **orm**: a model query that cannot finish throws instead of stopping the process ([06b7014](https://github.com/stacksjs/bun-query-builder/commit/06b7014)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.4.1 ([935a7dd](https://github.com/stacksjs/bun-query-builder/commit/935a7dd)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.44...v0.4.0)

## 💥 Breaking Changes

- **orm**: a model call returns its value where it is written ([db09c09](https://github.com/stacksjs/bun-query-builder/commit/db09c09)) _(by Chris <chrisbreuer93@gmail.com>)_

## ✨ Features

- **orm**: export the runner the model layer is written with ([441f17d](https://github.com/stacksjs/bun-query-builder/commit/441f17d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.4.0 ([5c64af1](https://github.com/stacksjs/bun-query-builder/commit/5c64af1)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.43...v0.3.44)

## 🐛 Bug Fixes

- **migrations**: stop a column's unique flag from asking for an ALTER ([d22724e](https://github.com/stacksjs/bun-query-builder/commit/d22724e)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1210](https://github.com/stacksjs/bun-query-builder/issues/1210))
- **migrations**: converge the Postgres defaults that fromDb kept re-ALTERing ([30b8dfb](https://github.com/stacksjs/bun-query-builder/commit/30b8dfb)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1210](https://github.com/stacksjs/bun-query-builder/issues/1210))

## 🔧 Chores

- release v0.3.44 ([decf6ae](https://github.com/stacksjs/bun-query-builder/commit/decf6ae)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.42...v0.3.43)

## 🐛 Bug Fixes

- run migrations on their reserved lock session ([0c947db](https://github.com/stacksjs/bun-query-builder/commit/0c947db)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.43 ([c17e0ea](https://github.com/stacksjs/bun-query-builder/commit/c17e0ea)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.41...v0.3.42)

## 🐛 Bug Fixes

- **client**: quote identifiers in the relation sugar and the bulk helpers ([4d8cf76](https://github.com/stacksjs/bun-query-builder/commit/4d8cf76)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1207](https://github.com/stacksjs/bun-query-builder/issues/1207), [#1033](https://github.com/stacksjs/bun-query-builder/issues/1033))
- **client**: quote the select builder's table and its join references ([dfc3049](https://github.com/stacksjs/bun-query-builder/commit/dfc3049)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1207](https://github.com/stacksjs/bun-query-builder/issues/1207))
- **orm**: quote table names, so a reserved-word table can be read and written ([515e93d](https://github.com/stacksjs/bun-query-builder/commit/515e93d)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1207](https://github.com/stacksjs/bun-query-builder/issues/1207), [#1207](https://github.com/stacksjs/bun-query-builder/issues/1207))

## 📝 Documentation

- **claude**: never create git worktrees — one project is one agent here ([75a4276](https://github.com/stacksjs/bun-query-builder/commit/75a4276)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🔧 Chores

- release v0.3.42 ([073296c](https://github.com/stacksjs/bun-query-builder/commit/073296c)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.40...v0.3.41)

## 🐛 Bug Fixes

- **orm**: quote reserved-word columns in the four paths that still emitted them bare ([9b08b5f](https://github.com/stacksjs/bun-query-builder/commit/9b08b5f)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🔧 Chores

- release v0.3.41 ([d4ccd4f](https://github.com/stacksjs/bun-query-builder/commit/d4ccd4f)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.39...v0.3.40)

## 🐛 Bug Fixes

- **orm**: make the model builder's whereLike case-insensitive, as the query builder's is ([2969f2b](https://github.com/stacksjs/bun-query-builder/commit/2969f2b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1206](https://github.com/stacksjs/bun-query-builder/issues/1206), [#3202](https://github.com/stacksjs/bun-query-builder/issues/3202), [#1083](https://github.com/stacksjs/bun-query-builder/issues/1083))
- **sqlite**: dispatch a statement by its columns, not its first word ([ad250d5](https://github.com/stacksjs/bun-query-builder/commit/ad250d5)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1205](https://github.com/stacksjs/bun-query-builder/issues/1205), [#3195](https://github.com/stacksjs/bun-query-builder/issues/3195))

## 🔧 Chores

- release v0.3.40 ([726d5b6](https://github.com/stacksjs/bun-query-builder/commit/726d5b6)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.38...v0.3.39)

## 🐛 Bug Fixes

- **client**: validate the columns returning() interpolates ([0ec59f8](https://github.com/stacksjs/bun-query-builder/commit/0ec59f8)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1181](https://github.com/stacksjs/bun-query-builder/issues/1181), [#1185](https://github.com/stacksjs/bun-query-builder/issues/1185))

## ✅ Tests

- **orm**: cover the cursor token codec for dates, bigints and malformed tokens ([d4e8ce9](https://github.com/stacksjs/bun-query-builder/commit/d4e8ce9)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.39 ([dae2e20](https://github.com/stacksjs/bun-query-builder/commit/dae2e20)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **deps**: bump actions/upload-artifact from 4 to 7 (#1204) ([90cd439](https://github.com/stacksjs/bun-query-builder/commit/90cd439)) _(by [dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>](https://github.com/dependabot[bot]))_ ([#1204](https://github.com/stacksjs/bun-query-builder/issues/1204), [#1204](https://github.com/stacksjs/bun-query-builder/issues/1204))

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.37...v0.3.38)

## ✨ Features

- **orm**: add simplePaginate and cursorPaginate to the model builder ([94d9f66](https://github.com/stacksjs/bun-query-builder/commit/94d9f66)) _(by Chris <chris@stacksjs.com>)_ ([#3119](https://github.com/stacksjs/bun-query-builder/issues/3119))

## 🔧 Chores

- release v0.3.38 ([50d59f7](https://github.com/stacksjs/bun-query-builder/commit/50d59f7)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.36...v0.3.37)

## 🐛 Bug Fixes

- **types**: preserve browser model factory inference ([6014115](https://github.com/stacksjs/bun-query-builder/commit/6014115)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.37 ([7e20cb9](https://github.com/stacksjs/bun-query-builder/commit/7e20cb9)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.35...v0.3.36)

## 🐛 Bug Fixes

- **types**: verify portable declarations from clean package builds ([5656a7e](https://github.com/stacksjs/bun-query-builder/commit/5656a7e)) _(by Chris <chris@stacksjs.com>)_ ([#1201](https://github.com/stacksjs/bun-query-builder/issues/1201), [#1203](https://github.com/stacksjs/bun-query-builder/issues/1203))

## 🔧 Chores

- release v0.3.36 ([943af40](https://github.com/stacksjs/bun-query-builder/commit/943af40)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.34...v0.3.35)

## 🐛 Bug Fixes

- **database**: reject malformed connection ports ([22baa1f](https://github.com/stacksjs/bun-query-builder/commit/22baa1f)) _(by Chris Breuer <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.35 ([bbef899](https://github.com/stacksjs/bun-query-builder/commit/bbef899)) _(by Chris Breuer <chris@stacksjs.com>)_

## Contributors

- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.33...v0.3.34)

## 🐛 Bug Fixes

- encode database credentials and classify native SQLSTATE retries ([14e8bf2](https://github.com/stacksjs/bun-query-builder/commit/14e8bf2)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.34 ([107e7b8](https://github.com/stacksjs/bun-query-builder/commit/107e7b8)) _(by Chris Breuer <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.32...v0.3.33)

## 🐛 Bug Fixes

- **orm**: quote SQLite and Postgres reserved-word columns in model queries ([f21e468](https://github.com/stacksjs/bun-query-builder/commit/f21e468)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.33 ([e611114](https://github.com/stacksjs/bun-query-builder/commit/e611114)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.31...v0.3.32)

## 🐛 Bug Fixes

- **orm**: quote MySQL reserved-word columns in model queries ([7ab07bc](https://github.com/stacksjs/bun-query-builder/commit/7ab07bc)) _(by Chris Breuer <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.32 ([c8adc9e](https://github.com/stacksjs/bun-query-builder/commit/c8adc9e)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.30...v0.3.31)

## 🐛 Bug Fixes

- retain qualified cursor values through joined queries ([e799cee](https://github.com/stacksjs/bun-query-builder/commit/e799cee)) _(by Chris <chris@stacksjs.com>)_
- **client**: route rowNumber/denseRank/rank through the validated OVER clause ([5e5f610](https://github.com/stacksjs/bun-query-builder/commit/5e5f610)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1185](https://github.com/stacksjs/bun-query-builder/issues/1185))

## 🔧 Chores

- release v0.3.31 ([1ab59d1](https://github.com/stacksjs/bun-query-builder/commit/1ab59d1)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.29...v0.3.30)

## 🐛 Bug Fixes

- **orm**: validate the column and operator on the belongsToMany filters ([64c9269](https://github.com/stacksjs/bun-query-builder/commit/64c9269)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1858](https://github.com/stacksjs/bun-query-builder/issues/1858))
- **client**: validate the column on the LIKE family, reorder and the aggregates ([760c6ef](https://github.com/stacksjs/bun-query-builder/commit/760c6ef)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1181](https://github.com/stacksjs/bun-query-builder/issues/1181), [#1185](https://github.com/stacksjs/bun-query-builder/issues/1185), [#1181](https://github.com/stacksjs/bun-query-builder/issues/1181))
- **ci**: keep the newest version marked latest after releasing an old tag ([b00976d](https://github.com/stacksjs/bun-query-builder/commit/b00976d)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1197](https://github.com/stacksjs/bun-query-builder/issues/1197))
- **ci**: read a release back from npm before giving up on it ([26cc976](https://github.com/stacksjs/bun-query-builder/commit/26cc976)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1197](https://github.com/stacksjs/bun-query-builder/issues/1197))

## 🔧 Chores

- release v0.3.30 ([4e112b4](https://github.com/stacksjs/bun-query-builder/commit/4e112b4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.28...v0.3.29)

## 🐛 Bug Fixes

- **ci**: a publish npm accepted should not skip the GitHub release ([10a4d65](https://github.com/stacksjs/bun-query-builder/commit/10a4d65)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🔧 Chores

- release v0.3.29 ([6fcac26](https://github.com/stacksjs/bun-query-builder/commit/6fcac26)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.27...v0.3.28)

## 🐛 Bug Fixes

- **orm**: assign updated_at once when an update sets it ([77c42d9](https://github.com/stacksjs/bun-query-builder/commit/77c42d9)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1196](https://github.com/stacksjs/bun-query-builder/issues/1196))

## 🔧 Chores

- release v0.3.28 ([7ac0975](https://github.com/stacksjs/bun-query-builder/commit/7ac0975)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.26...v0.3.27)

## ✅ Tests

- **db**: raise the isolation child's budget, and say when it is the one that tripped ([fd130ba](https://github.com/stacksjs/bun-query-builder/commit/fd130ba)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🔧 Chores

- release v0.3.27 ([ab6350d](https://github.com/stacksjs/bun-query-builder/commit/ab6350d)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.25...v0.3.26)

## ✨ Features

- **migrations**: compose SQLite rebuilds in external transactions ([a3207da](https://github.com/stacksjs/bun-query-builder/commit/a3207da)) _(by Chris Breuer <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.26 ([91709a7](https://github.com/stacksjs/bun-query-builder/commit/91709a7)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.24...v0.3.25)

## 🐛 Bug Fixes

- **migrations**: replace foreign keys declared by model snapshots ([a7153f3](https://github.com/stacksjs/bun-query-builder/commit/a7153f3)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.25 ([dad2482](https://github.com/stacksjs/bun-query-builder/commit/dad2482)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.23...v0.3.24)

## ✅ Tests

- **fixtures**: seed generateSeedData, so the data is the same every run ([d98864b](https://github.com/stacksjs/bun-query-builder/commit/d98864b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1191](https://github.com/stacksjs/bun-query-builder/issues/1191))
- **browser**: stop five cases from passing without asserting anything ([f395a68](https://github.com/stacksjs/bun-query-builder/commit/f395a68)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1187](https://github.com/stacksjs/bun-query-builder/issues/1187), [#1188](https://github.com/stacksjs/bun-query-builder/issues/1188))

## 🔧 Chores

- release v0.3.24 ([ba2d972](https://github.com/stacksjs/bun-query-builder/commit/ba2d972)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.22...v0.3.23)

## ✅ Tests

- **browser**: assert the leaderboard's ordering, not who wins it ([62910aa](https://github.com/stacksjs/bun-query-builder/commit/62910aa)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1](https://github.com/stacksjs/bun-query-builder/issues/1), [#1191](https://github.com/stacksjs/bun-query-builder/issues/1191))

## 🔧 Chores

- release v0.3.23 ([cac9c28](https://github.com/stacksjs/bun-query-builder/commit/cac9c28)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.21...v0.3.22)

## ✨ Features

- **client**: let a join alias its table, so a self-join can be written ([b20a06e](https://github.com/stacksjs/bun-query-builder/commit/b20a06e)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1195](https://github.com/stacksjs/bun-query-builder/issues/1195))

## 🐛 Bug Fixes

- **migrations**: generate a unix timestamp attribute as bigint ([19e235b](https://github.com/stacksjs/bun-query-builder/commit/19e235b)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1194](https://github.com/stacksjs/bun-query-builder/issues/1194))

## Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.20...v0.3.21)

## 🐛 Bug Fixes

- scope PostgreSQL primary key introspection to its relation ([b6a5d1a](https://github.com/stacksjs/bun-query-builder/commit/b6a5d1a)) _(by Chris <chris@stacksjs.com>)_

## ✅ Tests

- give the I/O-bound files a budget that reflects what they do ([493d4cb](https://github.com/stacksjs/bun-query-builder/commit/493d4cb)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1191](https://github.com/stacksjs/bun-query-builder/issues/1191))

## 🔧 Chores

- release v0.3.21 ([9a579c5](https://github.com/stacksjs/bun-query-builder/commit/9a579c5)) _(by Chris <chris@stacksjs.com>)_

## 🎉 Miscellaneous

- Merge remote-tracking branch 'origin/main' ([a76ec42](https://github.com/stacksjs/bun-query-builder/commit/a76ec42)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.19...v0.3.20)

## 🐛 Bug Fixes

- **ci**: pin Bun, and assert what the prepared-statement guard really protects ([f56bdfe](https://github.com/stacksjs/bun-query-builder/commit/f56bdfe)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1187](https://github.com/stacksjs/bun-query-builder/issues/1187), [#1188](https://github.com/stacksjs/bun-query-builder/issues/1188))
- an unbounded string column is text on Postgres, not varchar(255) ([63336b3](https://github.com/stacksjs/bun-query-builder/commit/63336b3)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#2965](https://github.com/stacksjs/bun-query-builder/issues/2965))

## ✅ Tests

- **cli**: run the CLI in one process instead of two (#1192) ([8720073](https://github.com/stacksjs/bun-query-builder/commit/8720073)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1192](https://github.com/stacksjs/bun-query-builder/issues/1192), [#1192](https://github.com/stacksjs/bun-query-builder/issues/1192))

## 🔧 Chores

- release v0.3.20 ([70cffb1](https://github.com/stacksjs/bun-query-builder/commit/70cffb1)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- track AGENTS.md ([c383141](https://github.com/stacksjs/bun-query-builder/commit/c383141)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (updated) (#1175) ([505c771](https://github.com/stacksjs/bun-query-builder/commit/505c771)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#1175](https://github.com/stacksjs/bun-query-builder/issues/1175), [#1175](https://github.com/stacksjs/bun-query-builder/issues/1175))

## 🎉 Miscellaneous

- Merge branch 'main' into fix/postgres-unbounded-string-is-text ([0be0ef7](https://github.com/stacksjs/bun-query-builder/commit/0be0ef7)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.18...v0.3.19)

## 🐛 Bug Fixes

- a multi-row insert names every column any row carries (#1189) (#1190) ([d5323db](https://github.com/stacksjs/bun-query-builder/commit/d5323db)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1189](https://github.com/stacksjs/bun-query-builder/issues/1189), [#1190](https://github.com/stacksjs/bun-query-builder/issues/1190), [#1189](https://github.com/stacksjs/bun-query-builder/issues/1189), [#1190](https://github.com/stacksjs/bun-query-builder/issues/1190), [#1097](https://github.com/stacksjs/bun-query-builder/issues/1097))

## 🔧 Chores

- release v0.3.19 ([b9054f2](https://github.com/stacksjs/bun-query-builder/commit/b9054f2)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.17...v0.3.18)

## 🐛 Bug Fixes

- **sqlite**: finalize the statements the wrapper prepares itself ([5875b8b](https://github.com/stacksjs/bun-query-builder/commit/5875b8b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#2922](https://github.com/stacksjs/bun-query-builder/issues/2922))

## ✅ Tests

- run every test file in the package, not just the test directory (#1188) ([3c51c38](https://github.com/stacksjs/bun-query-builder/commit/3c51c38)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1188](https://github.com/stacksjs/bun-query-builder/issues/1188), [#1188](https://github.com/stacksjs/bun-query-builder/issues/1188))
- raise instead of skipping when a provided live service is missing (#1187) ([94b3676](https://github.com/stacksjs/bun-query-builder/commit/94b3676)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1187](https://github.com/stacksjs/bun-query-builder/issues/1187), [#1187](https://github.com/stacksjs/bun-query-builder/issues/1187), [#1043](https://github.com/stacksjs/bun-query-builder/issues/1043))

## 🔧 Chores

- release v0.3.18 ([369adcd](https://github.com/stacksjs/bun-query-builder/commit/369adcd)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.16...v0.3.17)

## 🐛 Bug Fixes

- **sqlite**: support transaction writer admission before reads ([b09c9f4](https://github.com/stacksjs/bun-query-builder/commit/b09c9f4)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.17 ([d39ba53](https://github.com/stacksjs/bun-query-builder/commit/d39ba53)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.15...v0.3.16)

## 🐛 Bug Fixes

- **security**: validate column references in window functions (#1186) ([fd0a780](https://github.com/stacksjs/bun-query-builder/commit/fd0a780)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1185](https://github.com/stacksjs/bun-query-builder/issues/1185), [#1186](https://github.com/stacksjs/bun-query-builder/issues/1186), [#1186](https://github.com/stacksjs/bun-query-builder/issues/1186), [#1183](https://github.com/stacksjs/bun-query-builder/issues/1183), [#1050](https://github.com/stacksjs/bun-query-builder/issues/1050))

## 🔧 Chores

- release v0.3.16 ([fffb9f7](https://github.com/stacksjs/bun-query-builder/commit/fffb9f7)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.14...v0.3.15)

## 🐛 Bug Fixes

- **security**: toArray() now applies hidden, and toJSON() delegates to it (#1184) ([aa22f5e](https://github.com/stacksjs/bun-query-builder/commit/aa22f5e)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1182](https://github.com/stacksjs/bun-query-builder/issues/1182), [#1184](https://github.com/stacksjs/bun-query-builder/issues/1184), [#1184](https://github.com/stacksjs/bun-query-builder/issues/1184), [#1093](https://github.com/stacksjs/bun-query-builder/issues/1093))
- **security**: validate column references on the SELECT/ORDER BY family (#1183) ([1215fe4](https://github.com/stacksjs/bun-query-builder/commit/1215fe4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1181](https://github.com/stacksjs/bun-query-builder/issues/1181), [#1183](https://github.com/stacksjs/bun-query-builder/issues/1183), [#1183](https://github.com/stacksjs/bun-query-builder/issues/1183), [#1858](https://github.com/stacksjs/bun-query-builder/issues/1858))

## 🔧 Chores

- release v0.3.15 ([21983f4](https://github.com/stacksjs/bun-query-builder/commit/21983f4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.13...v0.3.14)

## 🐛 Bug Fixes

- selectAll(table) selects table.* and later selects add to it ([b286946](https://github.com/stacksjs/bun-query-builder/commit/b286946)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.14 ([3bc8737](https://github.com/stacksjs/bun-query-builder/commit/3bc8737)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.12...v0.3.13)

## 🐛 Bug Fixes

- **orm**: preserve named belongs-to relations and null loads ([cbb054a](https://github.com/stacksjs/bun-query-builder/commit/cbb054a)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.13 ([ff72d38](https://github.com/stacksjs/bun-query-builder/commit/ff72d38)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.11...v0.3.12)

## 🐛 Bug Fixes

- **postgres**: preserve explicit database targets with PGDATABASE ([11c9f2b](https://github.com/stacksjs/bun-query-builder/commit/11c9f2b)) _(by Chris Breuer <chris@stacksjs.com>)_
- **drift**: give timezone awareness its own type family (#1178) ([9764b62](https://github.com/stacksjs/bun-query-builder/commit/9764b62)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1176](https://github.com/stacksjs/bun-query-builder/issues/1176), [#1178](https://github.com/stacksjs/bun-query-builder/issues/1178), [#1178](https://github.com/stacksjs/bun-query-builder/issues/1178))

## 📝 Documentation

- **mysql**: say that timestamptz is naive there, and warn once (#1180) ([dcd8e26](https://github.com/stacksjs/bun-query-builder/commit/dcd8e26)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1179](https://github.com/stacksjs/bun-query-builder/issues/1179), [#1180](https://github.com/stacksjs/bun-query-builder/issues/1180), [#1180](https://github.com/stacksjs/bun-query-builder/issues/1180))

## 🔧 Chores

- release v0.3.12 ([9e4af0a](https://github.com/stacksjs/bun-query-builder/commit/9e4af0a)) _(by Chris Breuer <chris@stacksjs.com>)_

## Contributors

- _Chris Breuer <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.10...v0.3.11)

## 🐛 Bug Fixes

- one Date-binding wrapper per connection, so the query cache hits ([6ff1847](https://github.com/stacksjs/bun-query-builder/commit/6ff1847)) _(by Chris Breuer <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.11 ([ca35a01](https://github.com/stacksjs/bun-query-builder/commit/ca35a01)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.9...v0.3.10)

## 🐛 Bug Fixes

- bind Date parameters as ISO strings on every driver path ([48b3851](https://github.com/stacksjs/bun-query-builder/commit/48b3851)) _(by Chris Breuer <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.10 ([b73bf19](https://github.com/stacksjs/bun-query-builder/commit/b73bf19)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.8...v0.3.9)

## ✨ Features

- **pool**: preparedStatements: false survives a migration under SELECT * ([f1d4e3f](https://github.com/stacksjs/bun-query-builder/commit/f1d4e3f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.9 ([99d263b](https://github.com/stacksjs/bun-query-builder/commit/99d263b)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.7...v0.3.8)

## 🐛 Bug Fixes

- bind a whereIn subquery's own parameters ([8d3e2fd](https://github.com/stacksjs/bun-query-builder/commit/8d3e2fd)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.8 ([4da621d](https://github.com/stacksjs/bun-query-builder/commit/4da621d)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.6...v0.3.7)

## ✨ Features

- audit schema drift after applying migrations ([6dbe0fd](https://github.com/stacksjs/bun-query-builder/commit/6dbe0fd)) _(by Chris <chrisbreuer93@gmail.com>)_
- declare decimal precision and scale on the model ([badce0b](https://github.com/stacksjs/bun-query-builder/commit/badce0b)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- keep generated statements plain and return files from generate ([e0d14a4](https://github.com/stacksjs/bun-query-builder/commit/e0d14a4)) _(by Chris <chrisbreuer93@gmail.com>)_
- add NOT NULL columns without a default as nullable ([ecae056](https://github.com/stacksjs/bun-query-builder/commit/ecae056)) _(by Chris <chrisbreuer93@gmail.com>)_
- add new enum values to the Postgres type ([08e3b97](https://github.com/stacksjs/bun-query-builder/commit/08e3b97)) _(by Chris <chrisbreuer93@gmail.com>)_
- diff partial indexes by their predicate ([e9bce24](https://github.com/stacksjs/bun-query-builder/commit/e9bce24)) _(by Chris <chrisbreuer93@gmail.com>)_
- detect varchar length changes on Postgres ([7f0218e](https://github.com/stacksjs/bun-query-builder/commit/7f0218e)) _(by Chris <chrisbreuer93@gmail.com>)_
- honour fromDb when a model snapshot exists ([7214ee1](https://github.com/stacksjs/bun-query-builder/commit/7214ee1)) _(by Chris <chrisbreuer93@gmail.com>)_
- make the SQL renderers pure and write migration files explicitly ([7f55f52](https://github.com/stacksjs/bun-query-builder/commit/7f55f52)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📝 Documentation

- document fromDb, pure renderers, drift audit and column facets ([9369d0e](https://github.com/stacksjs/bun-query-builder/commit/9369d0e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.7 ([4bbabf6](https://github.com/stacksjs/bun-query-builder/commit/4bbabf6)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.5...v0.3.6)

## 🐛 Bug Fixes

- render where(col, 'is', null) as IS NULL on every dialect ([ddfda07](https://github.com/stacksjs/bun-query-builder/commit/ddfda07)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.6 ([0fbc921](https://github.com/stacksjs/bun-query-builder/commit/0fbc921)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.4...v0.3.5)

## ✨ Features

- libSQL / Turso transport for the sqlite dialect ([db2aa93](https://github.com/stacksjs/bun-query-builder/commit/db2aa93)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **deps**: apply the buddy rename contents, not just the file rename (#1174) ([481ff51](https://github.com/stacksjs/bun-query-builder/commit/481ff51)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1174](https://github.com/stacksjs/bun-query-builder/issues/1174), [#1174](https://github.com/stacksjs/bun-query-builder/issues/1174), [#1173](https://github.com/stacksjs/bun-query-builder/issues/1173), [#1173](https://github.com/stacksjs/bun-query-builder/issues/1173))

## 🔧 Chores

- release v0.3.5 ([675f459](https://github.com/stacksjs/bun-query-builder/commit/675f459)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: move from buddy-bot to @buddysh/buddy (#1173) ([fa140a2](https://github.com/stacksjs/bun-query-builder/commit/fa140a2)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1173](https://github.com/stacksjs/bun-query-builder/issues/1173), [#1173](https://github.com/stacksjs/bun-query-builder/issues/1173), [#1453](https://github.com/stacksjs/bun-query-builder/issues/1453), [#1168](https://github.com/stacksjs/bun-query-builder/issues/1168))

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.3...v0.3.4)

## 🐛 Bug Fixes

- **client**: unsafe() refuses ?-style bindings on Postgres (#1172) ([b476f94](https://github.com/stacksjs/bun-query-builder/commit/b476f94)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1171](https://github.com/stacksjs/bun-query-builder/issues/1171), [#1172](https://github.com/stacksjs/bun-query-builder/issues/1172), [#1172](https://github.com/stacksjs/bun-query-builder/issues/1172))

## 🔧 Chores

- release v0.3.4 ([8ddc616](https://github.com/stacksjs/bun-query-builder/commit/8ddc616)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- run @stacksjs/logsmith, not the unrelated npm 'logsmith' ([b2dc7da](https://github.com/stacksjs/bun-query-builder/commit/b2dc7da)) _(by Chris <chrisbreuer93@gmail.com>)_
- release through @stacksjs/bumpx, not the unrelated npm 'bumpx' ([bbde2cd](https://github.com/stacksjs/bun-query-builder/commit/bbde2cd)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update ts-pantry, chalk and drizzle-orm ([4167653](https://github.com/stacksjs/bun-query-builder/commit/4167653)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1168](https://github.com/stacksjs/bun-query-builder/issues/1168), [#1158](https://github.com/stacksjs/bun-query-builder/issues/1158))

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.2...v0.3.3)

## 🐛 Bug Fixes

- **orm**: writes accept null for every column the migration makes nullable ([10185ea](https://github.com/stacksjs/bun-query-builder/commit/10185ea)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.3 ([3cef98e](https://github.com/stacksjs/bun-query-builder/commit/3cef98e)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.1...v0.3.2)

## 🐛 Bug Fixes

- **orm**: createMany leaves no pile of prepared statements behind ([944f66f](https://github.com/stacksjs/bun-query-builder/commit/944f66f)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.2 ([bc12109](https://github.com/stacksjs/bun-query-builder/commit/bc12109)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.3.0...v0.3.1)

## ⚡ Performance Improvements

- **migrations**: a Postgres column change writes only what changed ([065b5a3](https://github.com/stacksjs/bun-query-builder/commit/065b5a3)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.1 ([88ddf67](https://github.com/stacksjs/bun-query-builder/commit/88ddf67)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.70...v0.3.0)

## 💥 Breaking Changes

- fix(orm)!: query delete() honours soft deletes and runs delete hooks (#1163) ([7cdd77f](https://github.com/stacksjs/bun-query-builder/commit/7cdd77f)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1163](https://github.com/stacksjs/bun-query-builder/issues/1163), [#1163](https://github.com/stacksjs/bun-query-builder/issues/1163), [#1111](https://github.com/stacksjs/bun-query-builder/issues/1111))

## 🐛 Bug Fixes

- **orm**: save() inserts or updates by whether the row exists (#1161) ([24dc4c1](https://github.com/stacksjs/bun-query-builder/commit/24dc4c1)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1161](https://github.com/stacksjs/bun-query-builder/issues/1161), [#1161](https://github.com/stacksjs/bun-query-builder/issues/1161))

## ⚡ Performance Improvements

- **orm**: createMany writes in batches, and an unconfigured model layer says so ([d122fdc](https://github.com/stacksjs/bun-query-builder/commit/d122fdc)) _(by Chris <chris@stacksjs.com>)_
- add narrow SQL runtime entry ([4a7c5a3](https://github.com/stacksjs/bun-query-builder/commit/4a7c5a3)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📝 Documentation

- **delete**: describe soft deletes as the builder implements them (#1162) ([4763d34](https://github.com/stacksjs/bun-query-builder/commit/4763d34)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1162](https://github.com/stacksjs/bun-query-builder/issues/1162), [#1162](https://github.com/stacksjs/bun-query-builder/issues/1162))

## ✅ Tests

- make JSON helper smoke test portable ([b6df9d9](https://github.com/stacksjs/bun-query-builder/commit/b6df9d9)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.0 ([06f6229](https://github.com/stacksjs/bun-query-builder/commit/06f6229)) _(by Chris <chris@stacksjs.com>)_

## bench

- add runtime import diagnostic ([14e3599](https://github.com/stacksjs/bun-query-builder/commit/14e3599)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.69...v0.2.70)

## 💥 Breaking Changes

- fix(orm)!: destroy() honours soft deletes, and forceDelete() purges (#1159) ([cb84e14](https://github.com/stacksjs/bun-query-builder/commit/cb84e14)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1159](https://github.com/stacksjs/bun-query-builder/issues/1159), [#1159](https://github.com/stacksjs/bun-query-builder/issues/1159), [#1111](https://github.com/stacksjs/bun-query-builder/issues/1111))
- fix(client)!: bind db.raw and db.sql fragment values or refuse them ([4834696](https://github.com/stacksjs/bun-query-builder/commit/4834696)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- fix(types)!: type defineModel as the ORM model it returns ([79cbbd4](https://github.com/stacksjs/bun-query-builder/commit/79cbbd4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- fix(orm)!: accept whereRaw bindings as one array ([8451f58](https://github.com/stacksjs/bun-query-builder/commit/8451f58)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1146](https://github.com/stacksjs/bun-query-builder/issues/1146))

## 🐛 Bug Fixes

- **client**: returningAll() is returning('*'), so it works on MySQL (#1160) ([78e270b](https://github.com/stacksjs/bun-query-builder/commit/78e270b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1160](https://github.com/stacksjs/bun-query-builder/issues/1160), [#1160](https://github.com/stacksjs/bun-query-builder/issues/1160), [#1110](https://github.com/stacksjs/bun-query-builder/issues/1110), [#2637](https://github.com/stacksjs/bun-query-builder/issues/2637))
- **sqlite**: keep the foreign key when a diff adds a column (#1155) ([bd8e3fd](https://github.com/stacksjs/bun-query-builder/commit/bd8e3fd)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1154](https://github.com/stacksjs/bun-query-builder/issues/1154), [#1155](https://github.com/stacksjs/bun-query-builder/issues/1155), [#1155](https://github.com/stacksjs/bun-query-builder/issues/1155))
- **postgres**: skip literals and comments when numbering placeholders ([0259455](https://github.com/stacksjs/bun-query-builder/commit/0259455)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **docs**: build the site with bunpress ([b387f8a](https://github.com/stacksjs/bun-query-builder/commit/b387f8a)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **transactions**: exclude post-commit callbacks from retries ([17ac15f](https://github.com/stacksjs/bun-query-builder/commit/17ac15f)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1144](https://github.com/stacksjs/bun-query-builder/issues/1144))
- **cache**: isolate results by connection and transaction ([5f271d5](https://github.com/stacksjs/bun-query-builder/commit/5f271d5)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1143](https://github.com/stacksjs/bun-query-builder/issues/1143))
- **hooks**: retain parameterized SQL for native queries ([e8d66ca](https://github.com/stacksjs/bun-query-builder/commit/e8d66ca)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1142](https://github.com/stacksjs/bun-query-builder/issues/1142))

## 🔧 Chores

- release v0.2.70 ([00ee480](https://github.com/stacksjs/bun-query-builder/commit/00ee480)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **deps**: update non-major dependencies, except kysely (#1158) ([a7dfd4c](https://github.com/stacksjs/bun-query-builder/commit/a7dfd4c)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1158](https://github.com/stacksjs/bun-query-builder/issues/1158), [#1158](https://github.com/stacksjs/bun-query-builder/issues/1158), [#1139](https://github.com/stacksjs/bun-query-builder/issues/1139))
- drop imports nothing uses (#1156) ([239b824](https://github.com/stacksjs/bun-query-builder/commit/239b824)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1156](https://github.com/stacksjs/bun-query-builder/issues/1156), [#1156](https://github.com/stacksjs/bun-query-builder/issues/1156))

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.68...v0.2.69)

## ✨ Features

- **orm**: eager-load morphMany and morphOne ([1b3cd7e](https://github.com/stacksjs/bun-query-builder/commit/1b3cd7e)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#1068](https://github.com/stacksjs/bun-query-builder/issues/1068))
- **sqlite**: add connection-owned deferred inserts ([965d7ce](https://github.com/stacksjs/bun-query-builder/commit/965d7ce)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.69 ([e7524ea](https://github.com/stacksjs/bun-query-builder/commit/e7524ea)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

## v0.2.68

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.67...v0.2.68)

- Deliver SQLite query completion and error hooks before synchronous connection resets and transaction boundaries, preserving Promise-based execution and abort handling.

## v0.2.67

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.66...v0.2.67)

- Reuse bounded single-row insert SQL shapes while binding fresh values and preserving column order and dialect-specific quoting.

## v0.2.66

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.65...v0.2.66)

- Avoid building unused column lists during inserts while preserving SQL and identifier quoting across dialects.

## v0.2.65

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.64...v0.2.65)

- Reuse SQLite query and mutation statements with no parameters, preserving fresh preparation for PRAGMAs, DDL, and omitted bindings.

## v0.2.64

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.63...v0.2.64)

- Reuse cached SQLite statements for explicit bindings while preserving fresh statements for omitted parameters.

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.62...v0.2.63)

## 💥 Breaking Changes

- fix(migrate)!: run the directories executeMigration was given (#1138) ([86b9a0b](https://github.com/stacksjs/bun-query-builder/commit/86b9a0b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1137](https://github.com/stacksjs/bun-query-builder/issues/1137), [#1138](https://github.com/stacksjs/bun-query-builder/issues/1138), [#1138](https://github.com/stacksjs/bun-query-builder/issues/1138))

## 🔧 Chores

- release v0.2.63 ([e8c6487](https://github.com/stacksjs/bun-query-builder/commit/e8c6487)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.61...v0.2.62)

## 🐛 Bug Fixes

- **db**: stop closing a connection that callers may still hold ([99e99d2](https://github.com/stacksjs/bun-query-builder/commit/99e99d2)) _(by Chris <chris@stacksjs.com>)_ ([#2415](https://github.com/stacksjs/bun-query-builder/issues/2415))
- **ci**: restore postgres, now that the registry publishes it ([17f06e5](https://github.com/stacksjs/bun-query-builder/commit/17f06e5)) _(by Chris <chris@stacksjs.com>)_
- **ci**: stop requesting a postgres pantry cannot install ([e5dc431](https://github.com/stacksjs/bun-query-builder/commit/e5dc431)) _(by Chris <chris@stacksjs.com>)_
- **ci**: ask pantry for the one postgres 18 it actually publishes ([9ccca60](https://github.com/stacksjs/bun-query-builder/commit/9ccca60)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.62 ([20a8dbe](https://github.com/stacksjs/bun-query-builder/commit/20a8dbe)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.60...v0.2.61)

## ✨ Features

- **orm**: let a caller release the configureOrm override ([7e173a6](https://github.com/stacksjs/bun-query-builder/commit/7e173a6)) _(by Chris <chris@stacksjs.com>)_ ([#2415](https://github.com/stacksjs/bun-query-builder/issues/2415))

## 🐛 Bug Fixes

- **orm**: honour an explicitly supplied created_at on insert ([ef2013f](https://github.com/stacksjs/bun-query-builder/commit/ef2013f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.61 ([d20c6b7](https://github.com/stacksjs/bun-query-builder/commit/d20c6b7)) _(by Chris <chris@stacksjs.com>)_

## 🎉 Miscellaneous

- Merge fix/insert-honours-explicit-created-at: keep a caller-supplied created_at on insert ([89e6d8f](https://github.com/stacksjs/bun-query-builder/commit/89e6d8f)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.59...v0.2.60)

## 💥 Breaking Changes

- fix(browser)!: refuse orWhere rather than sending it as an AND (#1131) ([e651721](https://github.com/stacksjs/bun-query-builder/commit/e651721)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1096](https://github.com/stacksjs/bun-query-builder/issues/1096), [#1131](https://github.com/stacksjs/bun-query-builder/issues/1131), [#1131](https://github.com/stacksjs/bun-query-builder/issues/1131), [#1096](https://github.com/stacksjs/bun-query-builder/issues/1096), [#1108](https://github.com/stacksjs/bun-query-builder/issues/1108))

## ✨ Features

- **paginate**: add a spelling that cannot be transposed (#1130) ([2289e10](https://github.com/stacksjs/bun-query-builder/commit/2289e10)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1092](https://github.com/stacksjs/bun-query-builder/issues/1092), [#1130](https://github.com/stacksjs/bun-query-builder/issues/1130), [#1130](https://github.com/stacksjs/bun-query-builder/issues/1130))

## 🐛 Bug Fixes

- **mysql**: MODIFY COLUMN keeps auto_increment on a primary key ([9bbe60e](https://github.com/stacksjs/bun-query-builder/commit/9bbe60e)) _(by Chris <chris@stacksjs.com>)_
- **client**: keep client.d.ts free of `any`, and make the guard that says so run (#1132) ([5f6cbd7](https://github.com/stacksjs/bun-query-builder/commit/5f6cbd7)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1132](https://github.com/stacksjs/bun-query-builder/issues/1132), [#1132](https://github.com/stacksjs/bun-query-builder/issues/1132), [#1130](https://github.com/stacksjs/bun-query-builder/issues/1130), [#1117](https://github.com/stacksjs/bun-query-builder/issues/1117), [#1117](https://github.com/stacksjs/bun-query-builder/issues/1117))
- **client**: place clauses by statement structure, not by text search (#1129) ([7c7b1fc](https://github.com/stacksjs/bun-query-builder/commit/7c7b1fc)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#1121](https://github.com/stacksjs/bun-query-builder/issues/1121), [#1129](https://github.com/stacksjs/bun-query-builder/issues/1129), [#1129](https://github.com/stacksjs/bun-query-builder/issues/1129))
- **docs**: use the config keys bunpress actually has ([b9e4309](https://github.com/stacksjs/bun-query-builder/commit/b9e4309)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.60 ([06edeac](https://github.com/stacksjs/bun-query-builder/commit/06edeac)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.58...v0.2.59)

## 🐛 Bug Fixes

- **mysql**: a foreign key that is already there is not a failed migration ([0f5d95b](https://github.com/stacksjs/bun-query-builder/commit/0f5d95b)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.59 ([c97f71f](https://github.com/stacksjs/bun-query-builder/commit/c97f71f)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.57...v0.2.58)

## 🐛 Bug Fixes

- **client**: an array in object-form where() means IN on writes too (#1127) ([c917d29](https://github.com/stacksjs/bun-query-builder/commit/c917d29)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1114](https://github.com/stacksjs/bun-query-builder/issues/1114), [#1127](https://github.com/stacksjs/bun-query-builder/issues/1127), [#1127](https://github.com/stacksjs/bun-query-builder/issues/1127), [#1013](https://github.com/stacksjs/bun-query-builder/issues/1013), [#1083](https://github.com/stacksjs/bun-query-builder/issues/1083), [#1101](https://github.com/stacksjs/bun-query-builder/issues/1101))
- **client**: pick the select builder's keywords from state, not from text (#1126) ([d4b2138](https://github.com/stacksjs/bun-query-builder/commit/d4b2138)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1120](https://github.com/stacksjs/bun-query-builder/issues/1120), [#1122](https://github.com/stacksjs/bun-query-builder/issues/1122), [#1126](https://github.com/stacksjs/bun-query-builder/issues/1126), [#1126](https://github.com/stacksjs/bun-query-builder/issues/1126), [#1113](https://github.com/stacksjs/bun-query-builder/issues/1113), [#1120](https://github.com/stacksjs/bun-query-builder/issues/1120), [#1122](https://github.com/stacksjs/bun-query-builder/issues/1122), [#1015](https://github.com/stacksjs/bun-query-builder/issues/1015), [#1034](https://github.com/stacksjs/bun-query-builder/issues/1034))
- **client**: updateMany runs with the caller's predicate, or not at all (#1119) ([a5594db](https://github.com/stacksjs/bun-query-builder/commit/a5594db)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1112](https://github.com/stacksjs/bun-query-builder/issues/1112), [#1119](https://github.com/stacksjs/bun-query-builder/issues/1119), [#1119](https://github.com/stacksjs/bun-query-builder/issues/1119), [#1101](https://github.com/stacksjs/bun-query-builder/issues/1101))
- **client**: choose WHERE vs AND from builder state, not a text search (#1118) ([f5ad5cf](https://github.com/stacksjs/bun-query-builder/commit/f5ad5cf)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1113](https://github.com/stacksjs/bun-query-builder/issues/1113), [#1118](https://github.com/stacksjs/bun-query-builder/issues/1118), [#1118](https://github.com/stacksjs/bun-query-builder/issues/1118), [#1015](https://github.com/stacksjs/bun-query-builder/issues/1015))

## 🔧 Chores

- release v0.2.58 ([35df80f](https://github.com/stacksjs/bun-query-builder/commit/35df80f)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.56...v0.2.57)

## 🐛 Bug Fixes

- **mysql**: RETURNING on update and delete, temporal literals, ORDER BY ([fa1d90d](https://github.com/stacksjs/bun-query-builder/commit/fa1d90d)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.57 ([c26037c](https://github.com/stacksjs/bun-query-builder/commit/c26037c)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.55...v0.2.56)

## 🐛 Bug Fixes

- **mysql**: quote the alias too, which is the same reserved word ([3525a0f](https://github.com/stacksjs/bun-query-builder/commit/3525a0f)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.56 ([19c80fa](https://github.com/stacksjs/bun-query-builder/commit/19c80fa)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.54...v0.2.55)

## 🐛 Bug Fixes

- **mysql**: quote a plain column, so a reserved word parses ([acb9c20](https://github.com/stacksjs/bun-query-builder/commit/acb9c20)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.55 ([c0c6305](https://github.com/stacksjs/bun-query-builder/commit/c0c6305)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.53...v0.2.54)

## ✨ Features

- **mysql**: .returning() works, by reading back what the insert assigned ([daf4372](https://github.com/stacksjs/bun-query-builder/commit/daf4372)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.54 ([eaa4112](https://github.com/stacksjs/bun-query-builder/commit/eaa4112)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.52...v0.2.53)

## ⚡ Performance Improvements

- **build**: share chunks between the four entries ([864f5ce](https://github.com/stacksjs/bun-query-builder/commit/864f5ce)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.53 ([5329052](https://github.com/stacksjs/bun-query-builder/commit/5329052)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.51...v0.2.52)

## ⚡ Performance Improvements

- **build**: minify the published bundles ([08b6ca1](https://github.com/stacksjs/bun-query-builder/commit/08b6ca1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.52 ([619e64b](https://github.com/stacksjs/bun-query-builder/commit/619e64b)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.50...v0.2.51)

## 🐛 Bug Fixes

- **migrations**: a managed timestamp defaults to UTC, not to the session ([263b8e8](https://github.com/stacksjs/bun-query-builder/commit/263b8e8)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.51 ([d33c64f](https://github.com/stacksjs/bun-query-builder/commit/d33c64f)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.49...v0.2.50)

## 🐛 Bug Fixes

- **drift**: a boolean is a tinyint on MySQL, and that is not drift ([5dfcef3](https://github.com/stacksjs/bun-query-builder/commit/5dfcef3)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.50 ([67c6123](https://github.com/stacksjs/bun-query-builder/commit/67c6123)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.48...v0.2.49)

## 🐛 Bug Fixes

- **mysql**: budget a composite key against the byte limit, not per column ([0a40d51](https://github.com/stacksjs/bun-query-builder/commit/0a40d51)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.49 ([43d2b44](https://github.com/stacksjs/bun-query-builder/commit/43d2b44)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.47...v0.2.48)

## 🐛 Bug Fixes

- **mysql**: a schema with the foreign keys and the charset it says it has ([5bc37eb](https://github.com/stacksjs/bun-query-builder/commit/5bc37eb)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.48 ([1b65016](https://github.com/stacksjs/bun-query-builder/commit/1b65016)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.46...v0.2.47)

## 🐛 Bug Fixes

- **mysql**: a key over a long column, and $call on a sub-select ([4bdcc47](https://github.com/stacksjs/bun-query-builder/commit/4bdcc47)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.47 ([fff990c](https://github.com/stacksjs/bun-query-builder/commit/fff990c)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.45...v0.2.46)

## ✨ Features

- **client**: $call, so a conditional clause does not break the chain ([990949e](https://github.com/stacksjs/bun-query-builder/commit/990949e)) _(by Chris <chris@stacksjs.com>)_

## 🐛 Bug Fixes

- **orm**: scope destructive statements the way reads are scoped (#1116) ([9c496fa](https://github.com/stacksjs/bun-query-builder/commit/9c496fa)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1111](https://github.com/stacksjs/bun-query-builder/issues/1111), [#1116](https://github.com/stacksjs/bun-query-builder/issues/1116), [#1116](https://github.com/stacksjs/bun-query-builder/issues/1116))

## 🔧 Chores

- release v0.2.46 ([1d61944](https://github.com/stacksjs/bun-query-builder/commit/1d61944)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.44...v0.2.45)

## ♻️ Code Refactoring

- **types**: stop publishing `any` across the query builder's surface (#1117) ([e33d7b2](https://github.com/stacksjs/bun-query-builder/commit/e33d7b2)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#1117](https://github.com/stacksjs/bun-query-builder/issues/1117), [#1117](https://github.com/stacksjs/bun-query-builder/issues/1117), [#1084](https://github.com/stacksjs/bun-query-builder/issues/1084))

## 🔧 Chores

- release v0.2.45 ([4a04987](https://github.com/stacksjs/bun-query-builder/commit/4a04987)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.43...v0.2.44)

## 🐛 Bug Fixes

- **orm**: persist guarded columns set through forceFill() ([5d50d36](https://github.com/stacksjs/bun-query-builder/commit/5d50d36)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.42...v0.2.43)

## 🐛 Bug Fixes

- **ci**: ask pantry for a bun range it can actually satisfy ([45dd6f2](https://github.com/stacksjs/bun-query-builder/commit/45dd6f2)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.43 ([9e0ecea](https://github.com/stacksjs/bun-query-builder/commit/9e0ecea)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.41...v0.2.42)

## 💥 Breaking Changes

- fix(client)!: escape backslashes for the MySQL family in raw fragments ([c889670](https://github.com/stacksjs/bun-query-builder/commit/c889670)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **client**: bind the containment document, not its JSON text (#1091) (#1100) ([7299d05](https://github.com/stacksjs/bun-query-builder/commit/7299d05)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1091](https://github.com/stacksjs/bun-query-builder/issues/1091), [#1100](https://github.com/stacksjs/bun-query-builder/issues/1100), [#1091](https://github.com/stacksjs/bun-query-builder/issues/1091), [#1100](https://github.com/stacksjs/bun-query-builder/issues/1100), [#1026](https://github.com/stacksjs/bun-query-builder/issues/1026))

## 🔧 Chores

- release v0.2.42 ([7cf0902](https://github.com/stacksjs/bun-query-builder/commit/7cf0902)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.40...HEAD)

## 🐛 Bug Fixes

- **orm**: only nullable columns accept null on write ([09a85e8](https://github.com/stacksjs/bun-query-builder/commit/09a85e8)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.39...HEAD)

## 🐛 Bug Fixes

- **orm**: let a write clear a nullable column ([eee1855](https://github.com/stacksjs/bun-query-builder/commit/eee1855)) _(by Chris <chrisbreuer93@gmail.com>)_
- **orm**: type where(column, 'in', values) for the list it takes ([da1df38](https://github.com/stacksjs/bun-query-builder/commit/da1df38)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.38...v0.2.39)

## 🐛 Bug Fixes

- **schema**: accept sqlite storage affinities ([1149255](https://github.com/stacksjs/bun-query-builder/commit/1149255)) _(by Chris <chris@stacksjs.com>)_
- **db**: close cached connections on reset ([9af238a](https://github.com/stacksjs/bun-query-builder/commit/9af238a)) _(by Chris <chris@stacksjs.com>)_

## ✅ Tests

- make database checks reproducible ([8b227d0](https://github.com/stacksjs/bun-query-builder/commit/8b227d0)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.39 ([9ea5288](https://github.com/stacksjs/bun-query-builder/commit/9ea5288)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.37...v0.2.38)

## 🐛 Bug Fixes

- **migrations**: preserve state during fresh reset ([8a40a47](https://github.com/stacksjs/bun-query-builder/commit/8a40a47)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.38 ([a8820fd](https://github.com/stacksjs/bun-query-builder/commit/a8820fd)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.36...v0.2.37)

## 🐛 Bug Fixes

- **migrations**: reset tables with foreign keys ([9e01697](https://github.com/stacksjs/bun-query-builder/commit/9e01697)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.2.37 ([a7a06e5](https://github.com/stacksjs/bun-query-builder/commit/a7a06e5)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.35...v0.2.36)

## ✨ Features

- **schema**: audit a live database against the models ([77b0bc1](https://github.com/stacksjs/bun-query-builder/commit/77b0bc1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.36 ([3236059](https://github.com/stacksjs/bun-query-builder/commit/3236059)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.34...v0.2.35)

## 🔧 Chores

- release v0.2.35 ([9696b86](https://github.com/stacksjs/bun-query-builder/commit/9696b86)) _(by Chris <chrisbreuer93@gmail.com>)_

## ⏪ Reverts

- **migrations**: keep schema.number() as integer ([3ba6dd2](https://github.com/stacksjs/bun-query-builder/commit/3ba6dd2)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.32...v0.2.33)

## 🐛 Bug Fixes

- **migrations**: honour schema.text() instead of collapsing it to varchar ([0f0c7a5](https://github.com/stacksjs/bun-query-builder/commit/0f0c7a5)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.33 ([cf0b020](https://github.com/stacksjs/bun-query-builder/commit/cf0b020)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.31...v0.2.32)

## ✨ Features

- **sql**: rewrite ? placeholders for Postgres, quoting-aware ([1d78313](https://github.com/stacksjs/bun-query-builder/commit/1d78313)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.32 ([f537efa](https://github.com/stacksjs/bun-query-builder/commit/f537efa)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.30...v0.2.31)

## ✨ Features

- **drivers**: render JSON access, date buckets and booleans per dialect ([a1110da](https://github.com/stacksjs/bun-query-builder/commit/a1110da)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.31 ([499f616](https://github.com/stacksjs/bun-query-builder/commit/499f616)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.29...v0.2.30)

## 🐛 Bug Fixes

- **sqlite**: bind $n placeholders by index, as Postgres does ([e02349f](https://github.com/stacksjs/bun-query-builder/commit/e02349f)) _(by Chris <chrisbreuer93@gmail.com>)_
- **ci**: pantry cannot resolve `latest`, so ask for ranges instead (#1099) ([0671de8](https://github.com/stacksjs/bun-query-builder/commit/0671de8)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1099](https://github.com/stacksjs/bun-query-builder/issues/1099), [#1099](https://github.com/stacksjs/bun-query-builder/issues/1099))
- **client**: the cursor predicate is a where term, not a second WHERE (#1090) (#1098) ([e568f9a](https://github.com/stacksjs/bun-query-builder/commit/e568f9a)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1090](https://github.com/stacksjs/bun-query-builder/issues/1090), [#1090](https://github.com/stacksjs/bun-query-builder/issues/1090), [#1098](https://github.com/stacksjs/bun-query-builder/issues/1098), [#1090](https://github.com/stacksjs/bun-query-builder/issues/1090), [#1098](https://github.com/stacksjs/bun-query-builder/issues/1098))

## 🔧 Chores

- release v0.2.30 ([208a42a](https://github.com/stacksjs/bun-query-builder/commit/208a42a)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update dependency typeorm to v1 (#1007) ([278786e](https://github.com/stacksjs/bun-query-builder/commit/278786e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#1007](https://github.com/stacksjs/bun-query-builder/issues/1007), [#1007](https://github.com/stacksjs/bun-query-builder/issues/1007))
- **deps**: bump actions/cache from 5.1.0 to 6.1.0 (#1081) ([6cf6b64](https://github.com/stacksjs/bun-query-builder/commit/6cf6b64)) _(by [dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>](https://github.com/dependabot[bot]))_ ([#1081](https://github.com/stacksjs/bun-query-builder/issues/1081), [#1081](https://github.com/stacksjs/bun-query-builder/issues/1081))

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.28...v0.2.29)

## 💥 Breaking Changes

- **client**: orWhere now groups, so an earlier where keeps applying (#1083) (#1088) ([6ff6e57](https://github.com/stacksjs/bun-query-builder/commit/6ff6e57)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1083](https://github.com/stacksjs/bun-query-builder/issues/1083), [#1088](https://github.com/stacksjs/bun-query-builder/issues/1088), [#1083](https://github.com/stacksjs/bun-query-builder/issues/1083), [#1088](https://github.com/stacksjs/bun-query-builder/issues/1088), [#1083](https://github.com/stacksjs/bun-query-builder/issues/1083))

## 🐛 Bug Fixes

- **seeder**: hand factories the faker they are written against ([493af0f](https://github.com/stacksjs/bun-query-builder/commit/493af0f)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrate**: do not wrap a migration that brackets its own transaction ([7bff7e6](https://github.com/stacksjs/bun-query-builder/commit/7bff7e6)) _(by Chris <chrisbreuer93@gmail.com>)_
- **ci**: renovate rejects unknown keys, so the disable never took effect (#1082) (#1089) ([93e8d69](https://github.com/stacksjs/bun-query-builder/commit/93e8d69)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1082](https://github.com/stacksjs/bun-query-builder/issues/1082), [#1082](https://github.com/stacksjs/bun-query-builder/issues/1082), [#1089](https://github.com/stacksjs/bun-query-builder/issues/1089), [#1082](https://github.com/stacksjs/bun-query-builder/issues/1082), [#1089](https://github.com/stacksjs/bun-query-builder/issues/1089))

## ✅ Tests

- make dialect assertions deterministic ([0542934](https://github.com/stacksjs/bun-query-builder/commit/0542934)) _(by Chris <chrisbreuer93@gmail.com>)_
- **types**: cover polymorphic relation inference ([197d2e5](https://github.com/stacksjs/bun-query-builder/commit/197d2e5)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.29 ([7dbc86d](https://github.com/stacksjs/bun-query-builder/commit/7dbc86d)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.27...v0.2.28)

## 🐛 Bug Fixes

- **types**: preserve nested validators and polymorphic relations ([e6ca208](https://github.com/stacksjs/bun-query-builder/commit/e6ca208)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.28 ([85b6f84](https://github.com/stacksjs/bun-query-builder/commit/85b6f84)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.26...v0.2.27)

## 🚀 Features

- **types**: preserve query result inference ([dc681d5](https://github.com/stacksjs/bun-query-builder/commit/dc681d5)) _(by Chris <chrisbreuer93@gmail.com>)_
- **types**: infer models from validation rules ([6fe83dd](https://github.com/stacksjs/bun-query-builder/commit/6fe83dd)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **client**: an empty list is a predicate, not the absence of one (#1087) ([68fd61c](https://github.com/stacksjs/bun-query-builder/commit/68fd61c)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1087](https://github.com/stacksjs/bun-query-builder/issues/1087), [#1087](https://github.com/stacksjs/bun-query-builder/issues/1087))
- **sqlite**: a nested query's bindings were being thrown away (#1085) ([10ace55](https://github.com/stacksjs/bun-query-builder/commit/10ace55)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1085](https://github.com/stacksjs/bun-query-builder/issues/1085), [#1085](https://github.com/stacksjs/bun-query-builder/issues/1085))
- **migrate**: create the ledger inside the lock, and stop the two bots racing (#1079) ([3813270](https://github.com/stacksjs/bun-query-builder/commit/3813270)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1079](https://github.com/stacksjs/bun-query-builder/issues/1079), [#1079](https://github.com/stacksjs/bun-query-builder/issues/1079))
- **deps**: main is red — kysely bumped past its adapter's peer range (#1078) ([daf9f3b](https://github.com/stacksjs/bun-query-builder/commit/daf9f3b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1078](https://github.com/stacksjs/bun-query-builder/issues/1078), [#1078](https://github.com/stacksjs/bun-query-builder/issues/1078))

## 🧹 Chores

- release v0.2.27 ([8853ad5](https://github.com/stacksjs/bun-query-builder/commit/8853ad5)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update dependency chalk to v6 (#1060) ([4d5c1a7](https://github.com/stacksjs/bun-query-builder/commit/4d5c1a7)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#1060](https://github.com/stacksjs/bun-query-builder/issues/1060), [#1060](https://github.com/stacksjs/bun-query-builder/issues/1060))
- **deps**: update actions/checkout action to v7 (#1053) ([5d37cae](https://github.com/stacksjs/bun-query-builder/commit/5d37cae)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#1053](https://github.com/stacksjs/bun-query-builder/issues/1053), [#1053](https://github.com/stacksjs/bun-query-builder/issues/1053))
- **deps**: update all non-major dependencies (#999) ([77fa3ce](https://github.com/stacksjs/bun-query-builder/commit/77fa3ce)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#999](https://github.com/stacksjs/bun-query-builder/issues/999), [#999](https://github.com/stacksjs/bun-query-builder/issues/999))

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.25...v0.2.26)

## 🐛 Bug Fixes

- **migrate**: apply each migration atomically, and one run at a time (#1076) ([7afcd4c](https://github.com/stacksjs/bun-query-builder/commit/7afcd4c)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1076](https://github.com/stacksjs/bun-query-builder/issues/1076), [#1076](https://github.com/stacksjs/bun-query-builder/issues/1076))
- **client**: honour the hooks a builder was constructed with (#1074) ([6a345ca](https://github.com/stacksjs/bun-query-builder/commit/6a345ca)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1074](https://github.com/stacksjs/bun-query-builder/issues/1074), [#1074](https://github.com/stacksjs/bun-query-builder/issues/1074))
- **orm**: an eager load that resolves nothing should say so (#1075) ([2bd3d49](https://github.com/stacksjs/bun-query-builder/commit/2bd3d49)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1075](https://github.com/stacksjs/bun-query-builder/issues/1075), [#1075](https://github.com/stacksjs/bun-query-builder/issues/1075))
- **client**: a builder's writes belong to the builder's own connection (#1065) ([bb30b75](https://github.com/stacksjs/bun-query-builder/commit/bb30b75)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1065](https://github.com/stacksjs/bun-query-builder/issues/1065), [#1065](https://github.com/stacksjs/bun-query-builder/issues/1065))
- **types**: config options should not require what the library already defaults (#1064) ([a9b0f6a](https://github.com/stacksjs/bun-query-builder/commit/a9b0f6a)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1064](https://github.com/stacksjs/bun-query-builder/issues/1064), [#1064](https://github.com/stacksjs/bun-query-builder/issues/1064))

## 📚 Documentation

- the write-path pages documented an API that does not exist (#1066) ([a05f5eb](https://github.com/stacksjs/bun-query-builder/commit/a05f5eb)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1066](https://github.com/stacksjs/bun-query-builder/issues/1066), [#1066](https://github.com/stacksjs/bun-query-builder/issues/1066))

## 🧪 Tests

- **pg**: make the Postgres-gated tests actually run in CI (#1077) ([8d04b85](https://github.com/stacksjs/bun-query-builder/commit/8d04b85)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1077](https://github.com/stacksjs/bun-query-builder/issues/1077), [#1077](https://github.com/stacksjs/bun-query-builder/issues/1077))
- **docs**: check the docs against the code, and fix what that found (#1073) ([ea16f35](https://github.com/stacksjs/bun-query-builder/commit/ea16f35)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1073](https://github.com/stacksjs/bun-query-builder/issues/1073), [#1073](https://github.com/stacksjs/bun-query-builder/issues/1073))

## 🧹 Chores

- release v0.2.26 ([13afd02](https://github.com/stacksjs/bun-query-builder/commit/13afd02)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.24...v0.2.25)

## 🐛 Bug Fixes

- **migrations**: an `i` flag turned a digit rule into a word-splitter ([4d0beb2](https://github.com/stacksjs/bun-query-builder/commit/4d0beb2)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.25 ([d623e49](https://github.com/stacksjs/bun-query-builder/commit/d623e49)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.23...v0.2.24)

## 🐛 Bug Fixes

- **client**: IN takes a list on updates and deletes, not one placeholder ([e4b6182](https://github.com/stacksjs/bun-query-builder/commit/e4b6182)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.24 ([6fec147](https://github.com/stacksjs/bun-query-builder/commit/6fec147)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.22...v0.2.23)

## 🚀 Features

- **client**: whereNull and whereNotNull on updates and deletes ([7126503](https://github.com/stacksjs/bun-query-builder/commit/7126503)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.23 ([4992598](https://github.com/stacksjs/bun-query-builder/commit/4992598)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.20...v0.2.21)

## 🐛 Bug Fixes

- **migrations**: a declared foreign key column keeps its relation's onDelete ([04c0e5c](https://github.com/stacksjs/bun-query-builder/commit/04c0e5c)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.21 ([83fd66e](https://github.com/stacksjs/bun-query-builder/commit/83fd66e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.19...v0.2.20)

## 🐛 Bug Fixes

- **migrations**: replace foreign keys with static DDL ([02b383d](https://github.com/stacksjs/bun-query-builder/commit/02b383d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.20 ([6d59291](https://github.com/stacksjs/bun-query-builder/commit/6d59291)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.17...v0.2.18)

## 🐛 Bug Fixes

- **migrations**: replace a foreign key rather than adding a second one ([d24021e](https://github.com/stacksjs/bun-query-builder/commit/d24021e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.18 ([2c6bcd7](https://github.com/stacksjs/bun-query-builder/commit/2c6bcd7)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.16...v0.2.17)

## 🐛 Bug Fixes

- **mysql**: preserve physical types during introspection ([c49f3d8](https://github.com/stacksjs/bun-query-builder/commit/c49f3d8)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.17 ([3df9954](https://github.com/stacksjs/bun-query-builder/commit/3df9954)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.15...v0.2.16)

## 🐛 Bug Fixes

- **migrations**: align foreign key storage types ([e4b6d89](https://github.com/stacksjs/bun-query-builder/commit/e4b6d89)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.16 ([882273f](https://github.com/stacksjs/bun-query-builder/commit/882273f)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.14...v0.2.15)

## 🐛 Bug Fixes

- **migrations**: preserve live-only indexes ([349a165](https://github.com/stacksjs/bun-query-builder/commit/349a165)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.15 ([f69aad2](https://github.com/stacksjs/bun-query-builder/commit/f69aad2)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.13...v0.2.14)

## 🐛 Bug Fixes

- **mysql**: preserve indexable bounded strings ([ff67f98](https://github.com/stacksjs/bun-query-builder/commit/ff67f98)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.14 ([83b2c29](https://github.com/stacksjs/bun-query-builder/commit/83b2c29)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.12...v0.2.13)

## 🐛 Bug Fixes

- **mysql**: render large-object defaults as expressions ([8894d60](https://github.com/stacksjs/bun-query-builder/commit/8894d60)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.13 ([c83a8b6](https://github.com/stacksjs/bun-query-builder/commit/c83a8b6)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.11...v0.2.12)

## 🐛 Bug Fixes

- **release**: build package before publish ([1a41528](https://github.com/stacksjs/bun-query-builder/commit/1a41528)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.12 ([568fb37](https://github.com/stacksjs/bun-query-builder/commit/568fb37)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.10...v0.2.11)

## 🐛 Bug Fixes

- **migrations**: allow lossless type widening ([1faf430](https://github.com/stacksjs/bun-query-builder/commit/1faf430)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.11 ([653db6e](https://github.com/stacksjs/bun-query-builder/commit/653db6e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.9...v0.2.10)

## 🐛 Bug Fixes

- **vitess**: pin topology in migration plans ([24d0e8c](https://github.com/stacksjs/bun-query-builder/commit/24d0e8c)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.10 ([98c9b6d](https://github.com/stacksjs/bun-query-builder/commit/98c9b6d)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.8...v0.2.9)

## 🐛 Bug Fixes

- **migrations**: preserve validated text widths ([22b4b40](https://github.com/stacksjs/bun-query-builder/commit/22b4b40)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.9 ([e839836](https://github.com/stacksjs/bun-query-builder/commit/e839836)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.7...v0.2.8)

## 🚀 Features

- **migrations**: support configured corpus directories ([bd46bf5](https://github.com/stacksjs/bun-query-builder/commit/bd46bf5)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.8 ([93ffaaa](https://github.com/stacksjs/bun-query-builder/commit/93ffaaa)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.6...v0.2.7)

## 🚀 Features

- **vitess**: support unsharded keyspaces ([a6f1018](https://github.com/stacksjs/bun-query-builder/commit/a6f1018)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- restore query builder typecheck ([8c2c3fb](https://github.com/stacksjs/bun-query-builder/commit/8c2c3fb)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.7 ([54ca195](https://github.com/stacksjs/bun-query-builder/commit/54ca195)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.5...v0.2.6)

## 🚀 Features

- **dialect**: add vitess as a MySQL-family dialect ([9f67210](https://github.com/stacksjs/bun-query-builder/commit/9f67210)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.6 ([d1e94f7](https://github.com/stacksjs/bun-query-builder/commit/d1e94f7)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.4...v0.2.5)

## 🐛 Bug Fixes

- **migrations**: keep index names inside the identifier limit ([ea6df0b](https://github.com/stacksjs/bun-query-builder/commit/ea6df0b)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.5 ([92ae68e](https://github.com/stacksjs/bun-query-builder/commit/92ae68e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.3...v0.2.4)

## 🐛 Bug Fixes

- **postgres**: drop a column's default before changing its type ([aac6a87](https://github.com/stacksjs/bun-query-builder/commit/aac6a87)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.4 ([200ce30](https://github.com/stacksjs/bun-query-builder/commit/200ce30)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.2.2...v0.2.3)

## 🐛 Bug Fixes

- **migrations**: never constrain a polymorphic column in a declared pivot ([fb780e8](https://github.com/stacksjs/bun-query-builder/commit/fb780e8)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.3 ([8ca8738](https://github.com/stacksjs/bun-query-builder/commit/8ca8738)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.63...v0.2.0)

## 🚀 Features

- **cli**: expose the rollback options that had no flags ([6df5037](https://github.com/stacksjs/bun-query-builder/commit/6df5037)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **fresh**: keep hand-written migrations when clearing generated ones ([cc81c44](https://github.com/stacksjs/bun-query-builder/commit/cc81c44)) _(by Chris <chrisbreuer93@gmail.com>)_
- **seed**: run a seeder by its class name, and order seeders deterministically ([a2272b5](https://github.com/stacksjs/bun-query-builder/commit/a2272b5)) _(by Chris <chrisbreuer93@gmail.com>)_
- **schema**: name a table the same way in every layer ([ac0292d](https://github.com/stacksjs/bun-query-builder/commit/ac0292d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **loader**: read nested models, skip barrels, and read in a stable order ([602ebf1](https://github.com/stacksjs/bun-query-builder/commit/602ebf1)) _(by Chris <chrisbreuer93@gmail.com>)_
- **cli**: stop overriding the configured dialect with a hardcoded default ([bc7ee46](https://github.com/stacksjs/bun-query-builder/commit/bc7ee46)) _(by Chris <chrisbreuer93@gmail.com>)_
- **introspect**: keep timestamptz distinct from datetime ([87c3d91](https://github.com/stacksjs/bun-query-builder/commit/87c3d91)) _(by Chris <chrisbreuer93@gmail.com>)_
- **sql**: split statements without breaking on quotes or trailing comments ([8fe6b07](https://github.com/stacksjs/bun-query-builder/commit/8fe6b07)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrate**: resolve the workspace the same way every other command does ([a4ddb2c](https://github.com/stacksjs/bun-query-builder/commit/a4ddb2c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **cli**: look up the configured database, not DB_NAME  ([a590408](https://github.com/stacksjs/bun-query-builder/commit/a590408)) _(by  < 'test'>)_
- **status**: report what the ledger says, on every dialect ([b4062d4](https://github.com/stacksjs/bun-query-builder/commit/b4062d4)) _(by Chris <chrisbreuer93@gmail.com>)_
- **rollback**: stop deleting the migration file, and fix the delete placeholder ([a1ec572](https://github.com/stacksjs/bun-query-builder/commit/a1ec572)) _(by Chris <chrisbreuer93@gmail.com>)_
- **rollback**: invert ADD CONSTRAINT as a constraint, not as a column ([a9cf7a1](https://github.com/stacksjs/bun-query-builder/commit/a9cf7a1)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrate**: keep generated migrations instead of deleting them after running ([2f9d0fb](https://github.com/stacksjs/bun-query-builder/commit/2f9d0fb)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrations**: give every model change its own durable migration file ([c35a7a1](https://github.com/stacksjs/bun-query-builder/commit/c35a7a1)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrate**: never delete a migration a person wrote, and make --apply apply ([e5cb114](https://github.com/stacksjs/bun-query-builder/commit/e5cb114)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrations**: stop the diff proposing schema it never created ([094696f](https://github.com/stacksjs/bun-query-builder/commit/094696f)) _(by Chris <chrisbreuer93@gmail.com>)_

## ♻️ Code Refactoring

- **orm**: delegate the table-name convention instead of repeating it ([553e430](https://github.com/stacksjs/bun-query-builder/commit/553e430)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.0 ([664c557](https://github.com/stacksjs/bun-query-builder/commit/664c557)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _ < 'test'>_
- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.62...v0.1.63)

## 🐛 Bug Fixes

- **config**: stop getConfig() overwriting programmatic config with defaults ([c131f10](https://github.com/stacksjs/bun-query-builder/commit/c131f10)) _(by Chris <chrisbreuer93@gmail.com>)_
- **config**: share precedence state across inlined copies of the module ([e5c464d](https://github.com/stacksjs/bun-query-builder/commit/e5c464d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **db**: repair setSqlInstance() against the connection-signature cache ([c257ba1](https://github.com/stacksjs/bun-query-builder/commit/c257ba1)) _(by Chris <chrisbreuer93@gmail.com>)_
- **config**: keep env-var support while filtering explicit keys ([5145005](https://github.com/stacksjs/bun-query-builder/commit/5145005)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.61...v0.1.62)

## 🐛 Bug Fixes

- **migrate**: read the config file before resolving the snapshot path ([a5e9df0](https://github.com/stacksjs/bun-query-builder/commit/a5e9df0)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.62 ([d944ff6](https://github.com/stacksjs/bun-query-builder/commit/d944ff6)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.60...v0.1.61)

## 🚀 Features

- **migrate**: make the model snapshot directory configurable ([98d2d82](https://github.com/stacksjs/bun-query-builder/commit/98d2d82)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.61 ([7c47a39](https://github.com/stacksjs/bun-query-builder/commit/7c47a39)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.59...v0.1.60)

## 🚀 Features

- **relations**: add an 'inflect' singularization strategy ([832e644](https://github.com/stacksjs/bun-query-builder/commit/832e644)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **build**: stop injecting a top-level await into the published entry ([074ac24](https://github.com/stacksjs/bun-query-builder/commit/074ac24)) _(by Chris <chrisbreuer93@gmail.com>)_
- **client**: guard savepoint() on inTransaction, not on the connection shape ([791f632](https://github.com/stacksjs/bun-query-builder/commit/791f632)) _(by Chris <chrisbreuer93@gmail.com>)_
- **client**: shrink the query cache on setMaxSize and center backoff jitter ([5909f1d](https://github.com/stacksjs/bun-query-builder/commit/5909f1d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **cli**: fall back to the configured dialect before defaulting to postgres ([81e6b40](https://github.com/stacksjs/bun-query-builder/commit/81e6b40)) _(by Chris <chrisbreuer93@gmail.com>)_
- **db**: resolve sqlite:// URLs to a filesystem path ([656b095](https://github.com/stacksjs/bun-query-builder/commit/656b095)) _(by Chris <chrisbreuer93@gmail.com>)_
- **orm**: use snake_case column names on every path that reaches SQL ([a1b04d6](https://github.com/stacksjs/bun-query-builder/commit/a1b04d6)) _(by Chris <chrisbreuer93@gmail.com>)_

## ⚡ Performance Improvements

- **orm**: load eager relations concurrently and dedupe their IN lists ([cbb7160](https://github.com/stacksjs/bun-query-builder/commit/cbb7160)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.60 ([a96ba4c](https://github.com/stacksjs/bun-query-builder/commit/a96ba4c)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.58...v0.1.59)

## 🐛 Bug Fixes

- **orm**: allow belongsTo foreign keys in create/update payloads ([b6ca32a](https://github.com/stacksjs/bun-query-builder/commit/b6ca32a)) _(by Chris <chrisbreuer93@gmail.com>)_
- **types**: bring inference utilities to parity with the ORM column model ([687351d](https://github.com/stacksjs/bun-query-builder/commit/687351d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **orm**: let declared attributes win over trait and belongsTo system columns ([b2f2006](https://github.com/stacksjs/bun-query-builder/commit/b2f2006)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.59 ([5be907d](https://github.com/stacksjs/bun-query-builder/commit/5be907d)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.57...v0.1.58)

## 🐛 Bug Fixes

- **orm**: include belongsTo foreign keys in ModelAttributes and ColumnName ([b5b1581](https://github.com/stacksjs/bun-query-builder/commit/b5b1581)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- link the community as stacksjs.com/discord ([57e7bb7](https://github.com/stacksjs/bun-query-builder/commit/57e7bb7)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.58 ([f48ec3a](https://github.com/stacksjs/bun-query-builder/commit/f48ec3a)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.56...v0.1.57)

## ♻️ Code Refactoring

- **db**: export createConnectionString for direct unit coverage ([b67137e](https://github.com/stacksjs/bun-query-builder/commit/b67137e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧪 Tests

- **db**: pin DB_* env preference in createConnectionString ([098068e](https://github.com/stacksjs/bun-query-builder/commit/098068e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.57 ([dd0abf0](https://github.com/stacksjs/bun-query-builder/commit/dd0abf0)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.55...v0.1.56)

## 🐛 Bug Fixes

- **migrations**: preserve unchanged snapshots ([2e42b45](https://github.com/stacksjs/bun-query-builder/commit/2e42b45)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.56 ([66ff83b](https://github.com/stacksjs/bun-query-builder/commit/66ff83b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.54...v0.1.55)

## 🐛 Bug Fixes

- **migrations**: honor explicit model column types ([f604e07](https://github.com/stacksjs/bun-query-builder/commit/f604e07)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.55 ([24ae916](https://github.com/stacksjs/bun-query-builder/commit/24ae916)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.53...v0.1.54)

## 🐛 Bug Fixes

- let custom migration writers advance snapshots ([1accfa6](https://github.com/stacksjs/bun-query-builder/commit/1accfa6)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.54 ([522bcf6](https://github.com/stacksjs/bun-query-builder/commit/522bcf6)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.52...v0.1.53)

## 🐛 Bug Fixes

- keep unsafe queries inside transactions ([dcbc06e](https://github.com/stacksjs/bun-query-builder/commit/dcbc06e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.53 ([008729e](https://github.com/stacksjs/bun-query-builder/commit/008729e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.51...v0.1.52)

## 🐛 Bug Fixes

- **migrations**: keep incremental models in create files ([fb9a3cb](https://github.com/stacksjs/bun-query-builder/commit/fb9a3cb)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.52 ([bc31a34](https://github.com/stacksjs/bun-query-builder/commit/bc31a34)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.50...v0.1.51)

## 🐛 Bug Fixes

- **migrations**: inline model schema constraints ([ceb94ba](https://github.com/stacksjs/bun-query-builder/commit/ceb94ba)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧪 Tests

- **query-builder**: isolate postgres json assertion ([21c0e89](https://github.com/stacksjs/bun-query-builder/commit/21c0e89)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.51 ([2def07a](https://github.com/stacksjs/bun-query-builder/commit/2def07a)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.49...v0.1.50)

## 🐛 Bug Fixes

- **pkg**: drop sideEffects:false, it broke the published dist ([3c90005](https://github.com/stacksjs/bun-query-builder/commit/3c90005)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.50 ([18ba1e0](https://github.com/stacksjs/bun-query-builder/commit/18ba1e0)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.48...v0.1.49)

## 🐛 Bug Fixes

- **sqlite**: return rows for INSERT/UPDATE/DELETE ... RETURNING ([189792c](https://github.com/stacksjs/bun-query-builder/commit/189792c)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.49 ([35689d8](https://github.com/stacksjs/bun-query-builder/commit/35689d8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: declare bun ^1.3.14 in deps.yaml ([c6084b5](https://github.com/stacksjs/bun-query-builder/commit/c6084b5)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.47...v0.1.48)

## 🧹 Chores

- release v0.1.48 ([bfd4757](https://github.com/stacksjs/bun-query-builder/commit/bfd4757)) _(by Chris <chrisbreuer93@gmail.com>)_
- **pkg**: publint clean — sideEffects:false + executable bin shebang ([c7c2d2c](https://github.com/stacksjs/bun-query-builder/commit/c7c2d2c)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.46...v0.1.47)

## 🐛 Bug Fixes

- **types**: allow SQLite-only database config ([9e99f6a](https://github.com/stacksjs/bun-query-builder/commit/9e99f6a)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.47 ([1b89218](https://github.com/stacksjs/bun-query-builder/commit/1b89218)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.45...v0.1.46)

## 🐛 Bug Fixes

- **scripts**: use Bun package runner ([44bdd1d](https://github.com/stacksjs/bun-query-builder/commit/44bdd1d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.46 ([930eaf8](https://github.com/stacksjs/bun-query-builder/commit/930eaf8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: upgrade better-dx ([59eda1d](https://github.com/stacksjs/bun-query-builder/commit/59eda1d)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.44...v0.1.45)

## 🐛 Bug Fixes

- improve TypeScript 7 model inference ([04af79b](https://github.com/stacksjs/bun-query-builder/commit/04af79b)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📦 Build System

- trust dtsx for inline declarations ([59a7c58](https://github.com/stacksjs/bun-query-builder/commit/59a7c58)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🤖 Continuous Integration

- skip benchmark install scripts when publishing ([8e517fe](https://github.com/stacksjs/bun-query-builder/commit/8e517fe)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.45 ([95ae878](https://github.com/stacksjs/bun-query-builder/commit/95ae878)) _(by Chris <chrisbreuer93@gmail.com>)_
- upgrade to TypeScript 7 ([d42bc0a](https://github.com/stacksjs/bun-query-builder/commit/d42bc0a)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.43...v0.1.44)

## 🤖 Continuous Integration

- **release**: install with --ignore-scripts ([858df3e](https://github.com/stacksjs/bun-query-builder/commit/858df3e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.44 ([23ff75f](https://github.com/stacksjs/bun-query-builder/commit/23ff75f)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.42...v0.1.43)

## 🚀 Features

- **db**: TLS connection support via ssl flag / DB_SSL ([0a49782](https://github.com/stacksjs/bun-query-builder/commit/0a49782)) _(by Chris <chrisbreuer93@gmail.com>)_
- **schema**: emit varchar(n) from column .max(n) ([69679fd](https://github.com/stacksjs/bun-query-builder/commit/69679fd)) _(by Chris <chrisbreuer93@gmail.com>)_
- **dialect**: route SingleStore through MySQL paths in DB tooling ([cbfe25f](https://github.com/stacksjs/bun-query-builder/commit/cbfe25f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **dialect**: add SingleStore support ([8096ac7](https://github.com/stacksjs/bun-query-builder/commit/8096ac7)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **sqlite**: only coerce numeric _id columns to INTEGER, respect declared string ids ([86d8b0d](https://github.com/stacksjs/bun-query-builder/commit/86d8b0d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **db**: don't discard a SQL statement preceded by leading comments ([9d53d81](https://github.com/stacksjs/bun-query-builder/commit/9d53d81)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **postgres**: table-qualify enum type names to prevent collisions ([c30e49f](https://github.com/stacksjs/bun-query-builder/commit/c30e49f)) _(by Chris <chrisbreuer93@gmail.com>)_
- **sqlite**: bootstrap pragmas on every library-opened connection ([bf42691](https://github.com/stacksjs/bun-query-builder/commit/bf42691)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.43 ([1d260a8](https://github.com/stacksjs/bun-query-builder/commit/1d260a8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **release**: publish via CI tag push instead of local bun publish ([bb52ab5](https://github.com/stacksjs/bun-query-builder/commit/bb52ab5)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.37 ([8568dab](https://github.com/stacksjs/bun-query-builder/commit/8568dab)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.40...v0.1.41)

## 🐛 Bug Fixes

- **orm**: persist belongsTo-implied FK columns on create and update ([a42436c](https://github.com/stacksjs/bun-query-builder/commit/a42436c)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.41 ([c7263bd](https://github.com/stacksjs/bun-query-builder/commit/c7263bd)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.39...v0.1.40)

## 🐛 Bug Fixes

- **orm**: stop silently dropping multi-word attributes on create/update ([575cda6](https://github.com/stacksjs/bun-query-builder/commit/575cda6)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.40 ([41837f1](https://github.com/stacksjs/bun-query-builder/commit/41837f1)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.38...v0.1.39)

## 🐛 Bug Fixes

- **migrations**: keep committed migration files when resetDatabase has no models to regenerate from ([a9ecc63](https://github.com/stacksjs/bun-query-builder/commit/a9ecc63)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.39 ([50104ac](https://github.com/stacksjs/bun-query-builder/commit/50104ac)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.37...v0.1.38)

## 🚀 Features

- **migrations**: self-heal by diffing against the live database schema ([f71da25](https://github.com/stacksjs/bun-query-builder/commit/f71da25)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrations**: data-preserving renames, SQLite table rebuild, structured ops ([75495ea](https://github.com/stacksjs/bun-query-builder/commit/75495ea)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧪 Tests

- **migrations**: cover renames, SQLite rebuild, self-heal, and no-churn ([77a0a66](https://github.com/stacksjs/bun-query-builder/commit/77a0a66)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.38 ([43b4b65](https://github.com/stacksjs/bun-query-builder/commit/43b4b65)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.35 ([39240f1](https://github.com/stacksjs/bun-query-builder/commit/39240f1)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.36...v0.1.37)

## 🚀 Features

- **orm**: hasManyThrough / hasOneThrough eager loading on the model layer ([b9efdbf](https://github.com/stacksjs/bun-query-builder/commit/b9efdbf)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.37 ([e28b266](https://github.com/stacksjs/bun-query-builder/commit/e28b266)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.35...v0.1.36)

## 🐛 Bug Fixes

- **client**: toParams() returned garbage instead of the bound params ([b48721f](https://github.com/stacksjs/bun-query-builder/commit/b48721f)) _(by Chris <chrisbreuer93@gmail.com>)_
- selectFromSub() produced [object Promise] SQL and dropped subquery params ([a8bb7dc](https://github.com/stacksjs/bun-query-builder/commit/a8bb7dc)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.36 ([91298a5](https://github.com/stacksjs/bun-query-builder/commit/91298a5)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.34...v0.1.35)

## 🐛 Bug Fixes

- transactions were completely broken on sqlite; honor builder connection; support nesting ([a40e961](https://github.com/stacksjs/bun-query-builder/commit/a40e961)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.35 ([939a93c](https://github.com/stacksjs/bun-query-builder/commit/939a93c)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.33...v0.1.34)

## 🐛 Bug Fixes

- **config**: getConfig() now applies the loaded config file + env to the live singleton ([292fe37](https://github.com/stacksjs/bun-query-builder/commit/292fe37)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.34 ([a9bf77b](https://github.com/stacksjs/bun-query-builder/commit/a9bf77b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.32...v0.1.33)

## 🐛 Bug Fixes

- chained where double-WHERE, chunk() infinite loop, cursorPaginate() row-skip ([4c20d43](https://github.com/stacksjs/bun-query-builder/commit/4c20d43)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.33 ([1ae0325](https://github.com/stacksjs/bun-query-builder/commit/1ae0325)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.31...v0.1.32)

## 🐛 Bug Fixes

- *Raw fragments broken on real drivers, returning() missing row methods, distinct().select() drops DISTINCT ([01f8d9a](https://github.com/stacksjs/bun-query-builder/commit/01f8d9a)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.32 ([c7e680e](https://github.com/stacksjs/bun-query-builder/commit/c7e680e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.30...v0.1.31)

## 🐛 Bug Fixes

- .with() eager loading broken on real drivers; implement constraint callbacks; perf hoists ([58f2bbb](https://github.com/stacksjs/bun-query-builder/commit/58f2bbb)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.31 ([69328f4](https://github.com/stacksjs/bun-query-builder/commit/69328f4)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.29...v0.1.30)

## ⚡ Performance Improvements

- 4.7x faster query building; fix dynamic whereX on real DBs + whereHas callback escaping ([ee54eea](https://github.com/stacksjs/bun-query-builder/commit/ee54eea)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.30 ([0ed8333](https://github.com/stacksjs/bun-query-builder/commit/0ed8333)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.28...v0.1.29)

## 🐛 Bug Fixes

- result-shape typing for pluck/value/select/min/max & friends; MAX(text) no longer NaN ([b9c94cb](https://github.com/stacksjs/bun-query-builder/commit/b9c94cb)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.29 ([90ef3e1](https://github.com/stacksjs/bun-query-builder/commit/90ef3e1)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.27...v0.1.28)

## 🐛 Bug Fixes

- persist fill()/update() changes, param-aware cache keys, pk-aware types; add extensive type-usage suite ([d7c3a16](https://github.com/stacksjs/bun-query-builder/commit/d7c3a16)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.28 ([5b7f2c9](https://github.com/stacksjs/bun-query-builder/commit/5b7f2c9)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.26...v0.1.27)

## 🚀 Features

- narrow relation typing end-to-end, harden SQL boundaries, true LRU cache ([3827868](https://github.com/stacksjs/bun-query-builder/commit/3827868)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **db**: prefer DB_* env in createConnectionString ([4b92f81](https://github.com/stacksjs/bun-query-builder/commit/4b92f81)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.27 ([a158c8e](https://github.com/stacksjs/bun-query-builder/commit/a158c8e)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.33 ([b9cde8c](https://github.com/stacksjs/bun-query-builder/commit/b9cde8c)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.25...v0.1.26)

## 🚀 Features

- **client**: snapshot-consistent paginate({ tx }) (#1051) ([d836ca1](https://github.com/stacksjs/bun-query-builder/commit/d836ca1)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1051](https://github.com/stacksjs/bun-query-builder/issues/1051), [#1051](https://github.com/stacksjs/bun-query-builder/issues/1051))
- **client**: generalized window functions (#1050) ([0974c06](https://github.com/stacksjs/bun-query-builder/commit/0974c06)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1050](https://github.com/stacksjs/bun-query-builder/issues/1050), [#1050](https://github.com/stacksjs/bun-query-builder/issues/1050))
- **client**: INTERSECT / EXCEPT set operators (#1049) ([6a8b4f4](https://github.com/stacksjs/bun-query-builder/commit/6a8b4f4)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1049](https://github.com/stacksjs/bun-query-builder/issues/1049), [#1049](https://github.com/stacksjs/bun-query-builder/issues/1049))
- **migrate**: reversible rollback — derive and run down DDL (#1048) ([edb2f6c](https://github.com/stacksjs/bun-query-builder/commit/edb2f6c)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1048](https://github.com/stacksjs/bun-query-builder/issues/1048), [#1048](https://github.com/stacksjs/bun-query-builder/issues/1048))
- **introspect**: reverse-introspect a live DB into defineModel() source (#1047) ([70ea4ff](https://github.com/stacksjs/bun-query-builder/commit/70ea4ff)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1047](https://github.com/stacksjs/bun-query-builder/issues/1047), [#1047](https://github.com/stacksjs/bun-query-builder/issues/1047))
- **client**: withSum/withAvg/withMax/withMin relation aggregates (#1046) ([0d6b1f5](https://github.com/stacksjs/bun-query-builder/commit/0d6b1f5)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1046](https://github.com/stacksjs/bun-query-builder/issues/1046), [#1046](https://github.com/stacksjs/bun-query-builder/issues/1046))
- **hooks**: slow-query threshold/onSlowQuery + populate params on hook events (#1045) ([71d0d9e](https://github.com/stacksjs/bun-query-builder/commit/71d0d9e)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1045](https://github.com/stacksjs/bun-query-builder/issues/1045), [#1045](https://github.com/stacksjs/bun-query-builder/issues/1045))
- **config**: expose connection-pool tuning via DatabaseConfig.pool (#1014) ([d91259a](https://github.com/stacksjs/bun-query-builder/commit/d91259a)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1014](https://github.com/stacksjs/bun-query-builder/issues/1014), [#1014](https://github.com/stacksjs/bun-query-builder/issues/1014))

## 🐛 Bug Fixes

- **client**: rebuild upsert/insertOrIgnore/insertGetId/updateOrInsert with explicit SQL (#1052) ([2d33f86](https://github.com/stacksjs/bun-query-builder/commit/2d33f86)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1052](https://github.com/stacksjs/bun-query-builder/issues/1052), [#1052](https://github.com/stacksjs/bun-query-builder/issues/1052))
- **config**: store config on a globalThis singleton to harden against bundler splits (#1043) ([014a86d](https://github.com/stacksjs/bun-query-builder/commit/014a86d)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1043](https://github.com/stacksjs/bun-query-builder/issues/1043), [#1043](https://github.com/stacksjs/bun-query-builder/issues/1043))
- **db**: connection cache keys on full connection signature (#1041) ([c5d4457](https://github.com/stacksjs/bun-query-builder/commit/c5d4457)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1041](https://github.com/stacksjs/bun-query-builder/issues/1041), [#1041](https://github.com/stacksjs/bun-query-builder/issues/1041))
- **db**: stop installing a process-wide unhandledRejection handler (#1040) ([83854a3](https://github.com/stacksjs/bun-query-builder/commit/83854a3)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1040](https://github.com/stacksjs/bun-query-builder/issues/1040), [#1040](https://github.com/stacksjs/bun-query-builder/issues/1040))
- **migrations**: diff detects foreign-key reference changes (#1037) ([04e2629](https://github.com/stacksjs/bun-query-builder/commit/04e2629)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1037](https://github.com/stacksjs/bun-query-builder/issues/1037), [#1037](https://github.com/stacksjs/bun-query-builder/issues/1037))
- **orm**: belongsToMany SELECT aliases related columns to avoid pivot collision (#1036) ([44daffd](https://github.com/stacksjs/bun-query-builder/commit/44daffd)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1036](https://github.com/stacksjs/bun-query-builder/issues/1036), [#1036](https://github.com/stacksjs/bun-query-builder/issues/1036))
- upsert no-mergeColumns -> DO NOTHING/INSERT IGNORE; make lazy bunSql callable (#1035) ([a4e1011](https://github.com/stacksjs/bun-query-builder/commit/a4e1011)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1035](https://github.com/stacksjs/bun-query-builder/issues/1035), [#1035](https://github.com/stacksjs/bun-query-builder/issues/1035))
- **client**: chained having() joins with AND, not a second HAVING (#1034) ([b21dd32](https://github.com/stacksjs/bun-query-builder/commit/b21dd32)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1034](https://github.com/stacksjs/bun-query-builder/issues/1034), [#1034](https://github.com/stacksjs/bun-query-builder/issues/1034))
- **client**: quote identifiers on single-row INSERT + createMany (#1033) ([41d569e](https://github.com/stacksjs/bun-query-builder/commit/41d569e)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1033](https://github.com/stacksjs/bun-query-builder/issues/1033), [#1033](https://github.com/stacksjs/bun-query-builder/issues/1033))
- **orm**: honor timestampable/softDeletable trait aliases at runtime (#1031) ([f3250ab](https://github.com/stacksjs/bun-query-builder/commit/f3250ab)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1031](https://github.com/stacksjs/bun-query-builder/issues/1031), [#1031](https://github.com/stacksjs/bun-query-builder/issues/1031))
- **client**: splice JOINs before WHERE/trailing clauses + invalidate built (#1030) ([060f58c](https://github.com/stacksjs/bun-query-builder/commit/060f58c)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1030](https://github.com/stacksjs/bun-query-builder/issues/1030), [#1030](https://github.com/stacksjs/bun-query-builder/issues/1030))
- **client**: union/unionAll merge the other side's params + renumber placeholders (#1029) ([bf77dce](https://github.com/stacksjs/bun-query-builder/commit/bf77dce)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1029](https://github.com/stacksjs/bun-query-builder/issues/1029), [#1029](https://github.com/stacksjs/bun-query-builder/issues/1029))
- **client**: LIKE/ILIKE family pushes its pattern + dialect-aware placeholder (#1028) ([256a074](https://github.com/stacksjs/bun-query-builder/commit/256a074)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1028](https://github.com/stacksjs/bun-query-builder/issues/1028), [#1028](https://github.com/stacksjs/bun-query-builder/issues/1028))
- **client**: whereBetween/whereNotBetween use dialect-aware placeholders (#1027) ([fd52e92](https://github.com/stacksjs/bun-query-builder/commit/fd52e92)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1027](https://github.com/stacksjs/bun-query-builder/issues/1027), [#1027](https://github.com/stacksjs/bun-query-builder/issues/1027))
- **client**: make whereJsonContains dialect-aware + honor jsonContainsMode (#1026) ([ad05ba7](https://github.com/stacksjs/bun-query-builder/commit/ad05ba7)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1026](https://github.com/stacksjs/bun-query-builder/issues/1026), [#1026](https://github.com/stacksjs/bun-query-builder/issues/1026))
- **orm**: create()/save() persists explicitly-set non-fillable columns (#1025) ([955ef72](https://github.com/stacksjs/bun-query-builder/commit/955ef72)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1025](https://github.com/stacksjs/bun-query-builder/issues/1025), [#1025](https://github.com/stacksjs/bun-query-builder/issues/1025))
- **orm**: soft deletes now filter reads + add withTrashed/onlyTrashed/restore (#1024) ([d016b46](https://github.com/stacksjs/bun-query-builder/commit/d016b46)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1024](https://github.com/stacksjs/bun-query-builder/issues/1024), [#1024](https://github.com/stacksjs/bun-query-builder/issues/1024))
- **client**: unwrap SQL fragments in select()/addSelect() instead of [object Object] (#1016) ([b9e2e69](https://github.com/stacksjs/bun-query-builder/commit/b9e2e69)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1016](https://github.com/stacksjs/bun-query-builder/issues/1016), [#1016](https://github.com/stacksjs/bun-query-builder/issues/1016))
- **migrations**: accept object-form belongsTo/hasMany/hasOne in the generator (#1023) ([0b455b2](https://github.com/stacksjs/bun-query-builder/commit/0b455b2)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1023](https://github.com/stacksjs/bun-query-builder/issues/1023), [#1023](https://github.com/stacksjs/bun-query-builder/issues/1023))

## ♻️ Code Refactoring

- type the driver boundary with DriverConnection/DriverQuery (#1044) ([8efb4ba](https://github.com/stacksjs/bun-query-builder/commit/8efb4ba)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1044](https://github.com/stacksjs/bun-query-builder/issues/1044), [#1044](https://github.com/stacksjs/bun-query-builder/issues/1044))
- dedupe relation normalization into src/relation-utils (#1042) ([4051a01](https://github.com/stacksjs/bun-query-builder/commit/4051a01)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1042](https://github.com/stacksjs/bun-query-builder/issues/1042), [#1042](https://github.com/stacksjs/bun-query-builder/issues/1042))
- **db**: remove dead sql.catch handler in getBunSql (#1039) ([4bbb15a](https://github.com/stacksjs/bun-query-builder/commit/4bbb15a)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1039](https://github.com/stacksjs/bun-query-builder/issues/1039), [#1039](https://github.com/stacksjs/bun-query-builder/issues/1039))

## 🧪 Tests

- add live-Postgres execution integration coverage (#1038) ([89e9bc6](https://github.com/stacksjs/bun-query-builder/commit/89e9bc6)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1038](https://github.com/stacksjs/bun-query-builder/issues/1038), [#1038](https://github.com/stacksjs/bun-query-builder/issues/1038))
- **orm**: lock in extractChanges Postgres affected-row handling (#1032) ([4f3ae8b](https://github.com/stacksjs/bun-query-builder/commit/4f3ae8b)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1032](https://github.com/stacksjs/bun-query-builder/issues/1032), [#1032](https://github.com/stacksjs/bun-query-builder/issues/1032))

## 🧹 Chores

- release v0.1.26 ([347b840](https://github.com/stacksjs/bun-query-builder/commit/347b840)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.24...v0.1.25)

## 💥 Breaking Changes

- fix!: route ORM model API through configured dialect (#1021) ([ceae1e0](https://github.com/stacksjs/bun-query-builder/commit/ceae1e0)) _(by chrisbreuer <chrisbreuer93@gmail.com>)_ ([#1021](https://github.com/stacksjs/bun-query-builder/issues/1021), [#1021](https://github.com/stacksjs/bun-query-builder/issues/1021))

## 🐛 Bug Fixes

- **db**: fail loudly on non-sqlite connection errors instead of silent in-memory fallback (#1022) ([98c871f](https://github.com/stacksjs/bun-query-builder/commit/98c871f)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1022](https://github.com/stacksjs/bun-query-builder/issues/1022), [#1022](https://github.com/stacksjs/bun-query-builder/issues/1022))
- **orm**: correct async return types after dialect migration ([fdd4701](https://github.com/stacksjs/bun-query-builder/commit/fdd4701)) _(by chrisbreuer <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.1.25 ([89ffe57](https://github.com/stacksjs/bun-query-builder/commit/89ffe57)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([18a7801](https://github.com/stacksjs/bun-query-builder/commit/18a7801)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _chrisbreuer <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.23...v0.1.24)

## 🐛 Bug Fixes

- **schema**: emit inline FOREIGN KEY on SQLite CREATE TABLE (#1019) (#1020) ([e90f3bf](https://github.com/stacksjs/bun-query-builder/commit/e90f3bf)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_ ([#1019](https://github.com/stacksjs/bun-query-builder/issues/1019), [#1020](https://github.com/stacksjs/bun-query-builder/issues/1020), [#1019](https://github.com/stacksjs/bun-query-builder/issues/1019), [#1020](https://github.com/stacksjs/bun-query-builder/issues/1020))
- **client**: SELECT builder reorders clauses to canonical SQL at compile time (#1018) ([d4487d4](https://github.com/stacksjs/bun-query-builder/commit/d4487d4)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1018](https://github.com/stacksjs/bun-query-builder/issues/1018), [#1018](https://github.com/stacksjs/bun-query-builder/issues/1018))
- **db**: SQLite unsafe() is now Promise/A+ thenable — await yields rows (#1017) ([96bea02](https://github.com/stacksjs/bun-query-builder/commit/96bea02)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1017](https://github.com/stacksjs/bun-query-builder/issues/1017), [#1017](https://github.com/stacksjs/bun-query-builder/issues/1017))
- **client**: DELETE builder where() switches WHERE→AND on chained calls (#1015) ([c8ff670](https://github.com/stacksjs/bun-query-builder/commit/c8ff670)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1015](https://github.com/stacksjs/bun-query-builder/issues/1015), [#1015](https://github.com/stacksjs/bun-query-builder/issues/1015))
- **scripts**: stop double-generating CHANGELOG on release ([924e072](https://github.com/stacksjs/bun-query-builder/commit/924e072)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **client**: where('col', 'in', vals) emits IN (?, ?, ?) at parity with array form (#1013) ([c359b55](https://github.com/stacksjs/bun-query-builder/commit/c359b55)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1013](https://github.com/stacksjs/bun-query-builder/issues/1013), [#1013](https://github.com/stacksjs/bun-query-builder/issues/1013))
- **client**: accept bare string in select() at parity with array form (#1012) ([77fe29b](https://github.com/stacksjs/bun-query-builder/commit/77fe29b)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1012](https://github.com/stacksjs/bun-query-builder/issues/1012), [#1012](https://github.com/stacksjs/bun-query-builder/issues/1012))
- **migrate**: gate informational stdout chatter on config.verbose ([2bfbbc4](https://github.com/stacksjs/bun-query-builder/commit/2bfbbc4)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- warn on conflicting setConfig dialects, validate paginate args (#1010 #12, #18) ([73afbde](https://github.com/stacksjs/bun-query-builder/commit/73afbde)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#12](https://github.com/stacksjs/bun-query-builder/issues/12), [#18](https://github.com/stacksjs/bun-query-builder/issues/18), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#12](https://github.com/stacksjs/bun-query-builder/issues/12), [#18](https://github.com/stacksjs/bun-query-builder/issues/18))
- transaction isolation + readOnly dialect dispatch (#1010 #14) ([f285921](https://github.com/stacksjs/bun-query-builder/commit/f285921)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#14](https://github.com/stacksjs/bun-query-builder/issues/14), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#14](https://github.com/stacksjs/bun-query-builder/issues/14))
- selectFromSub builder throws on unsupported methods instead of silent no-op (#1010 #11) ([a41f924](https://github.com/stacksjs/bun-query-builder/commit/a41f924)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#11](https://github.com/stacksjs/bun-query-builder/issues/11), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#11](https://github.com/stacksjs/bun-query-builder/issues/11))
- **security**: tighten *Raw type signatures to SqlFragment, warn on bare strings (#1009 Q-3) ([0499b55](https://github.com/stacksjs/bun-query-builder/commit/0499b55)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009))
- implement MySQL advisoryLock via GET_LOCK; throw on SQLite (#1010 #17) ([c0f40e6](https://github.com/stacksjs/bun-query-builder/commit/c0f40e6)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#17](https://github.com/stacksjs/bun-query-builder/issues/17), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#17](https://github.com/stacksjs/bun-query-builder/issues/17))
- **security**: validate whereJsonPath/withCTE/joinSub identifiers (#1009 Q-5, Q-20) ([592d5ce](https://github.com/stacksjs/bun-query-builder/commit/592d5ce)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009))
- pluck(column, key) throws on duplicate key instead of silent data loss (#1010 #30) ([001acb0](https://github.com/stacksjs/bun-query-builder/commit/001acb0)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#30](https://github.com/stacksjs/bun-query-builder/issues/30), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#30](https://github.com/stacksjs/bun-query-builder/issues/30))
- **release**: publish query builder from package directory ([87b6814](https://github.com/stacksjs/bun-query-builder/commit/87b6814)) _(by Chris <chrisbreuer93@gmail.com>)_

## ⚡ Performance Improvements

- **client**: hoist shared helpers to module scope, fix validateIdentifier reference ([854ecd3](https://github.com/stacksjs/bun-query-builder/commit/854ecd3)) _(by Chris <chrisbreuer93@gmail.com>)_

## ♻️ Code Refactoring

- migrate seeding faker from ts-mocker to @stacksjs/ts-faker ([3328881](https://github.com/stacksjs/bun-query-builder/commit/3328881)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🤖 Continuous Integration

- **buddy-bot**: add daily cleanup cron to workflow ([aabeb06](https://github.com/stacksjs/bun-query-builder/commit/aabeb06)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.24 ([9537cf4](https://github.com/stacksjs/bun-query-builder/commit/9537cf4)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up @stacksjs/logsmith 0.2.3 ([797e4cf](https://github.com/stacksjs/bun-query-builder/commit/797e4cf)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up buddy-bot 0.9.20 ([d2c0f82](https://github.com/stacksjs/bun-query-builder/commit/d2c0f82)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.22...v0.1.23)

### 🐛 Bug Fixes

- **release**: publish query builder package workspace ([478d1ab](https://github.com/stacksjs/bun-query-builder/commit/478d1ab)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🧹 Chores

- release v0.1.23 ([128a770](https://github.com/stacksjs/bun-query-builder/commit/128a770)) _(by Chris <chrisbreuer93@gmail.com>)_
- **lint**: restore used query builder parameter names ([21cd9cf](https://github.com/stacksjs/bun-query-builder/commit/21cd9cf)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.22...HEAD)

### 🐛 Bug Fixes

- **release**: publish query builder package workspace ([478d1ab](https://github.com/stacksjs/bun-query-builder/commit/478d1ab)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🧹 Chores

- **lint**: restore used query builder parameter names ([21cd9cf](https://github.com/stacksjs/bun-query-builder/commit/21cd9cf)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.21...v0.1.22)

### 🚀 Features

- **model**: export registerModel for manual registry inserts ([15aa97e](https://github.com/stacksjs/bun-query-builder/commit/15aa97e)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🐛 Bug Fixes

- **model**: expose shared model registration ([630547c](https://github.com/stacksjs/bun-query-builder/commit/630547c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **security**: validate column + operator in where() entry points (#1009 Q-6, Q-8) ([ceaaeba](https://github.com/stacksjs/bun-query-builder/commit/ceaaeba)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009))
- **security**: subquery value escape, operator allow-list, whereColumn + whereDate validation (#1009, #1010) ([2e81638](https://github.com/stacksjs/bun-query-builder/commit/2e81638)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010))
- dialect-aware insertOrIgnore/upsert, count+groupBy subquery, numeric LIMIT/OFFSET, top-level onlyTrashed (#1010) ([c99c040](https://github.com/stacksjs/bun-query-builder/commit/c99c040)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010))
- **security**: quote SQLite identifiers, validate ORM column args, fix whereNotBetween (#1009, #1010) ([9983c7f](https://github.com/stacksjs/bun-query-builder/commit/9983c7f)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010))
- **config**: stop setConfig writes binding-splitting under Bun's bundler ([0b94936](https://github.com/stacksjs/bun-query-builder/commit/0b94936)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🤖 Continuous Integration

- **buddy-bot**: regenerate workflow from current template ([f4ba6f4](https://github.com/stacksjs/bun-query-builder/commit/f4ba6f4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

### 🧹 Chores

- release v0.1.22 ([c2e3069](https://github.com/stacksjs/bun-query-builder/commit/c2e3069)) _(by Chris <chrisbreuer93@gmail.com>)_
- **lint**: satisfy query builder pickier checks ([ebbe85c](https://github.com/stacksjs/bun-query-builder/commit/ebbe85c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: bump @stacksjs/ts-validation to ^0.5.0 ([cd89f24](https://github.com/stacksjs/bun-query-builder/commit/cd89f24)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([8faa470](https://github.com/stacksjs/bun-query-builder/commit/8faa470)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 📄 Miscellaneous

- Create query-builder.md ([dbbc105](https://github.com/stacksjs/bun-query-builder/commit/dbbc105)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.21...HEAD)

### 🚀 Features

- **model**: export registerModel for manual registry inserts ([15aa97e](https://github.com/stacksjs/bun-query-builder/commit/15aa97e)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🐛 Bug Fixes

- **model**: expose shared model registration ([630547c](https://github.com/stacksjs/bun-query-builder/commit/630547c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **security**: validate column + operator in where() entry points (#1009 Q-6, Q-8) ([ceaaeba](https://github.com/stacksjs/bun-query-builder/commit/ceaaeba)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009))
- **security**: subquery value escape, operator allow-list, whereColumn + whereDate validation (#1009, #1010) ([2e81638](https://github.com/stacksjs/bun-query-builder/commit/2e81638)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010))
- dialect-aware insertOrIgnore/upsert, count+groupBy subquery, numeric LIMIT/OFFSET, top-level onlyTrashed (#1010) ([c99c040](https://github.com/stacksjs/bun-query-builder/commit/c99c040)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010))
- **security**: quote SQLite identifiers, validate ORM column args, fix whereNotBetween (#1009, #1010) ([9983c7f](https://github.com/stacksjs/bun-query-builder/commit/9983c7f)) _(by glennmichael123 <gtorregosa@gmail.com>)_ ([#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010), [#1009](https://github.com/stacksjs/bun-query-builder/issues/1009), [#1010](https://github.com/stacksjs/bun-query-builder/issues/1010))
- **config**: stop setConfig writes binding-splitting under Bun's bundler ([0b94936](https://github.com/stacksjs/bun-query-builder/commit/0b94936)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🤖 Continuous Integration

- **buddy-bot**: regenerate workflow from current template ([f4ba6f4](https://github.com/stacksjs/bun-query-builder/commit/f4ba6f4)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

### 🧹 Chores

- **lint**: satisfy query builder pickier checks ([ebbe85c](https://github.com/stacksjs/bun-query-builder/commit/ebbe85c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: bump @stacksjs/ts-validation to ^0.5.0 ([cd89f24](https://github.com/stacksjs/bun-query-builder/commit/cd89f24)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([8faa470](https://github.com/stacksjs/bun-query-builder/commit/8faa470)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 📄 Miscellaneous

- Create query-builder.md ([dbbc105](https://github.com/stacksjs/bun-query-builder/commit/dbbc105)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.20...v0.1.21)

### 🧹 Chores

- release v0.1.21 ([4951531](https://github.com/stacksjs/bun-query-builder/commit/4951531)) _(by Chris <chrisbreuer93@gmail.com>)_

### 📄 Miscellaneous

- fix query builder generated entry patching ([948c264](https://github.com/stacksjs/bun-query-builder/commit/948c264)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.20...HEAD)

### 📄 Miscellaneous

- fix query builder generated entry patching ([948c264](https://github.com/stacksjs/bun-query-builder/commit/948c264)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.19...v0.1.20)

### 🧹 Chores

- release v0.1.20 ([38dfbca](https://github.com/stacksjs/bun-query-builder/commit/38dfbca)) _(by Chris <chrisbreuer93@gmail.com>)_

### 📄 Miscellaneous

- fix query builder package publish build ([b52d3c9](https://github.com/stacksjs/bun-query-builder/commit/b52d3c9)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.19...HEAD)

### 📄 Miscellaneous

- fix query builder package publish build ([b52d3c9](https://github.com/stacksjs/bun-query-builder/commit/b52d3c9)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.18...v0.1.19)

### 🧹 Chores

- release v0.1.19 ([b2f72aa](https://github.com/stacksjs/bun-query-builder/commit/b2f72aa)) _(by Chris <chrisbreuer93@gmail.com>)_

### 📄 Miscellaneous

- fix query builder async entry bundle ([22720fe](https://github.com/stacksjs/bun-query-builder/commit/22720fe)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.18...HEAD)

### 📄 Miscellaneous

- fix query builder async entry bundle ([22720fe](https://github.com/stacksjs/bun-query-builder/commit/22720fe)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.17...v0.1.18)

### 🚀 Features

- **orm**: pivot table extra columns + mutations on belongsToMany ([d294f60](https://github.com/stacksjs/bun-query-builder/commit/d294f60)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🐛 Bug Fixes

- **types**: lift inline return types so dtsx emits valid .d.ts ([86c3c8c](https://github.com/stacksjs/bun-query-builder/commit/86c3c8c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **orm**: drop duplicate toArray alias + add 'not like' to WhereOperator ([bae192b](https://github.com/stacksjs/bun-query-builder/commit/bae192b)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🧹 Chores

- release v0.1.18 ([761778c](https://github.com/stacksjs/bun-query-builder/commit/761778c)) _(by Chris <chrisbreuer93@gmail.com>)_
- release v0.1.17 ([1c8c156](https://github.com/stacksjs/bun-query-builder/commit/1c8c156)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([33ee771](https://github.com/stacksjs/bun-query-builder/commit/33ee771)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up @stacksjs/clapp@0.2.8 ([65805a9](https://github.com/stacksjs/bun-query-builder/commit/65805a9)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- drop unused unconfig override ([2048431](https://github.com/stacksjs/bun-query-builder/commit/2048431)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock and apply pickier --fix ([61cf353](https://github.com/stacksjs/bun-query-builder/commit/61cf353)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock ([1cef3c0](https://github.com/stacksjs/bun-query-builder/commit/1cef3c0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- lint:fix ([a5d9e94](https://github.com/stacksjs/bun-query-builder/commit/a5d9e94)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.16...HEAD)

### 🚀 Features

- **orm**: pivot table extra columns + mutations on belongsToMany ([d294f60](https://github.com/stacksjs/bun-query-builder/commit/d294f60)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🐛 Bug Fixes

- **types**: lift inline return types so dtsx emits valid .d.ts ([86c3c8c](https://github.com/stacksjs/bun-query-builder/commit/86c3c8c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **orm**: drop duplicate toArray alias + add 'not like' to WhereOperator ([bae192b](https://github.com/stacksjs/bun-query-builder/commit/bae192b)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🧹 Chores

- release v0.1.17 ([1c8c156](https://github.com/stacksjs/bun-query-builder/commit/1c8c156)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([33ee771](https://github.com/stacksjs/bun-query-builder/commit/33ee771)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up @stacksjs/clapp@0.2.8 ([65805a9](https://github.com/stacksjs/bun-query-builder/commit/65805a9)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- drop unused unconfig override ([2048431](https://github.com/stacksjs/bun-query-builder/commit/2048431)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock and apply pickier --fix ([61cf353](https://github.com/stacksjs/bun-query-builder/commit/61cf353)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock ([1cef3c0](https://github.com/stacksjs/bun-query-builder/commit/1cef3c0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- lint:fix ([a5d9e94](https://github.com/stacksjs/bun-query-builder/commit/a5d9e94)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up latest pickier ([af08be7](https://github.com/stacksjs/bun-query-builder/commit/af08be7)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.16...v0.1.17)

### 🧹 Chores

- release v0.1.17 ([363365e](https://github.com/stacksjs/bun-query-builder/commit/363365e)) _(by Chris <chrisbreuer93@gmail.com>)_
- refresh bun.lock to pick up latest pickier ([af08be7](https://github.com/stacksjs/bun-query-builder/commit/af08be7)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.16...HEAD)

### 🧹 Chores

- refresh bun.lock to pick up latest pickier ([af08be7](https://github.com/stacksjs/bun-query-builder/commit/af08be7)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.15...v0.1.16)

### 🚀 Features

- **orm**: add nested whereGroup callback + raw + or-variants on ModelQueryBuilder ([a1436f8](https://github.com/stacksjs/bun-query-builder/commit/a1436f8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **orm**: add Eloquent-style instance helpers + fix refresh() return ([a0e80fe](https://github.com/stacksjs/bun-query-builder/commit/a0e80fe)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🐛 Bug Fixes

- add setup-bun to publish-commit job ([03ab574](https://github.com/stacksjs/bun-query-builder/commit/03ab574)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- max() and min() return null on empty tables instead of 0 ([1f43678](https://github.com/stacksjs/bun-query-builder/commit/1f43678)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🤖 Continuous Integration

- drop redundant setup-bun (pantry installs bun via deps.yaml) ([52d3711](https://github.com/stacksjs/bun-query-builder/commit/52d3711)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🧹 Chores

- release v0.1.16 ([50ab13b](https://github.com/stacksjs/bun-query-builder/commit/50ab13b)) _(by Chris <chrisbreuer93@gmail.com>)_
- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([5057b97](https://github.com/stacksjs/bun-query-builder/commit/5057b97)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([e4fd45d](https://github.com/stacksjs/bun-query-builder/commit/e4fd45d)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.15...HEAD)

### 🚀 Features

- **orm**: add nested whereGroup callback + raw + or-variants on ModelQueryBuilder ([a1436f8](https://github.com/stacksjs/bun-query-builder/commit/a1436f8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **orm**: add Eloquent-style instance helpers + fix refresh() return ([a0e80fe](https://github.com/stacksjs/bun-query-builder/commit/a0e80fe)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🐛 Bug Fixes

- add setup-bun to publish-commit job ([03ab574](https://github.com/stacksjs/bun-query-builder/commit/03ab574)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- max() and min() return null on empty tables instead of 0 ([1f43678](https://github.com/stacksjs/bun-query-builder/commit/1f43678)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🤖 Continuous Integration

- drop redundant setup-bun (pantry installs bun via deps.yaml) ([52d3711](https://github.com/stacksjs/bun-query-builder/commit/52d3711)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🧹 Chores

- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([5057b97](https://github.com/stacksjs/bun-query-builder/commit/5057b97)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([e4fd45d](https://github.com/stacksjs/bun-query-builder/commit/e4fd45d)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.14...v0.1.15)

### 🚀 Features

- **migrations**: auto-emit pivot tables for likeable/taggable/categorizable ([1f167ef](https://github.com/stacksjs/bun-query-builder/commit/1f167ef)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🐛 Bug Fixes

- guard setConfig against bundler-deferred config init ([039642e](https://github.com/stacksjs/bun-query-builder/commit/039642e)) _(by Chris <chrisbreuer93@gmail.com>)_
- **migrations**: null-safe validation access + add uuid column for useUuid trait ([fbe5667](https://github.com/stacksjs/bun-query-builder/commit/fbe5667)) _(by Chris <chrisbreuer93@gmail.com>)_
- correct build output path from dist/index.js to dist/src/index.js ([efcffba](https://github.com/stacksjs/bun-query-builder/commit/efcffba)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- make aggregate null-safe and move test setup to beforeAll ([4c22df0](https://github.com/stacksjs/bun-query-builder/commit/4c22df0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- surface build failures by checking Bun.build result ([d782fad](https://github.com/stacksjs/bun-query-builder/commit/d782fad)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### 🧪 Tests

- **edge-cases**: align max/min empty-set with null SQL semantics ([d0353d6](https://github.com/stacksjs/bun-query-builder/commit/d0353d6)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🧹 Chores

- release v0.1.15 ([f9eb074](https://github.com/stacksjs/bun-query-builder/commit/f9eb074)) _(by Chris <chrisbreuer93@gmail.com>)_
- add release:patch/minor/major scripts ([eb765d7](https://github.com/stacksjs/bun-query-builder/commit/eb765d7)) _(by Chris <chrisbreuer93@gmail.com>)_
- fresh install to pick up pickier 0.1.21 ([e85738b](https://github.com/stacksjs/bun-query-builder/commit/e85738b)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.12...v0.1.13)

### 🧹 Chores

- release v0.1.13 ([41a8f9e](https://github.com/stacksjs/bun-query-builder/commit/41a8f9e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([7e0cc35](https://github.com/stacksjs/bun-query-builder/commit/7e0cc35)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9acd78d](https://github.com/stacksjs/bun-query-builder/commit/9acd78d)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.12...HEAD)

### 🧹 Chores

- wip ([7e0cc35](https://github.com/stacksjs/bun-query-builder/commit/7e0cc35)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9acd78d](https://github.com/stacksjs/bun-query-builder/commit/9acd78d)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.11...v0.1.12)

### 🧹 Chores

- release v0.1.12 ([e4ef248](https://github.com/stacksjs/bun-query-builder/commit/e4ef248)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1b981ef](https://github.com/stacksjs/bun-query-builder/commit/1b981ef)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6a3ad3d](https://github.com/stacksjs/bun-query-builder/commit/6a3ad3d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b9f2d6f](https://github.com/stacksjs/bun-query-builder/commit/b9f2d6f)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([4a8d1af](https://github.com/stacksjs/bun-query-builder/commit/4a8d1af)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.11...HEAD)

### 🧹 Chores

- wip ([1b981ef](https://github.com/stacksjs/bun-query-builder/commit/1b981ef)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6a3ad3d](https://github.com/stacksjs/bun-query-builder/commit/6a3ad3d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b9f2d6f](https://github.com/stacksjs/bun-query-builder/commit/b9f2d6f)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([4a8d1af](https://github.com/stacksjs/bun-query-builder/commit/4a8d1af)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.10...v0.1.11)

### 🧹 Chores

- release v0.1.11 ([d8388ad](https://github.com/stacksjs/bun-query-builder/commit/d8388ad)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#918) ([f55ae3e](https://github.com/stacksjs/bun-query-builder/commit/f55ae3e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#918](https://github.com/stacksjs/bun-query-builder/issues/918), [#918](https://github.com/stacksjs/bun-query-builder/issues/918))
- **deps**: update all non-major dependencies (#958) ([5af2c27](https://github.com/stacksjs/bun-query-builder/commit/5af2c27)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#958](https://github.com/stacksjs/bun-query-builder/issues/958), [#958](https://github.com/stacksjs/bun-query-builder/issues/958))
- wip ([74e1bba](https://github.com/stacksjs/bun-query-builder/commit/74e1bba)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([20445cb](https://github.com/stacksjs/bun-query-builder/commit/20445cb)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2aacea1](https://github.com/stacksjs/bun-query-builder/commit/2aacea1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([665991f](https://github.com/stacksjs/bun-query-builder/commit/665991f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0a3544a](https://github.com/stacksjs/bun-query-builder/commit/0a3544a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f6b0613](https://github.com/stacksjs/bun-query-builder/commit/f6b0613)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9b2342a](https://github.com/stacksjs/bun-query-builder/commit/9b2342a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([cc5bb25](https://github.com/stacksjs/bun-query-builder/commit/cc5bb25)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([7bb7686](https://github.com/stacksjs/bun-query-builder/commit/7bb7686)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([787dcd7](https://github.com/stacksjs/bun-query-builder/commit/787dcd7)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([7f3cf3e](https://github.com/stacksjs/bun-query-builder/commit/7f3cf3e)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9d7be11](https://github.com/stacksjs/bun-query-builder/commit/9d7be11)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([23b034f](https://github.com/stacksjs/bun-query-builder/commit/23b034f)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([8d4331f](https://github.com/stacksjs/bun-query-builder/commit/8d4331f)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([901f8cf](https://github.com/stacksjs/bun-query-builder/commit/901f8cf)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2a75ab6](https://github.com/stacksjs/bun-query-builder/commit/2a75ab6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fecdc7d](https://github.com/stacksjs/bun-query-builder/commit/fecdc7d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9ade20a](https://github.com/stacksjs/bun-query-builder/commit/9ade20a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1dcd90a](https://github.com/stacksjs/bun-query-builder/commit/1dcd90a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([61947db](https://github.com/stacksjs/bun-query-builder/commit/61947db)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1f8abd3](https://github.com/stacksjs/bun-query-builder/commit/1f8abd3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#917) ([bfe5259](https://github.com/stacksjs/bun-query-builder/commit/bfe5259)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#917](https://github.com/stacksjs/bun-query-builder/issues/917), [#917](https://github.com/stacksjs/bun-query-builder/issues/917))
- wip ([e8fad65](https://github.com/stacksjs/bun-query-builder/commit/e8fad65)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([d3ee6a0](https://github.com/stacksjs/bun-query-builder/commit/d3ee6a0)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update all non-major dependencies (#916) ([f8462e7](https://github.com/stacksjs/bun-query-builder/commit/f8462e7)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#916](https://github.com/stacksjs/bun-query-builder/issues/916), [#916](https://github.com/stacksjs/bun-query-builder/issues/916))
- **deps**: update dependency actions/cache to v5.0.2 (#769) ([82a090c](https://github.com/stacksjs/bun-query-builder/commit/82a090c)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#769](https://github.com/stacksjs/bun-query-builder/issues/769), [#769](https://github.com/stacksjs/bun-query-builder/issues/769))
- wip ([498a851](https://github.com/stacksjs/bun-query-builder/commit/498a851)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wop ([845496b](https://github.com/stacksjs/bun-query-builder/commit/845496b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([895df5a](https://github.com/stacksjs/bun-query-builder/commit/895df5a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b0aa294](https://github.com/stacksjs/bun-query-builder/commit/b0aa294)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8530689](https://github.com/stacksjs/bun-query-builder/commit/8530689)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fd4f662](https://github.com/stacksjs/bun-query-builder/commit/fd4f662)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update actions/checkout action to v6 (#187) ([1dca603](https://github.com/stacksjs/bun-query-builder/commit/1dca603)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#187](https://github.com/stacksjs/bun-query-builder/issues/187), [#187](https://github.com/stacksjs/bun-query-builder/issues/187))
- **deps**: update dependency actions/checkout to v6.0.1 (#186) ([f801477](https://github.com/stacksjs/bun-query-builder/commit/f801477)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#186](https://github.com/stacksjs/bun-query-builder/issues/186), [#186](https://github.com/stacksjs/bun-query-builder/issues/186))
- **deps**: update dependency @prisma/client to 7.2.0 (#277) ([de6a1e0](https://github.com/stacksjs/bun-query-builder/commit/de6a1e0)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#277](https://github.com/stacksjs/bun-query-builder/issues/277), [#277](https://github.com/stacksjs/bun-query-builder/issues/277))
- **deps**: update dependency actions/cache to v5.0.1 (#385) ([34692b1](https://github.com/stacksjs/bun-query-builder/commit/34692b1)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#385](https://github.com/stacksjs/bun-query-builder/issues/385), [#385](https://github.com/stacksjs/bun-query-builder/issues/385))
- wip ([c433f70](https://github.com/stacksjs/bun-query-builder/commit/c433f70)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([688953e](https://github.com/stacksjs/bun-query-builder/commit/688953e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([3c4b566](https://github.com/stacksjs/bun-query-builder/commit/3c4b566)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1d263dc](https://github.com/stacksjs/bun-query-builder/commit/1d263dc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9f50719](https://github.com/stacksjs/bun-query-builder/commit/9f50719)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2f162ec](https://github.com/stacksjs/bun-query-builder/commit/2f162ec)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([cb9ea15](https://github.com/stacksjs/bun-query-builder/commit/cb9ea15)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([4cf0408](https://github.com/stacksjs/bun-query-builder/commit/4cf0408)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0f00551](https://github.com/stacksjs/bun-query-builder/commit/0f00551)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency prisma to 7.1.0 (#278) ([05975b4](https://github.com/stacksjs/bun-query-builder/commit/05975b4)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#278](https://github.com/stacksjs/bun-query-builder/issues/278), [#278](https://github.com/stacksjs/bun-query-builder/issues/278))
- wip ([ee5a778](https://github.com/stacksjs/bun-query-builder/commit/ee5a778)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update all non-major dependencies (#180) ([4068f34](https://github.com/stacksjs/bun-query-builder/commit/4068f34)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#180](https://github.com/stacksjs/bun-query-builder/issues/180), [#180](https://github.com/stacksjs/bun-query-builder/issues/180))
- wip ([513d17b](https://github.com/stacksjs/bun-query-builder/commit/513d17b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5b71261](https://github.com/stacksjs/bun-query-builder/commit/5b71261)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c7f6883](https://github.com/stacksjs/bun-query-builder/commit/c7f6883)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#172) ([4f1bc86](https://github.com/stacksjs/bun-query-builder/commit/4f1bc86)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#172](https://github.com/stacksjs/bun-query-builder/issues/172), [#172](https://github.com/stacksjs/bun-query-builder/issues/172))

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.10...HEAD)

### 🧹 Chores

- **deps**: update all non-major dependencies (#918) ([f55ae3e](https://github.com/stacksjs/bun-query-builder/commit/f55ae3e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#918](https://github.com/stacksjs/bun-query-builder/issues/918), [#918](https://github.com/stacksjs/bun-query-builder/issues/918))
- **deps**: update all non-major dependencies (#958) ([5af2c27](https://github.com/stacksjs/bun-query-builder/commit/5af2c27)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#958](https://github.com/stacksjs/bun-query-builder/issues/958), [#958](https://github.com/stacksjs/bun-query-builder/issues/958))
- wip ([74e1bba](https://github.com/stacksjs/bun-query-builder/commit/74e1bba)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([20445cb](https://github.com/stacksjs/bun-query-builder/commit/20445cb)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2aacea1](https://github.com/stacksjs/bun-query-builder/commit/2aacea1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([665991f](https://github.com/stacksjs/bun-query-builder/commit/665991f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0a3544a](https://github.com/stacksjs/bun-query-builder/commit/0a3544a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f6b0613](https://github.com/stacksjs/bun-query-builder/commit/f6b0613)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9b2342a](https://github.com/stacksjs/bun-query-builder/commit/9b2342a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([cc5bb25](https://github.com/stacksjs/bun-query-builder/commit/cc5bb25)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([7bb7686](https://github.com/stacksjs/bun-query-builder/commit/7bb7686)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([787dcd7](https://github.com/stacksjs/bun-query-builder/commit/787dcd7)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([7f3cf3e](https://github.com/stacksjs/bun-query-builder/commit/7f3cf3e)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9d7be11](https://github.com/stacksjs/bun-query-builder/commit/9d7be11)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([23b034f](https://github.com/stacksjs/bun-query-builder/commit/23b034f)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([8d4331f](https://github.com/stacksjs/bun-query-builder/commit/8d4331f)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([901f8cf](https://github.com/stacksjs/bun-query-builder/commit/901f8cf)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2a75ab6](https://github.com/stacksjs/bun-query-builder/commit/2a75ab6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fecdc7d](https://github.com/stacksjs/bun-query-builder/commit/fecdc7d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9ade20a](https://github.com/stacksjs/bun-query-builder/commit/9ade20a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1dcd90a](https://github.com/stacksjs/bun-query-builder/commit/1dcd90a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([61947db](https://github.com/stacksjs/bun-query-builder/commit/61947db)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1f8abd3](https://github.com/stacksjs/bun-query-builder/commit/1f8abd3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#917) ([bfe5259](https://github.com/stacksjs/bun-query-builder/commit/bfe5259)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#917](https://github.com/stacksjs/bun-query-builder/issues/917), [#917](https://github.com/stacksjs/bun-query-builder/issues/917))
- wip ([e8fad65](https://github.com/stacksjs/bun-query-builder/commit/e8fad65)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([d3ee6a0](https://github.com/stacksjs/bun-query-builder/commit/d3ee6a0)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update all non-major dependencies (#916) ([f8462e7](https://github.com/stacksjs/bun-query-builder/commit/f8462e7)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#916](https://github.com/stacksjs/bun-query-builder/issues/916), [#916](https://github.com/stacksjs/bun-query-builder/issues/916))
- **deps**: update dependency actions/cache to v5.0.2 (#769) ([82a090c](https://github.com/stacksjs/bun-query-builder/commit/82a090c)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#769](https://github.com/stacksjs/bun-query-builder/issues/769), [#769](https://github.com/stacksjs/bun-query-builder/issues/769))
- wip ([498a851](https://github.com/stacksjs/bun-query-builder/commit/498a851)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wop ([845496b](https://github.com/stacksjs/bun-query-builder/commit/845496b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([895df5a](https://github.com/stacksjs/bun-query-builder/commit/895df5a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b0aa294](https://github.com/stacksjs/bun-query-builder/commit/b0aa294)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8530689](https://github.com/stacksjs/bun-query-builder/commit/8530689)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fd4f662](https://github.com/stacksjs/bun-query-builder/commit/fd4f662)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update actions/checkout action to v6 (#187) ([1dca603](https://github.com/stacksjs/bun-query-builder/commit/1dca603)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#187](https://github.com/stacksjs/bun-query-builder/issues/187), [#187](https://github.com/stacksjs/bun-query-builder/issues/187))
- **deps**: update dependency actions/checkout to v6.0.1 (#186) ([f801477](https://github.com/stacksjs/bun-query-builder/commit/f801477)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#186](https://github.com/stacksjs/bun-query-builder/issues/186), [#186](https://github.com/stacksjs/bun-query-builder/issues/186))
- **deps**: update dependency @prisma/client to 7.2.0 (#277) ([de6a1e0](https://github.com/stacksjs/bun-query-builder/commit/de6a1e0)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#277](https://github.com/stacksjs/bun-query-builder/issues/277), [#277](https://github.com/stacksjs/bun-query-builder/issues/277))
- **deps**: update dependency actions/cache to v5.0.1 (#385) ([34692b1](https://github.com/stacksjs/bun-query-builder/commit/34692b1)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#385](https://github.com/stacksjs/bun-query-builder/issues/385), [#385](https://github.com/stacksjs/bun-query-builder/issues/385))
- wip ([c433f70](https://github.com/stacksjs/bun-query-builder/commit/c433f70)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([688953e](https://github.com/stacksjs/bun-query-builder/commit/688953e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([3c4b566](https://github.com/stacksjs/bun-query-builder/commit/3c4b566)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1d263dc](https://github.com/stacksjs/bun-query-builder/commit/1d263dc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9f50719](https://github.com/stacksjs/bun-query-builder/commit/9f50719)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2f162ec](https://github.com/stacksjs/bun-query-builder/commit/2f162ec)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([cb9ea15](https://github.com/stacksjs/bun-query-builder/commit/cb9ea15)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([4cf0408](https://github.com/stacksjs/bun-query-builder/commit/4cf0408)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0f00551](https://github.com/stacksjs/bun-query-builder/commit/0f00551)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency prisma to 7.1.0 (#278) ([05975b4](https://github.com/stacksjs/bun-query-builder/commit/05975b4)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#278](https://github.com/stacksjs/bun-query-builder/issues/278), [#278](https://github.com/stacksjs/bun-query-builder/issues/278))
- wip ([ee5a778](https://github.com/stacksjs/bun-query-builder/commit/ee5a778)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update all non-major dependencies (#180) ([4068f34](https://github.com/stacksjs/bun-query-builder/commit/4068f34)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#180](https://github.com/stacksjs/bun-query-builder/issues/180), [#180](https://github.com/stacksjs/bun-query-builder/issues/180))
- wip ([513d17b](https://github.com/stacksjs/bun-query-builder/commit/513d17b)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5b71261](https://github.com/stacksjs/bun-query-builder/commit/5b71261)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c7f6883](https://github.com/stacksjs/bun-query-builder/commit/c7f6883)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#172) ([4f1bc86](https://github.com/stacksjs/bun-query-builder/commit/4f1bc86)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#172](https://github.com/stacksjs/bun-query-builder/issues/172), [#172](https://github.com/stacksjs/bun-query-builder/issues/172))

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.9...v0.1.10)

### 🧹 Chores

- release v0.1.10 ([36715f8](https://github.com/stacksjs/bun-query-builder/commit/36715f8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([769bf41](https://github.com/stacksjs/bun-query-builder/commit/769bf41)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ddf3220](https://github.com/stacksjs/bun-query-builder/commit/ddf3220)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.9...HEAD)

### 🧹 Chores

- wip ([769bf41](https://github.com/stacksjs/bun-query-builder/commit/769bf41)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ddf3220](https://github.com/stacksjs/bun-query-builder/commit/ddf3220)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.8...v0.1.9)

### 🧹 Chores

- release v0.1.9 ([df1b676](https://github.com/stacksjs/bun-query-builder/commit/df1b676)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c8e6687](https://github.com/stacksjs/bun-query-builder/commit/c8e6687)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b883eb2](https://github.com/stacksjs/bun-query-builder/commit/b883eb2)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.8...HEAD)

### 🧹 Chores

- wip ([c8e6687](https://github.com/stacksjs/bun-query-builder/commit/c8e6687)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b883eb2](https://github.com/stacksjs/bun-query-builder/commit/b883eb2)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.7...v0.1.8)

### 🧹 Chores

- release v0.1.8 ([cf4543f](https://github.com/stacksjs/bun-query-builder/commit/cf4543f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([3d17fc0](https://github.com/stacksjs/bun-query-builder/commit/3d17fc0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([073ca30](https://github.com/stacksjs/bun-query-builder/commit/073ca30)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fd03a3d](https://github.com/stacksjs/bun-query-builder/commit/fd03a3d)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.7...HEAD)

### 🧹 Chores

- wip ([3d17fc0](https://github.com/stacksjs/bun-query-builder/commit/3d17fc0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([073ca30](https://github.com/stacksjs/bun-query-builder/commit/073ca30)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fd03a3d](https://github.com/stacksjs/bun-query-builder/commit/fd03a3d)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.6...v0.1.7)

### 🧹 Chores

- release v0.1.7 ([5781509](https://github.com/stacksjs/bun-query-builder/commit/5781509)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0abbde5](https://github.com/stacksjs/bun-query-builder/commit/0abbde5)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.6...HEAD)

### 🧹 Chores

- wip ([0abbde5](https://github.com/stacksjs/bun-query-builder/commit/0abbde5)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.5...v0.1.6)

### 🧹 Chores

- release v0.1.6 ([fbce5e8](https://github.com/stacksjs/bun-query-builder/commit/fbce5e8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#164) ([c3ad9cd](https://github.com/stacksjs/bun-query-builder/commit/c3ad9cd)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#164](https://github.com/stacksjs/bun-query-builder/issues/164), [#164](https://github.com/stacksjs/bun-query-builder/issues/164))
- wip ([40b5ad1](https://github.com/stacksjs/bun-query-builder/commit/40b5ad1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1c23b98](https://github.com/stacksjs/bun-query-builder/commit/1c23b98)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#162) ([4631a1f](https://github.com/stacksjs/bun-query-builder/commit/4631a1f)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#162](https://github.com/stacksjs/bun-query-builder/issues/162), [#162](https://github.com/stacksjs/bun-query-builder/issues/162))
- wip ([3fcdd8d](https://github.com/stacksjs/bun-query-builder/commit/3fcdd8d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#160) ([01a050e](https://github.com/stacksjs/bun-query-builder/commit/01a050e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#160](https://github.com/stacksjs/bun-query-builder/issues/160), [#160](https://github.com/stacksjs/bun-query-builder/issues/160))
- wip ([2041f44](https://github.com/stacksjs/bun-query-builder/commit/2041f44)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency mitata to 1.0.34 (#74) ([84d507f](https://github.com/stacksjs/bun-query-builder/commit/84d507f)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#74](https://github.com/stacksjs/bun-query-builder/issues/74), [#74](https://github.com/stacksjs/bun-query-builder/issues/74))

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.5...HEAD)

### 🧹 Chores

- **deps**: update all non-major dependencies (#164) ([c3ad9cd](https://github.com/stacksjs/bun-query-builder/commit/c3ad9cd)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#164](https://github.com/stacksjs/bun-query-builder/issues/164), [#164](https://github.com/stacksjs/bun-query-builder/issues/164))
- wip ([40b5ad1](https://github.com/stacksjs/bun-query-builder/commit/40b5ad1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1c23b98](https://github.com/stacksjs/bun-query-builder/commit/1c23b98)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#162) ([4631a1f](https://github.com/stacksjs/bun-query-builder/commit/4631a1f)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#162](https://github.com/stacksjs/bun-query-builder/issues/162), [#162](https://github.com/stacksjs/bun-query-builder/issues/162))
- wip ([3fcdd8d](https://github.com/stacksjs/bun-query-builder/commit/3fcdd8d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#160) ([01a050e](https://github.com/stacksjs/bun-query-builder/commit/01a050e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#160](https://github.com/stacksjs/bun-query-builder/issues/160), [#160](https://github.com/stacksjs/bun-query-builder/issues/160))
- wip ([2041f44](https://github.com/stacksjs/bun-query-builder/commit/2041f44)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency mitata to 1.0.34 (#74) ([84d507f](https://github.com/stacksjs/bun-query-builder/commit/84d507f)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#74](https://github.com/stacksjs/bun-query-builder/issues/74), [#74](https://github.com/stacksjs/bun-query-builder/issues/74))

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.5...HEAD)

### 🧹 Chores

- **deps**: update all non-major dependencies (#164) ([c3ad9cd](https://github.com/stacksjs/bun-query-builder/commit/c3ad9cd)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#164](https://github.com/stacksjs/bun-query-builder/issues/164), [#164](https://github.com/stacksjs/bun-query-builder/issues/164))
- wip ([40b5ad1](https://github.com/stacksjs/bun-query-builder/commit/40b5ad1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1c23b98](https://github.com/stacksjs/bun-query-builder/commit/1c23b98)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#162) ([4631a1f](https://github.com/stacksjs/bun-query-builder/commit/4631a1f)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#162](https://github.com/stacksjs/bun-query-builder/issues/162), [#162](https://github.com/stacksjs/bun-query-builder/issues/162))
- wip ([3fcdd8d](https://github.com/stacksjs/bun-query-builder/commit/3fcdd8d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#160) ([01a050e](https://github.com/stacksjs/bun-query-builder/commit/01a050e)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#160](https://github.com/stacksjs/bun-query-builder/issues/160), [#160](https://github.com/stacksjs/bun-query-builder/issues/160))
- wip ([2041f44](https://github.com/stacksjs/bun-query-builder/commit/2041f44)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency mitata to 1.0.34 (#74) ([84d507f](https://github.com/stacksjs/bun-query-builder/commit/84d507f)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#74](https://github.com/stacksjs/bun-query-builder/issues/74), [#74](https://github.com/stacksjs/bun-query-builder/issues/74))

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.4...v0.1.5)

### 🧹 Chores

- release v0.1.5 ([31155a7](https://github.com/stacksjs/bun-query-builder/commit/31155a7))
- wip ([c15459c](https://github.com/stacksjs/bun-query-builder/commit/c15459c))

### Contributors

- Chris <chrisbreuer93@gmail.com>

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.4...HEAD)

### 🧹 Chores

- wip ([c15459c](https://github.com/stacksjs/bun-query-builder/commit/c15459c))

### Contributors

- Chris <chrisbreuer93@gmail.com>

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.3...v0.1.4)

### 🧹 Chores

- release v0.1.4 ([1efe5b9](https://github.com/stacksjs/bun-query-builder/commit/1efe5b9))
- wip ([2733193](https://github.com/stacksjs/bun-query-builder/commit/2733193))

### Contributors

- Chris <chrisbreuer93@gmail.com>

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.3...HEAD)

### 🧹 Chores

- wip ([2733193](https://github.com/stacksjs/bun-query-builder/commit/2733193))

### Contributors

- Chris <chrisbreuer93@gmail.com>

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.2...v0.1.3)

### 🐛 Bug Fixes

- paths ([74980e3](https://github.com/stacksjs/bun-query-builder/commit/74980e3))

### 🧹 Chores

- release v0.1.3 ([cef600e](https://github.com/stacksjs/bun-query-builder/commit/cef600e))
- wip ([91149a4](https://github.com/stacksjs/bun-query-builder/commit/91149a4))
- wip ([df0d966](https://github.com/stacksjs/bun-query-builder/commit/df0d966))
- wip ([6ec74c2](https://github.com/stacksjs/bun-query-builder/commit/6ec74c2))
- wip ([f128f1d](https://github.com/stacksjs/bun-query-builder/commit/f128f1d))
- wip ([569cffe](https://github.com/stacksjs/bun-query-builder/commit/569cffe))
- wip ([3078344](https://github.com/stacksjs/bun-query-builder/commit/3078344))
- wip ([bdecd45](https://github.com/stacksjs/bun-query-builder/commit/bdecd45))
- wip ([ab8b0e1](https://github.com/stacksjs/bun-query-builder/commit/ab8b0e1))
- wip ([8bab58c](https://github.com/stacksjs/bun-query-builder/commit/8bab58c))
- wip ([fd8d920](https://github.com/stacksjs/bun-query-builder/commit/fd8d920))
- wip ([eeaca24](https://github.com/stacksjs/bun-query-builder/commit/eeaca24))
- wip ([20a6aed](https://github.com/stacksjs/bun-query-builder/commit/20a6aed))
- wip ([f078ee0](https://github.com/stacksjs/bun-query-builder/commit/f078ee0))
- wip ([d07e0e9](https://github.com/stacksjs/bun-query-builder/commit/d07e0e9))
- wip ([265f330](https://github.com/stacksjs/bun-query-builder/commit/265f330))
- wip ([cce9c86](https://github.com/stacksjs/bun-query-builder/commit/cce9c86))
- wip ([d1c410e](https://github.com/stacksjs/bun-query-builder/commit/d1c410e))
- wip ([ad652ae](https://github.com/stacksjs/bun-query-builder/commit/ad652ae))
- wip ([da9a43c](https://github.com/stacksjs/bun-query-builder/commit/da9a43c))
- wip ([927cb0b](https://github.com/stacksjs/bun-query-builder/commit/927cb0b))
- wip ([203c906](https://github.com/stacksjs/bun-query-builder/commit/203c906))
- wip ([fd32a36](https://github.com/stacksjs/bun-query-builder/commit/fd32a36))
- wip ([83642f2](https://github.com/stacksjs/bun-query-builder/commit/83642f2))
- wip ([8387dbf](https://github.com/stacksjs/bun-query-builder/commit/8387dbf))
- wip ([f704ffd](https://github.com/stacksjs/bun-query-builder/commit/f704ffd))
- wip ([58529ac](https://github.com/stacksjs/bun-query-builder/commit/58529ac))
- wip ([8dfaaaa](https://github.com/stacksjs/bun-query-builder/commit/8dfaaaa))
- wip ([e04007e](https://github.com/stacksjs/bun-query-builder/commit/e04007e))
- wip ([d28bfb4](https://github.com/stacksjs/bun-query-builder/commit/d28bfb4))
- wip ([c44b728](https://github.com/stacksjs/bun-query-builder/commit/c44b728))
- wip ([7a4517e](https://github.com/stacksjs/bun-query-builder/commit/7a4517e))
- wip ([6bc1c4b](https://github.com/stacksjs/bun-query-builder/commit/6bc1c4b))
- wip ([5d1e727](https://github.com/stacksjs/bun-query-builder/commit/5d1e727))
- wip ([e6ebe5b](https://github.com/stacksjs/bun-query-builder/commit/e6ebe5b))
- wip ([ed96461](https://github.com/stacksjs/bun-query-builder/commit/ed96461))
- wip ([924a719](https://github.com/stacksjs/bun-query-builder/commit/924a719))
- wip ([51dca16](https://github.com/stacksjs/bun-query-builder/commit/51dca16))
- wip ([57ab5e6](https://github.com/stacksjs/bun-query-builder/commit/57ab5e6))
- wip ([712a443](https://github.com/stacksjs/bun-query-builder/commit/712a443))
- wip ([b4502b5](https://github.com/stacksjs/bun-query-builder/commit/b4502b5))
- wip ([ad59873](https://github.com/stacksjs/bun-query-builder/commit/ad59873))
- wip ([c66851e](https://github.com/stacksjs/bun-query-builder/commit/c66851e))
- wip ([34ba686](https://github.com/stacksjs/bun-query-builder/commit/34ba686))
- wip ([b383b03](https://github.com/stacksjs/bun-query-builder/commit/b383b03))
- wip ([550572b](https://github.com/stacksjs/bun-query-builder/commit/550572b))
- wip ([c31ab29](https://github.com/stacksjs/bun-query-builder/commit/c31ab29))
- wip ([3a232ab](https://github.com/stacksjs/bun-query-builder/commit/3a232ab))
- wip ([9209db0](https://github.com/stacksjs/bun-query-builder/commit/9209db0))
- wip ([55f06d9](https://github.com/stacksjs/bun-query-builder/commit/55f06d9))
- wip ([4638fd2](https://github.com/stacksjs/bun-query-builder/commit/4638fd2))
- wip ([7e48803](https://github.com/stacksjs/bun-query-builder/commit/7e48803))
- wip ([5124350](https://github.com/stacksjs/bun-query-builder/commit/5124350))
- wip ([082137d](https://github.com/stacksjs/bun-query-builder/commit/082137d))
- wip ([dc04242](https://github.com/stacksjs/bun-query-builder/commit/dc04242))
- wip ([2bf005d](https://github.com/stacksjs/bun-query-builder/commit/2bf005d))
- wip ([aca3099](https://github.com/stacksjs/bun-query-builder/commit/aca3099))
- wip ([46e3031](https://github.com/stacksjs/bun-query-builder/commit/46e3031))
- wip ([390801e](https://github.com/stacksjs/bun-query-builder/commit/390801e))
- wip ([c1c24fa](https://github.com/stacksjs/bun-query-builder/commit/c1c24fa))
- wip ([3e82779](https://github.com/stacksjs/bun-query-builder/commit/3e82779))
- wip ([5004bb4](https://github.com/stacksjs/bun-query-builder/commit/5004bb4))
- wip ([45b6374](https://github.com/stacksjs/bun-query-builder/commit/45b6374))
- wip ([cb7c361](https://github.com/stacksjs/bun-query-builder/commit/cb7c361))
- wip ([f86c816](https://github.com/stacksjs/bun-query-builder/commit/f86c816))
- wip ([365d506](https://github.com/stacksjs/bun-query-builder/commit/365d506))
- wip ([f66781f](https://github.com/stacksjs/bun-query-builder/commit/f66781f))
- wip ([7dbd89d](https://github.com/stacksjs/bun-query-builder/commit/7dbd89d))
- wip ([2ff8830](https://github.com/stacksjs/bun-query-builder/commit/2ff8830))
- wip ([4e23db3](https://github.com/stacksjs/bun-query-builder/commit/4e23db3))
- wip ([da12145](https://github.com/stacksjs/bun-query-builder/commit/da12145))
- wip ([632b98d](https://github.com/stacksjs/bun-query-builder/commit/632b98d))
- wip ([2217959](https://github.com/stacksjs/bun-query-builder/commit/2217959))
- wip ([5730af2](https://github.com/stacksjs/bun-query-builder/commit/5730af2))
- wip ([393afaf](https://github.com/stacksjs/bun-query-builder/commit/393afaf))
- wip ([6d22beb](https://github.com/stacksjs/bun-query-builder/commit/6d22beb))
- wip ([ecab098](https://github.com/stacksjs/bun-query-builder/commit/ecab098))
- wip ([db832aa](https://github.com/stacksjs/bun-query-builder/commit/db832aa))
- wip ([816b065](https://github.com/stacksjs/bun-query-builder/commit/816b065))
- wip ([e17a3d7](https://github.com/stacksjs/bun-query-builder/commit/e17a3d7))
- wip ([cf37b53](https://github.com/stacksjs/bun-query-builder/commit/cf37b53))
- wip ([2c283d8](https://github.com/stacksjs/bun-query-builder/commit/2c283d8))
- wip ([2af2ad7](https://github.com/stacksjs/bun-query-builder/commit/2af2ad7))
- wip ([6d38297](https://github.com/stacksjs/bun-query-builder/commit/6d38297))
- wip ([e668352](https://github.com/stacksjs/bun-query-builder/commit/e668352))
- wip ([9c3d880](https://github.com/stacksjs/bun-query-builder/commit/9c3d880))
- wip ([665b33f](https://github.com/stacksjs/bun-query-builder/commit/665b33f))
- wip ([2c56b8e](https://github.com/stacksjs/bun-query-builder/commit/2c56b8e))
- wip ([0908f67](https://github.com/stacksjs/bun-query-builder/commit/0908f67))
- wip ([222e272](https://github.com/stacksjs/bun-query-builder/commit/222e272))
- wip ([8fdd08a](https://github.com/stacksjs/bun-query-builder/commit/8fdd08a))
- wip ([df04479](https://github.com/stacksjs/bun-query-builder/commit/df04479))
- wip ([5f9f75a](https://github.com/stacksjs/bun-query-builder/commit/5f9f75a))
- wip ([cc8e1a8](https://github.com/stacksjs/bun-query-builder/commit/cc8e1a8))
- wip ([764e040](https://github.com/stacksjs/bun-query-builder/commit/764e040))
- wip ([741236d](https://github.com/stacksjs/bun-query-builder/commit/741236d))
- wip ([e9c62bd](https://github.com/stacksjs/bun-query-builder/commit/e9c62bd))
- wip ([ab75a10](https://github.com/stacksjs/bun-query-builder/commit/ab75a10))
- wip ([d33e32d](https://github.com/stacksjs/bun-query-builder/commit/d33e32d))
- wip ([4ce45fa](https://github.com/stacksjs/bun-query-builder/commit/4ce45fa))
- wip ([cb41835](https://github.com/stacksjs/bun-query-builder/commit/cb41835))
- wip ([228205c](https://github.com/stacksjs/bun-query-builder/commit/228205c))
- wip ([95df7de](https://github.com/stacksjs/bun-query-builder/commit/95df7de))
- wip ([3879c5b](https://github.com/stacksjs/bun-query-builder/commit/3879c5b))
- wip ([1c38d76](https://github.com/stacksjs/bun-query-builder/commit/1c38d76))
- wip ([f66d7ba](https://github.com/stacksjs/bun-query-builder/commit/f66d7ba))
- **deps**: update dependency @stacksjs/bumpx to ^0.1.69 (#27) ([8f0f751](https://github.com/stacksjs/bun-query-builder/commit/8f0f751)) ([#27](https://github.com/stacksjs/bun-query-builder/issues/27), [#27](https://github.com/stacksjs/bun-query-builder/issues/27))
- wip ([81dad92](https://github.com/stacksjs/bun-query-builder/commit/81dad92))
- wip ([63127d6](https://github.com/stacksjs/bun-query-builder/commit/63127d6))
- wip ([5ae5bb3](https://github.com/stacksjs/bun-query-builder/commit/5ae5bb3))
- wip ([76f777f](https://github.com/stacksjs/bun-query-builder/commit/76f777f))
- wip ([b108fa9](https://github.com/stacksjs/bun-query-builder/commit/b108fa9))
- wip ([8056fd5](https://github.com/stacksjs/bun-query-builder/commit/8056fd5))
- wip ([1deb364](https://github.com/stacksjs/bun-query-builder/commit/1deb364))
- wip ([dd4c4f4](https://github.com/stacksjs/bun-query-builder/commit/dd4c4f4))
- wip ([a956392](https://github.com/stacksjs/bun-query-builder/commit/a956392))
- wip ([2fc293d](https://github.com/stacksjs/bun-query-builder/commit/2fc293d))
- wip ([e84cc92](https://github.com/stacksjs/bun-query-builder/commit/e84cc92))
- wip ([5f09f24](https://github.com/stacksjs/bun-query-builder/commit/5f09f24))
- wip ([22ab39f](https://github.com/stacksjs/bun-query-builder/commit/22ab39f))
- wip ([0ca0242](https://github.com/stacksjs/bun-query-builder/commit/0ca0242))
- wip ([91c2d07](https://github.com/stacksjs/bun-query-builder/commit/91c2d07))
- **deps**: update all non-major dependencies (#23) ([0f92ae4](https://github.com/stacksjs/bun-query-builder/commit/0f92ae4)) ([#23](https://github.com/stacksjs/bun-query-builder/issues/23), [#23](https://github.com/stacksjs/bun-query-builder/issues/23))
- **deps**: update all non-major dependencies (#21) ([cc45e89](https://github.com/stacksjs/bun-query-builder/commit/cc45e89)) ([#21](https://github.com/stacksjs/bun-query-builder/issues/21), [#21](https://github.com/stacksjs/bun-query-builder/issues/21))
- **deps**: update dependency bun-plugin-dtsx to 0.21.12 (#22) ([e246400](https://github.com/stacksjs/bun-query-builder/commit/e246400)) ([#22](https://github.com/stacksjs/bun-query-builder/issues/22), [#22](https://github.com/stacksjs/bun-query-builder/issues/22))
- **deps**: update dependency buddy-bot to 0.9.4 (#24) ([c7975dc](https://github.com/stacksjs/bun-query-builder/commit/c7975dc)) ([#24](https://github.com/stacksjs/bun-query-builder/issues/24), [#24](https://github.com/stacksjs/bun-query-builder/issues/24))

### Contributors

- Chris <chrisbreuer93@gmail.com>
- glennmichael123 <gtorregosa@gmail.com>
- renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.2...HEAD)

### 🐛 Bug Fixes

- paths ([74980e3](https://github.com/stacksjs/bun-query-builder/commit/74980e3))

### 🧹 Chores

- wip ([91149a4](https://github.com/stacksjs/bun-query-builder/commit/91149a4))
- wip ([df0d966](https://github.com/stacksjs/bun-query-builder/commit/df0d966))
- wip ([6ec74c2](https://github.com/stacksjs/bun-query-builder/commit/6ec74c2))
- wip ([f128f1d](https://github.com/stacksjs/bun-query-builder/commit/f128f1d))
- wip ([569cffe](https://github.com/stacksjs/bun-query-builder/commit/569cffe))
- wip ([3078344](https://github.com/stacksjs/bun-query-builder/commit/3078344))
- wip ([bdecd45](https://github.com/stacksjs/bun-query-builder/commit/bdecd45))
- wip ([ab8b0e1](https://github.com/stacksjs/bun-query-builder/commit/ab8b0e1))
- wip ([8bab58c](https://github.com/stacksjs/bun-query-builder/commit/8bab58c))
- wip ([fd8d920](https://github.com/stacksjs/bun-query-builder/commit/fd8d920))
- wip ([eeaca24](https://github.com/stacksjs/bun-query-builder/commit/eeaca24))
- wip ([20a6aed](https://github.com/stacksjs/bun-query-builder/commit/20a6aed))
- wip ([f078ee0](https://github.com/stacksjs/bun-query-builder/commit/f078ee0))
- wip ([d07e0e9](https://github.com/stacksjs/bun-query-builder/commit/d07e0e9))
- wip ([265f330](https://github.com/stacksjs/bun-query-builder/commit/265f330))
- wip ([cce9c86](https://github.com/stacksjs/bun-query-builder/commit/cce9c86))
- wip ([d1c410e](https://github.com/stacksjs/bun-query-builder/commit/d1c410e))
- wip ([ad652ae](https://github.com/stacksjs/bun-query-builder/commit/ad652ae))
- wip ([da9a43c](https://github.com/stacksjs/bun-query-builder/commit/da9a43c))
- wip ([927cb0b](https://github.com/stacksjs/bun-query-builder/commit/927cb0b))
- wip ([203c906](https://github.com/stacksjs/bun-query-builder/commit/203c906))
- wip ([fd32a36](https://github.com/stacksjs/bun-query-builder/commit/fd32a36))
- wip ([83642f2](https://github.com/stacksjs/bun-query-builder/commit/83642f2))
- wip ([8387dbf](https://github.com/stacksjs/bun-query-builder/commit/8387dbf))
- wip ([f704ffd](https://github.com/stacksjs/bun-query-builder/commit/f704ffd))
- wip ([58529ac](https://github.com/stacksjs/bun-query-builder/commit/58529ac))
- wip ([8dfaaaa](https://github.com/stacksjs/bun-query-builder/commit/8dfaaaa))
- wip ([e04007e](https://github.com/stacksjs/bun-query-builder/commit/e04007e))
- wip ([d28bfb4](https://github.com/stacksjs/bun-query-builder/commit/d28bfb4))
- wip ([c44b728](https://github.com/stacksjs/bun-query-builder/commit/c44b728))
- wip ([7a4517e](https://github.com/stacksjs/bun-query-builder/commit/7a4517e))
- wip ([6bc1c4b](https://github.com/stacksjs/bun-query-builder/commit/6bc1c4b))
- wip ([5d1e727](https://github.com/stacksjs/bun-query-builder/commit/5d1e727))
- wip ([e6ebe5b](https://github.com/stacksjs/bun-query-builder/commit/e6ebe5b))
- wip ([ed96461](https://github.com/stacksjs/bun-query-builder/commit/ed96461))
- wip ([924a719](https://github.com/stacksjs/bun-query-builder/commit/924a719))
- wip ([51dca16](https://github.com/stacksjs/bun-query-builder/commit/51dca16))
- wip ([57ab5e6](https://github.com/stacksjs/bun-query-builder/commit/57ab5e6))
- wip ([712a443](https://github.com/stacksjs/bun-query-builder/commit/712a443))
- wip ([b4502b5](https://github.com/stacksjs/bun-query-builder/commit/b4502b5))
- wip ([ad59873](https://github.com/stacksjs/bun-query-builder/commit/ad59873))
- wip ([c66851e](https://github.com/stacksjs/bun-query-builder/commit/c66851e))
- wip ([34ba686](https://github.com/stacksjs/bun-query-builder/commit/34ba686))
- wip ([b383b03](https://github.com/stacksjs/bun-query-builder/commit/b383b03))
- wip ([550572b](https://github.com/stacksjs/bun-query-builder/commit/550572b))
- wip ([c31ab29](https://github.com/stacksjs/bun-query-builder/commit/c31ab29))
- wip ([3a232ab](https://github.com/stacksjs/bun-query-builder/commit/3a232ab))
- wip ([9209db0](https://github.com/stacksjs/bun-query-builder/commit/9209db0))
- wip ([55f06d9](https://github.com/stacksjs/bun-query-builder/commit/55f06d9))
- wip ([4638fd2](https://github.com/stacksjs/bun-query-builder/commit/4638fd2))
- wip ([7e48803](https://github.com/stacksjs/bun-query-builder/commit/7e48803))
- wip ([5124350](https://github.com/stacksjs/bun-query-builder/commit/5124350))
- wip ([082137d](https://github.com/stacksjs/bun-query-builder/commit/082137d))
- wip ([dc04242](https://github.com/stacksjs/bun-query-builder/commit/dc04242))
- wip ([2bf005d](https://github.com/stacksjs/bun-query-builder/commit/2bf005d))
- wip ([aca3099](https://github.com/stacksjs/bun-query-builder/commit/aca3099))
- wip ([46e3031](https://github.com/stacksjs/bun-query-builder/commit/46e3031))
- wip ([390801e](https://github.com/stacksjs/bun-query-builder/commit/390801e))
- wip ([c1c24fa](https://github.com/stacksjs/bun-query-builder/commit/c1c24fa))
- wip ([3e82779](https://github.com/stacksjs/bun-query-builder/commit/3e82779))
- wip ([5004bb4](https://github.com/stacksjs/bun-query-builder/commit/5004bb4))
- wip ([45b6374](https://github.com/stacksjs/bun-query-builder/commit/45b6374))
- wip ([cb7c361](https://github.com/stacksjs/bun-query-builder/commit/cb7c361))
- wip ([f86c816](https://github.com/stacksjs/bun-query-builder/commit/f86c816))
- wip ([365d506](https://github.com/stacksjs/bun-query-builder/commit/365d506))
- wip ([f66781f](https://github.com/stacksjs/bun-query-builder/commit/f66781f))
- wip ([7dbd89d](https://github.com/stacksjs/bun-query-builder/commit/7dbd89d))
- wip ([2ff8830](https://github.com/stacksjs/bun-query-builder/commit/2ff8830))
- wip ([4e23db3](https://github.com/stacksjs/bun-query-builder/commit/4e23db3))
- wip ([da12145](https://github.com/stacksjs/bun-query-builder/commit/da12145))
- wip ([632b98d](https://github.com/stacksjs/bun-query-builder/commit/632b98d))
- wip ([2217959](https://github.com/stacksjs/bun-query-builder/commit/2217959))
- wip ([5730af2](https://github.com/stacksjs/bun-query-builder/commit/5730af2))
- wip ([393afaf](https://github.com/stacksjs/bun-query-builder/commit/393afaf))
- wip ([6d22beb](https://github.com/stacksjs/bun-query-builder/commit/6d22beb))
- wip ([ecab098](https://github.com/stacksjs/bun-query-builder/commit/ecab098))
- wip ([db832aa](https://github.com/stacksjs/bun-query-builder/commit/db832aa))
- wip ([816b065](https://github.com/stacksjs/bun-query-builder/commit/816b065))
- wip ([e17a3d7](https://github.com/stacksjs/bun-query-builder/commit/e17a3d7))
- wip ([cf37b53](https://github.com/stacksjs/bun-query-builder/commit/cf37b53))
- wip ([2c283d8](https://github.com/stacksjs/bun-query-builder/commit/2c283d8))
- wip ([2af2ad7](https://github.com/stacksjs/bun-query-builder/commit/2af2ad7))
- wip ([6d38297](https://github.com/stacksjs/bun-query-builder/commit/6d38297))
- wip ([e668352](https://github.com/stacksjs/bun-query-builder/commit/e668352))
- wip ([9c3d880](https://github.com/stacksjs/bun-query-builder/commit/9c3d880))
- wip ([665b33f](https://github.com/stacksjs/bun-query-builder/commit/665b33f))
- wip ([2c56b8e](https://github.com/stacksjs/bun-query-builder/commit/2c56b8e))
- wip ([0908f67](https://github.com/stacksjs/bun-query-builder/commit/0908f67))
- wip ([222e272](https://github.com/stacksjs/bun-query-builder/commit/222e272))
- wip ([8fdd08a](https://github.com/stacksjs/bun-query-builder/commit/8fdd08a))
- wip ([df04479](https://github.com/stacksjs/bun-query-builder/commit/df04479))
- wip ([5f9f75a](https://github.com/stacksjs/bun-query-builder/commit/5f9f75a))
- wip ([cc8e1a8](https://github.com/stacksjs/bun-query-builder/commit/cc8e1a8))
- wip ([764e040](https://github.com/stacksjs/bun-query-builder/commit/764e040))
- wip ([741236d](https://github.com/stacksjs/bun-query-builder/commit/741236d))
- wip ([e9c62bd](https://github.com/stacksjs/bun-query-builder/commit/e9c62bd))
- wip ([ab75a10](https://github.com/stacksjs/bun-query-builder/commit/ab75a10))
- wip ([d33e32d](https://github.com/stacksjs/bun-query-builder/commit/d33e32d))
- wip ([4ce45fa](https://github.com/stacksjs/bun-query-builder/commit/4ce45fa))
- wip ([cb41835](https://github.com/stacksjs/bun-query-builder/commit/cb41835))
- wip ([228205c](https://github.com/stacksjs/bun-query-builder/commit/228205c))
- wip ([95df7de](https://github.com/stacksjs/bun-query-builder/commit/95df7de))
- wip ([3879c5b](https://github.com/stacksjs/bun-query-builder/commit/3879c5b))
- wip ([1c38d76](https://github.com/stacksjs/bun-query-builder/commit/1c38d76))
- wip ([f66d7ba](https://github.com/stacksjs/bun-query-builder/commit/f66d7ba))
- **deps**: update dependency @stacksjs/bumpx to ^0.1.69 (#27) ([8f0f751](https://github.com/stacksjs/bun-query-builder/commit/8f0f751)) ([#27](https://github.com/stacksjs/bun-query-builder/issues/27), [#27](https://github.com/stacksjs/bun-query-builder/issues/27))
- wip ([81dad92](https://github.com/stacksjs/bun-query-builder/commit/81dad92))
- wip ([63127d6](https://github.com/stacksjs/bun-query-builder/commit/63127d6))
- wip ([5ae5bb3](https://github.com/stacksjs/bun-query-builder/commit/5ae5bb3))
- wip ([76f777f](https://github.com/stacksjs/bun-query-builder/commit/76f777f))
- wip ([b108fa9](https://github.com/stacksjs/bun-query-builder/commit/b108fa9))
- wip ([8056fd5](https://github.com/stacksjs/bun-query-builder/commit/8056fd5))
- wip ([1deb364](https://github.com/stacksjs/bun-query-builder/commit/1deb364))
- wip ([dd4c4f4](https://github.com/stacksjs/bun-query-builder/commit/dd4c4f4))
- wip ([a956392](https://github.com/stacksjs/bun-query-builder/commit/a956392))
- wip ([2fc293d](https://github.com/stacksjs/bun-query-builder/commit/2fc293d))
- wip ([e84cc92](https://github.com/stacksjs/bun-query-builder/commit/e84cc92))
- wip ([5f09f24](https://github.com/stacksjs/bun-query-builder/commit/5f09f24))
- wip ([22ab39f](https://github.com/stacksjs/bun-query-builder/commit/22ab39f))
- wip ([0ca0242](https://github.com/stacksjs/bun-query-builder/commit/0ca0242))
- wip ([91c2d07](https://github.com/stacksjs/bun-query-builder/commit/91c2d07))
- **deps**: update all non-major dependencies (#23) ([0f92ae4](https://github.com/stacksjs/bun-query-builder/commit/0f92ae4)) ([#23](https://github.com/stacksjs/bun-query-builder/issues/23), [#23](https://github.com/stacksjs/bun-query-builder/issues/23))
- **deps**: update all non-major dependencies (#21) ([cc45e89](https://github.com/stacksjs/bun-query-builder/commit/cc45e89)) ([#21](https://github.com/stacksjs/bun-query-builder/issues/21), [#21](https://github.com/stacksjs/bun-query-builder/issues/21))
- **deps**: update dependency bun-plugin-dtsx to 0.21.12 (#22) ([e246400](https://github.com/stacksjs/bun-query-builder/commit/e246400)) ([#22](https://github.com/stacksjs/bun-query-builder/issues/22), [#22](https://github.com/stacksjs/bun-query-builder/issues/22))
- **deps**: update dependency buddy-bot to 0.9.4 (#24) ([c7975dc](https://github.com/stacksjs/bun-query-builder/commit/c7975dc)) ([#24](https://github.com/stacksjs/bun-query-builder/issues/24), [#24](https://github.com/stacksjs/bun-query-builder/issues/24))

### Contributors

- Chris <chrisbreuer93@gmail.com>
- glennmichael123 <gtorregosa@gmail.com>
- renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

### Contributors

- Adelino Ngomacha <adelinob335@gmail.com>
- Chris <chrisbreuer93@gmail.com>
- Glenn Michael Torregosa <gtorregosa@gmail.com>
- glennmichael123 <gtorregosa@gmail.com>
- renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

[Compare changes](https://github.com/stacksjs/bun-query-builder/compare/v0.1.0...HEAD)

### Contributors

- glennmichael123 <gtorregosa@gmail.com>

### Contributors

- Adelino Ngomacha <adelinob335@gmail.com>
- Chris <chrisbreuer93@gmail.com>
- glennmichael123 <gtorregosa@gmail.com>
