# Changelog

All notable changes to kastor are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.1] - 2026-12-04

### Fixed

- `createManyAndReturn` returns rows in the order they were passed, also when rows that set different columns are written in separate statements.
- `findPage` and cursor paging no longer skip or repeat rows when the sort column has NULLs. NULLs sort where each database puts them (last ascending on PostgreSQL, CockroachDB and Oracle, first elsewhere) and the cursor follows the same rule.
- Validation errors say an invalid `Date` is invalid instead of calling it a Date.
- `kastor studio` names the configured port when it is already taken, instead of a raw `EADDRINUSE`.

### Changed

- CI runs on the current majors of `actions/checkout` and `actions/setup-node` (v7) and tests Node 18, 20, 22 and 24.
- New website: the timber yard printed in linocut (birch paper, walnut ink, ember and river teal) with a light and dark theme that both survive forced dark browsers, home pages in English, Portuguese, Spanish and Japanese, a hero where every stamped log end opens the columns of its table, a database picker that re-brands the crate, and the migration history as growth rings on an end grain slice. Every picker and switch is a custom accessible control. New Open Graph and social preview images. Built with Monsoon, Voodoo.js 1.1.1 and glyphfox.
- The playground compiles with the real package version and its messages follow the page language.
- README: supported Node versions and a note on how the website is built; the Portuguese README follows.
- Removed the working notes from the repository root.

## [0.2.0] - 2026-10-17

### Added

- `npx kastor-orm init` is now a short wizard: it asks for the database, writes the config, a sample schema, a seed and `.env`, installs the packages with the package manager in use, then creates the tables and runs a first query. `--db`, `--yes`, `--no-install` and `--no-run` answer the questions without a terminal.
- The studio has a Queries page that lists the SQL it ran, with parameters, timing and the action that caused each statement.
- The studio follows special dates (New Year, Carnival, Easter, Valentine's, Festa Junina, Halloween and Christmas) with a seasonal accent and Kas in costume, behind a switch that remembers the choice.
- A Next.js App Router starter on SQLite in `examples/nextjs`.
- Docs site: a five step tutorial in the playground, a database picker that every example on the page follows, and the same special date themes.

### Changed

- The studio season switch stays compact on phones.
- README and docs cover the init wizard, the studio query log and the Next.js starter, and README links point at pages that exist.
- Docs site: guides with plain titles and no keyword lists, no pages framed around other product names, and the CDN snippets pin `kastor-orm@0.2.0`.
- Shorter package description and keywords.

### Fixed

- Buttons inside guide prose keep their own colors (the playground button text matched its background), and the New badge and lifecycle card kickers have more contrast. `scripts/site/contrast.mjs` checks every interactive element in light and dark.

## [0.1.1] - 2026-10-14

### Fixed

- README badges: removed download and size badges that cannot render for a brand new package, and the install size link that pointed at the wrong package name.

## [0.1.0] - 2026-10-13

Published on npm as `kastor-orm` (`npm i kastor-orm`, imports from `kastor-orm` and `kastor-orm/<adapter>`). The project, the repository and the CLI keep the name kastor: the package installs both a `kastor` and a `kastor-orm` command.

### Added

- Schema in plain TypeScript: `table()`, the `t` column builders (`id`, `bigId`, `uuid`, `string`, `text`, `int`, `bigint`, `float`, `decimal`, `boolean`, `datetime`, `date`, `time`, `json`, `bytes`, `enum`), modifiers, indexes, composite primary keys, soft delete and relations with `one()` and `many()`, including many to many through a join table.
- Types inferred from the schema with no generate step: `InferSelect`, `InferInsert` and fully typed results for `select` and nested `include`.
- The client: `findMany`, `findFirst`, `findFirstOrThrow`, `findUnique`, `findUniqueOrThrow`, `findPage`, `create`, `createMany`, `createManyAndReturn`, `update`, `updateMany`, `upsert`, `delete`, `deleteMany`, `count`, `aggregate` and `groupBy`, with filters, relation filters, ordering, pagination, cursors, distinct and nested writes.
- Nested includes in one query per root call with JSON aggregation, and an IN list fallback with one query per include level.
- Transactions (callback and batch), typed raw SQL with `$sql` and `$execute`, the `sql` fragment tag, lazy queries with `toSQL()`.
- `KastorError` with stable codes, plain English messages and hints, the same on every database.
- Adapters for PostgreSQL, CockroachDB, MySQL, MariaDB, SQLite (better-sqlite3, node:sqlite, bun:sqlite), libSQL and Turso, Cloudflare D1, SQL Server, Oracle and MongoDB. No bundled drivers.
- Migrations: schema diff with rename detection, readable `migration.sql` files, `migrate dev`, `migrate deploy`, `migrate status`, `migrate reset`, `db push`, `db pull` (introspection into a TypeScript schema) and `db seed`.
- `npx kastor studio`, a local web UI to browse and edit data with an ER diagram, and `npx kastor doctor`.
- `defineConfig`, `defineSeed` and `factory` for configuration, seeds and test data.
- Browser builds of the core: `dist/kastor.browser.js` (ESM) and `dist/kastor.js` (global `Kastor`).
- Docs site with a live playground, 14 guides in English and 4 in Portuguese, and Kas the beaver.

[Unreleased]: https://github.com/kwy404/kastor/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/kwy404/kastor/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/kwy404/kastor/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/kwy404/kastor/releases/tag/v0.1.1
[0.1.0]: https://github.com/kwy404/kastor/releases/tag/v0.1.0
