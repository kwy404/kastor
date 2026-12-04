<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/banner-dark.svg">
  <img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/banner.svg" alt="Banner de kastor: Kas, el castor ingeniero, junto al logotipo, el ORM de TypeScript para casi cualquier base de datos" width="100%">
</picture>

# kastor: el ORM de TypeScript para casi cualquier base de datos

**Esquema en TypeScript puro. Tipos inferidos mientras escribes. Sin paso de generación, sin motor binario.**

[![versión en npm](https://img.shields.io/npm/v/kastor-orm.svg)](https://www.npmjs.com/package/kastor-orm)
[![CI](https://github.com/kwy404/kastor/actions/workflows/ci.yml/badge.svg)](https://github.com/kwy404/kastor/actions/workflows/ci.yml)
[![Licencia: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/kwy404/kastor/blob/main/LICENSE)
[![tamaño del core: 22 kB gzip](https://img.shields.io/badge/core-22%20kB%20gzip-e2601e)](https://www.npmjs.com/package/kastor-orm)

[English](https://github.com/kwy404/kastor/blob/main/README.md) | [Português (Brasil)](https://github.com/kwy404/kastor/blob/main/i18n/README.pt-BR.md) | Español | [日本語](https://github.com/kwy404/kastor/blob/main/i18n/README.ja.md)

[Sitio web y playground en vivo](https://kwy404.github.io/kastor/es/) · [Referencia de la API](https://kwy404.github.io/kastor/api.html) · [Guías](https://kwy404.github.io/kastor/guides.html) · [Migrar a kastor](https://kwy404.github.io/kastor/migrate-to-kastor.html) · [Frameworks](https://kwy404.github.io/kastor/frameworks.html) · [npm](https://www.npmjs.com/package/kastor-orm)

</div>

kastor es un ORM de TypeScript de código abierto para PostgreSQL, CockroachDB, MySQL, MariaDB, SQLite (better-sqlite3, node:sqlite, bun:sqlite), libSQL y Turso, Cloudflare D1, SQL Server, Oracle y MongoDB. Escribes tu esquema como valores normales de TypeScript y el compilador de TypeScript infiere el tipo de cada fila mientras escribes: sin lenguaje de esquema, sin generación de código, sin motor que descargar. Las consultas son objetos conocidos (`where`, `include`, `select`), los includes anidados se cargan en una sola consulta con agregación JSON, las migraciones se calculan a partir de tu esquema y se guardan como archivos SQL legibles, y `npx kastor studio` abre un explorador de datos local.

El nombre viene de *castor*, la palabra latina para el animal del mismo nombre. Los castores construyen estructuras sólidas con troncos; kastor construye capas de datos sólidas con filas. Te presentamos a Kas, el ingeniero de la obra:

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/mascot-dark.svg">
  <img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/mascot.svg" alt="Kas, el castor ingeniero de kastor, con un casco amarillo, un rollo de planos bajo el brazo y un lápiz detrás de la oreja" width="200">
</picture>
</div>

## Tabla de contenido

- [Características](#características)
- [Inicio rápido](#inicio-rápido)
- [Bases de datos compatibles](#bases-de-datos-compatibles)
- [Esquema](#esquema)
- [Consultas](#consultas)
- [Escrituras y transacciones](#escrituras-y-transacciones)
- [SQL directo](#sql-directo)
- [Errores](#errores)
- [Migraciones y la CLI](#migraciones-y-la-cli)
- [Studio](#studio)
- [Migrar desde Prisma y otros ORM](#migrar-desde-prisma-y-otros-orm)
- [Usar con tu framework](#usar-con-tu-framework)
- [Referencia de la API](#referencia-de-la-api)
- [Preguntas frecuentes](#preguntas-frecuentes)
- [Comparación](#comparación)
- [El sitio web](#el-sitio-web)
- [Más proyectos de kwy404](#más-proyectos-de-kwy404)
- [Autor](#autor)
- [Licencia](#licencia)

## Características

| | | |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/schema.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/schema.svg" width="40" alt="Icono de esquema"></picture><br>**Esquema en TypeScript**<br>Tablas, columnas, índices y relaciones son valores normales. | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/no-codegen.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/no-codegen.svg" width="40" alt="Icono de sin generación de código"></picture><br>**Sin paso de generación**<br>Los tipos se infieren con la siguiente tecla. | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/one-query.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/one-query.svg" width="40" alt="Icono de consulta única"></picture><br>**Includes en una consulta**<br>Agregación JSON, nunca N+1. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/migrations.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/migrations.svg" width="40" alt="Icono de migraciones"></picture><br>**Migraciones automáticas**<br>Archivos SQL legibles, y la detección de renombrados pregunta primero. | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/studio.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/studio.svg" width="40" alt="Icono de Studio"></picture><br>**Studio**<br>Explora y edita datos, lee el diagrama ER. | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/errors.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/errors.svg" width="40" alt="Icono de errores"></picture><br>**Errores con pista**<br>Un código estable, un mensaje claro y la solución. |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/raw-sql.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/raw-sql.svg" width="40" alt="Icono de SQL directo"></picture><br>**SQL directo tipado**<br>Plantillas etiquetadas, los valores se convierten en parámetros. | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/adapters.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/adapters.svg" width="40" alt="Icono de adaptadores"></picture><br>**Trae tu propio driver**<br>Ningún driver incluido, ningún peso extra en tiempo de ejecución. | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/edge.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/edge.svg" width="40" alt="Icono de edge"></picture><br>**Serverless y edge**<br>Workers con D1, Turso, Neon, Bun y Deno. |

## Inicio rápido

```bash
npx kastor-orm init
```

El asistente te pregunta por tu base de datos, escribe `kastor.config.ts`, un esquema de ejemplo, un seed y `.env`, instala los paquetes y luego crea las tablas y ejecuta una primera consulta. Elige SQLite para no necesitar ningún servidor. Sin un terminal interactivo, pasa las respuestas como opciones: `npx kastor-orm init --db postgres --yes`.

kastor funciona en Node.js 18.18 o superior (el CI prueba 18, 20, 22 y 24), Bun, Deno y Cloudflare Workers.

El paquete de npm es `kastor-orm`; el proyecto y la CLI se llaman kastor. Ejecuta `npx kastor-orm init` antes de instalar el paquete; una vez instalado, la misma CLI también responde al nombre corto, como en `npx kastor migrate dev`.

Declara el esquema en `src/db/schema.ts`:

```ts
import { table, t, one, many, index } from 'kastor-orm'

export const users = table('users', {
  id: t.id(),
  email: t.string(255).unique(),
  name: t.string().nullable(),
  role: t.enum(['user', 'admin']).default('user'),
  createdAt: t.datetime().defaultNow(),
})

export const posts = table('posts', {
  id: t.id(),
  title: t.string(200),
  published: t.boolean().default(false),
  authorId: t.int().references(() => users.id, { onDelete: 'cascade' }),
}, { indexes: (p) => [index(p.authorId)] })

export const schema = { users, posts }

export const relations = ({ users, posts }: typeof schema) => ({
  users: { posts: many(posts) },
  posts: { author: one(users, { fields: ['authorId'], references: ['id'] }) },
})
```

Crea el cliente en `src/db/index.ts`:

```ts
import pg from 'pg'
import { kastor } from 'kastor-orm'
import { postgres } from 'kastor-orm/postgres'
import { schema, relations } from './schema'

export const db = kastor({
  adapter: postgres(new pg.Pool({ connectionString: process.env.DATABASE_URL })),
  schema,
  relations,
})
```

Crea las tablas y haz la consulta:

```bash
npx kastor migrate dev --name init
```

```ts
const authors = await db.users.findMany({
  where: { email: { endsWith: '@example.com' } },
  include: { posts: { where: { published: true }, take: 3 } },
})
// authors: { id: number; email: string; name: string | null; role: 'user' | 'admin';
//            createdAt: Date; posts: { id: number; title: string; ... }[] }[]
```

Prueba todo esto sin instalar nada en el [playground en vivo](https://kwy404.github.io/kastor/#playground): ejecuta el compilador real de kastor en tu navegador, muestra el tipo inferido y el SQL de cada base de datos lado a lado, y ejecuta la consulta en SQLite.

### CDN

La versión para etiqueta script expone todo el núcleo como la variable global `Kastor`, junto con el compilador SQL compartido, de modo que una página puede construir consultas y compilarlas a SQL sin base de datos, como hace el playground del sitio web. Ejecutar consultas requiere un runtime de servidor (Node.js, Bun, Deno o Workers) y un driver.

```html
<script src="https://cdn.jsdelivr.net/npm/kastor-orm@0.2.1/dist/kastor.js"></script>
<script>
  const { kastor, table, t, compileOnlyDialect, defineHooks, placeholderDollar, jsonPostgres } = Kastor
  const users = table('users', { id: t.id(), email: t.string(255).unique() })
  const dialect = compileOnlyDialect('postgres', defineHooks({ placeholder: placeholderDollar, json: jsonPostgres, returning: 'returning' }))
  const db = kastor({ adapter: { dialect, executor: {} }, schema: { users } })
  console.log(db.users.findMany({ where: { email: { endsWith: '@example.com' } } }).toSQL())
  // [{ sql: 'SELECT "t0"."id" AS "id", ... WHERE "t0"."email" LIKE $1 ESCAPE \'!\'', params: ['%@example.com'] }]
</script>
```

Versión como módulo ES: `https://cdn.jsdelivr.net/npm/kastor-orm@0.2.1/dist/kastor.browser.js`.

## Bases de datos compatibles

kastor no incluye drivers. Instala el que uses y pasa su instancia al adaptador.

| Base de datos | Import | Qué pasar | Los includes se compilan a |
| --- | --- | --- | --- |
| PostgreSQL (también Neon, Supabase, Vercel Postgres) | `kastor-orm/postgres` | `postgres(new pg.Pool(...))` | `json_agg` + `json_build_object` |
| CockroachDB | `kastor-orm/cockroach` | `cockroach(new pg.Pool(...))` | `json_agg` + `json_build_object` |
| MySQL (también PlanetScale) | `kastor-orm/mysql` | `mysql(mysql2.createPool(...))` | `JSON_ARRAYAGG` + `JSON_OBJECT` |
| MariaDB | `kastor-orm/mariadb` | `mariadb(mariadb.createPool(...))` | `JSON_ARRAYAGG` + `JSON_OBJECT` |
| SQLite (better-sqlite3, node:sqlite, bun:sqlite) | `kastor-orm/sqlite` | `sqlite(new Database('app.db'))` | `json_group_array` + `json_object` |
| libSQL y Turso | `kastor-orm/libsql` | `libsql(createClient({ url, authToken }))` | `json_group_array` + `json_object` |
| Cloudflare D1 | `kastor-orm/d1` | `d1(env.DB)` | `json_group_array` + `json_object` |
| SQL Server y Azure SQL | `kastor-orm/mssql` | `mssql(await new sql.ConnectionPool(...).connect())` | `FOR JSON PATH` |
| Oracle | `kastor-orm/oracle` | `oracle(await oracledb.createPool(...))` | `JSON_ARRAYAGG` + `JSON_OBJECT` |
| MongoDB | `kastor-orm/mongodb` | `mongodb(client.db('app'))` | pipelines con `$lookup` (las claves son cadenas de ObjectId por defecto, `{ ids: 'int' }` para números) |

Los adaptadores comparten una suite de conformidad que se ejecuta contra bases de datos reales en el CI. Consulta la [matriz de compatibilidad](https://kwy404.github.io/kastor/#databases) para ver la sintaxis de returning, upsert y paginación de cada base de datos, y [Empieza en 60 segundos](https://kwy404.github.io/kastor/#start) para cada una de ellas.

## Esquema

```ts
import { table, t, index, uniqueIndex } from 'kastor-orm'
import type { InferSelect, InferInsert } from 'kastor-orm'

export const posts = table('posts', {
  id: t.uuid().primaryKey().defaultRandom(),
  slug: t.string(120),
  siteId: t.int(),
  body: t.text().nullable(),
  meta: t.json<{ tags: string[] }>().nullable(),
  price: t.decimal(10, 2).default('0.00'),
  publishedAt: t.datetime().map('published_at').nullable(),
}, {
  indexes: (p) => [uniqueIndex(p.siteId, p.slug), index(p.publishedAt).desc()],
})

type Post = InferSelect<typeof posts>     // what queries return
type NewPost = InferInsert<typeof posts>  // what create accepts
```

| Builder | Tipo de TypeScript | Builder | Tipo de TypeScript |
| --- | --- | --- | --- |
| `t.id()` | `number` (clave con autoincremento) | `t.boolean()` | `boolean` |
| `t.bigId()` | `bigint` (clave con autoincremento) | `t.datetime()` | `Date` |
| `t.uuid()` | `string` | `t.date()` | `string` (`YYYY-MM-DD`) |
| `t.string(len?)` | `string` | `t.time()` | `string` (`HH:MM:SS`) |
| `t.text()` | `string` | `t.json<T>()` | `T` |
| `t.int()` | `number` | `t.bytes()` | `Uint8Array` |
| `t.bigint()` | `bigint` | `t.enum(['a', 'b'])` | `'a' \| 'b'` |
| `t.float()` | `number` | `t.decimal(p, s)` | `string` (exacto) |

Modificadores: `.nullable()`, `.default(value)`, `.defaultNow()`, `.defaultRandom()`, `.defaultSql('...')`, `.unique()`, `.primaryKey()`, `.references(() => other.col, { onDelete, onUpdate })`, `.map('db_column')`, `.nativeType('varchar(64)')`. Opciones de tabla: `indexes`, `primaryKey` (claves compuestas) y `softDelete: 'deletedAt'`. Los builders de índice aceptan `.unique()`, `.name('...')` y `.desc()` (todas las columnas) o `.desc(p.col)` (algunas columnas) para el orden descendente.

Las relaciones se declaran junto al cliente, así que las tablas nunca se importan entre sí en ciclo: `one(target, { fields, references })`, `many(target)` y `many(target, { through: joinTable })` para muchos a muchos.

## Consultas

Cada modelo tiene `findMany`, `findFirst`, `findFirstOrThrow`, `findUnique`, `findUniqueOrThrow`, `findPage`, `count`, `aggregate` y `groupBy`, con `where`, `select`, `include`, `orderBy`, `take`, `skip`, `cursor` y `distinct`.

```ts
const page = await db.posts.findMany({
  where: {
    published: true,
    OR: [{ title: { contains: 'orm', mode: 'insensitive' } }, { views: { gte: 100 } }],
    author: { is: { role: 'admin' } },
    tags: { some: { name: 'typescript' } },
  },
  include: {
    author: { select: { name: true } },
    tags: true,
    _count: { select: { comments: true } },
  },
  orderBy: { createdAt: 'desc' },
  take: 20,
})
```

Filtros: `equals`, `not`, `in`, `notIn`, `lt`, `lte`, `gt`, `gte`, `contains`, `startsWith`, `endsWith`, `mode: 'insensitive'`, `AND`, `OR`, `NOT`, filtros de relación `some`, `every`, `none`, `is`, `isNot`, y comprobaciones de nulos. Las consultas son perezosas: no se ejecuta nada hasta que usas `await`, y `query.toSQL()` devuelve las sentencias sin ejecutarlas.

En SQLite, `mode: 'insensitive'` usa el `LOWER()` de SQLite, que solo convierte letras ASCII (`É` y `é` no coinciden). Pasa `sqlite(db, { unicodeCase: true })` con better-sqlite3 o node:sqlite (Node 22.13 y posteriores) para reemplazar `LOWER()` y `UPPER()` en esa conexión por versiones compatibles con Unicode. En libSQL, D1 y bun:sqlite, mantén una copia de la columna en minúsculas (escrita con `toLowerCase()`) y filtra por ella.

## Escrituras y transacciones

```ts
const user = await db.users.create({
  data: { email: 'kas@example.com', posts: { create: [{ title: 'First log' }] } },
  include: { posts: true },
})

await db.posts.update({ where: { id: 1 }, data: { views: { increment: 1 } } })
await db.users.upsert({ where: { email }, create: { email, name }, update: { name } })
await db.posts.deleteMany({ where: { published: false } })

await db.$transaction(async (tx) => {
  const order = await tx.orders.create({ data: { userId, total } })
  await tx.stock.update({ where: { sku }, data: { count: { decrement: 1 } } })
  return order
})

await db.$transaction([db.sessions.deleteMany({ where: { userId } }), db.users.delete({ where: { id: userId } })])
```

También están `createMany`, `createManyAndReturn`, `updateMany`, `delete` y, en tablas con soft delete, `restore`, `hardDelete` y `hardDeleteMany`.

## SQL directo

```ts
import { sql } from 'kastor-orm'

const rows = await db.$sql<{ day: string; signups: number }>`
  select date(created_at) as day, count(*) as signups
  from users where created_at >= ${since} group by day order by day
`
const changed = await db.$execute`update posts set views = 0 where author_id = ${id}`
const recent = await db.posts.findMany({ where: { AND: [sql`length(title) > ${10}`] } })
```

Los valores de la plantilla siempre se convierten en parámetros. `sql.raw`, `sql.join` y `sql.ident` construyen fragmentos.

## Errores

Todo fallo es un `KastorError` con un `code` estable, un `message` en inglés claro, un `hint` con la solución, `meta` y el error del driver como `cause`.

```ts
import { isKastorError } from 'kastor-orm'

try {
  await db.users.create({ data: { email } })
} catch (e) {
  if (isKastorError(e) && e.code === 'UNIQUE_VIOLATION') console.log(e.message, e.hint)
}
```

Códigos: `UNIQUE_VIOLATION`, `FOREIGN_KEY_VIOLATION`, `NOT_NULL_VIOLATION`, `CHECK_VIOLATION`, `SERIALIZATION_FAILURE`, `DEADLOCK`, `CONNECTION_FAILED`, `TIMEOUT`, `NOT_FOUND` y más, los mismos en todas las bases de datos.

## Migraciones y la CLI

`kastor.config.ts`:

```ts
import pg from 'pg'
import { defineConfig } from 'kastor-orm'
import { postgres } from 'kastor-orm/postgres'

export default defineConfig({
  schema: './src/db/schema.ts',
  adapter: () => postgres(new pg.Pool({ connectionString: process.env.DATABASE_URL })),
  migrations: './kastor/migrations',
  seed: './src/db/seed.ts',
})
```

| Comando | Qué hace |
| --- | --- |
| `npx kastor-orm init` | Te pregunta por tu base de datos, escribe `kastor.config.ts`, un esquema de ejemplo y un seed, instala los paquetes y ejecuta una primera consulta (`--db`, `--yes`, `--no-install`, `--no-run`) |
| `npx kastor migrate dev --name <name>` | Compara el esquema con la base de datos, escribe `kastor/migrations/<timestamp>_<name>/migration.sql` y lo aplica. Un posible renombrado es una pregunta, nunca un borrado silencioso. `--create-only`, `--rename users.name:fullName`, `--accept-data-loss` |
| `npx kastor migrate baseline` | Adopta una base de datos existente: registra su esquema como la primera migración sin ejecutarla (`--name init`, `--from-prisma prisma/migrations`) |
| `npx kastor migrate deploy` | Aplica las migraciones pendientes (CI y producción) |
| `npx kastor migrate status` | Lista las migraciones aplicadas y pendientes |
| `npx kastor migrate reset` | Borra todo, aplica todas las migraciones de nuevo y ejecuta el seed |
| `npx kastor db push` | Sincroniza el esquema sin archivo de migración, para prototipos |
| `npx kastor db pull` | Genera un esquema de TypeScript a partir de una base de datos existente (`--out`, `--print`) |
| `npx kastor db seed` | Ejecuta el archivo de seed |
| `npx kastor import prisma` | Convierte schema.prisma en un esquema de kastor para la misma base de datos e imprime un informe (`--schema`, `--out`, `--config`) |
| `npx kastor studio` | Abre el studio local |
| `npx kastor doctor` | Revisa la configuración, la conexión, el drift y las migraciones pendientes |

Lee [las migraciones de bases de datos explicadas](https://kwy404.github.io/kastor/database-migrations-explained.html) para ver el flujo completo.

## Studio

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/docs/assets/studio-data-dark.png">
  <img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/docs/assets/studio-data-light.png" alt="El studio de kastor explorando la tabla posts: filtros, filas, claves foráneas y acciones" width="100%">
</picture>

`npx kastor studio` abre una interfaz web local: explora todas las tablas, filtra y busca, agrega, edita y elimina filas, sigue las claves foráneas y lee el diagrama de toda la base de datos. La página Queries lista el SQL de las consultas recientes con sus parámetros y su duración. Se ejecuta en 127.0.0.1 detrás de un token de sesión privado, y `--read-only` protege los datos que no debes tocar.

## Migrar desde Prisma y otros ORM

Tu base de datos y tus datos se quedan donde están. kastor lee el esquema que ya tienes, registra la base de datos como su primera migración sin ejecutar nada, y se encarga de todo a partir de ahí.

```bash
npm i kastor-orm pg
npx kastor import prisma --config                               # schema.prisma to src/db/schema.ts, plus a report
npx kastor migrate baseline --from-prisma prisma/migrations     # adopt the database, keep Prisma's history
npx kastor migrate dev                                          # should say: Already in sync
```

La importación conserva los nombres de los modelos, así que la mayoría de las llamadas de Prisma Client solo cambian la primera palabra:

```ts
// Before: prisma.post.findMany({ where: { published: true }, include: { author: true }, take: 20 })
const posts = await db.post.findMany({ where: { published: true }, include: { author: true }, take: 20 })

// Before: prisma.$queryRaw`select count(*) from "Post"`
const [row] = await db.$sql<{ n: number }>`select count(*)::int as n from "Post"`
```

Desde cualquier otro ORM o lenguaje, `npx kastor db pull` genera el esquema de TypeScript a partir de la base de datos en uso y `npx kastor migrate baseline --name init` la adopta. Guías paso a paso con tablas de equivalencias y advertencias:

| Si vienes de | Guía | Cómo empieza |
| --- | --- | --- |
| Prisma | [Migrar desde Prisma](https://kwy404.github.io/kastor/migrate-from-prisma.html) | `npx kastor import prisma`, y luego `migrate baseline --from-prisma` conserva el historial |
| Drizzle ORM | [Migrar desde Drizzle ORM](https://kwy404.github.io/kastor/migrate-from-drizzle.html) | `db pull`, y luego `migrate baseline` |
| TypeORM | [Migrar desde TypeORM](https://kwy404.github.io/kastor/migrate-from-typeorm.html) | las entities y los repositories pasan a `table()` y al cliente |
| Sequelize | [Migrar desde Sequelize](https://kwy404.github.io/kastor/migrate-from-sequelize.html) | los models y `Op` pasan a tipos inferidos y objetos `where` |
| Knex | [Migrar desde Knex](https://kwy404.github.io/kastor/migrate-from-knex.html) | las cadenas del builder pasan a consultas tipadas, SQL directo con `$sql` |
| Mongoose | [Migrar desde Mongoose](https://kwy404.github.io/kastor/migrate-from-mongoose.html) | los schemas y `populate` pasan a `table()` e `include` en MongoDB |
| Laravel Eloquent (PHP) | [Migrar desde Laravel Eloquent](https://kwy404.github.io/kastor/migrate-from-laravel-eloquent.html) | lleva un servicio a TypeScript, o comparte la base de datos con Laravel |
| Django ORM (Python) | [Migrar desde Django ORM](https://kwy404.github.io/kastor/migrate-from-django-orm.html) | lleva un servicio a TypeScript, o comparte la base de datos con Django |
| Rails Active Record (Ruby) | [Migrar desde Rails Active Record](https://kwy404.github.io/kastor/migrate-from-rails-active-record.html) | lleva un servicio a TypeScript, o comparte la base de datos con Rails |

Todos los caminos, más los comandos en un solo lugar: [Migrar a kastor](https://kwy404.github.io/kastor/migrate-to-kastor.html).

## Usar con tu framework

kastor se ejecuta en el servidor. Crea un cliente por proceso (o por solicitud en Workers), impórtalo solo desde código de servidor y reutilízalo entre los hot reloads.

**Next.js (App Router)**: reutiliza el cliente entre los hot reloads y consulta desde server components y server actions. Un proyecto inicial completo con SQLite está en [examples/nextjs](https://github.com/kwy404/kastor/tree/main/examples/nextjs).

```ts
// src/db/index.ts
const create = () => kastor({ adapter: postgres(new pg.Pool({ connectionString: process.env.DATABASE_URL })), schema, relations })
const g = globalThis as unknown as { db?: ReturnType<typeof create> }
export const db = g.db ?? create()
if (process.env.NODE_ENV !== 'production') g.db = db
```

```tsx
// app/posts/page.tsx (a React server component)
import { db } from '@/db'

export default async function Posts() {
  const posts = await db.posts.findMany({ include: { author: true }, take: 20 })
  return <ul>{posts.map((p) => <li key={p.id}>{p.title} by {p.author.email}</li>)}</ul>
}
```

**Cloudflare Workers y Hono**: los bindings llegan con cada solicitud, así que crea el cliente ahí. Envolver un binding no abre ninguna conexión.

```ts
app.get('/posts', async (c) => {
  const db = kastor({ adapter: d1(c.env.DB), schema, relations })
  return c.json(await db.posts.findMany({ where: { published: true }, take: 20 }))
})
```

**NestJS**: registra el cliente como provider en un módulo global e inyéctalo.

```ts
@Global()
@Module({ providers: [{ provide: KASTOR, useFactory: () => createDb(process.env.DATABASE_URL!) }], exports: [KASTOR] })
export class DbModule {}
```

Cada guía (en inglés) cubre la estructura del proyecto, la reutilización de conexiones en hot reload y serverless, las variables de entorno y las migraciones en el CI y en el despliegue:

| Framework | Guía | Aspectos destacados |
| --- | --- | --- |
| Next.js App Router | [kastor con Next.js App Router](https://kwy404.github.io/kastor/nextjs-app-router-orm.html) | server components, server actions, route handlers, edge con Neon, Turso o D1 |
| Nuxt | [kastor con Nuxt](https://kwy404.github.io/kastor/nuxt-orm.html) | rutas de servidor de Nitro, runtimeConfig |
| SvelteKit | [kastor con SvelteKit](https://kwy404.github.io/kastor/sveltekit-orm.html) | load functions, form actions, $lib/server |
| Remix y React Router | [kastor con Remix y React Router](https://kwy404.github.io/kastor/remix-react-router-orm.html) | loaders y actions en un módulo .server |
| Astro | [kastor con Astro](https://kwy404.github.io/kastor/astro-orm.html) | páginas bajo demanda, endpoints, actions |
| NestJS | [kastor con NestJS](https://kwy404.github.io/kastor/nestjs-orm.html) | un módulo global y un provider |
| Express | [kastor con Express](https://kwy404.github.io/kastor/express-orm.html) | middleware de errores, apagado ordenado |
| Fastify | [kastor con Fastify](https://kwy404.github.io/kastor/fastify-orm.html) | un plugin con un decorator tipado |
| Hono | [kastor con Hono](https://kwy404.github.io/kastor/hono-orm.html) | Node, Bun, Deno y Workers |
| AdonisJS | [kastor con AdonisJS](https://kwy404.github.io/kastor/adonisjs-orm.html) | un módulo de servicio junto a Lucid o en su lugar |
| Bun | [kastor con Bun](https://kwy404.github.io/kastor/bun-orm.html) | bun:sqlite, Bun.serve |
| Deno | [kastor con Deno](https://kwy404.github.io/kastor/deno-orm.html) | npm specifiers, Deno.serve |
| Cloudflare Workers | [kastor con Cloudflare Workers](https://kwy404.github.io/kastor/cloudflare-workers-orm.html) | D1, Hyperdrive, Turso |
| Electron | [kastor con Electron](https://kwy404.github.io/kastor/electron-sqlite-orm.html) | SQLite en el proceso principal, IPC tipado |
| AWS Lambda | [kastor con AWS Lambda](https://kwy404.github.io/kastor/aws-lambda-orm.html) | reutilización de conexiones, RDS Proxy |

**React** con Vite SSR, **Vue** y **Angular** con SSR siguen la misma regla: consulta desde código de servidor (loaders, rutas de servidor, el servidor Express que genera `@angular/ssr`) y envía datos simples a los componentes. Hay configuraciones breves para cada framework en la [página de frameworks](https://kwy404.github.io/kastor/frameworks.html).

## Referencia de la API

| Export | Qué es |
| --- | --- |
| `kastor({ adapter, schema, relations?, log? })` | Crea el cliente |
| `table(name, columns, options?)` | Declara una tabla |
| `t` | Builders de columna |
| `index(...cols)`, `uniqueIndex(...cols)` | Builders de índice para `table(..., { indexes })` |
| `one(target, config?)`, `many(target, config?)` | Relaciones |
| `sql` | Plantilla etiquetada para fragmentos de SQL directo |
| `KastorError`, `isKastorError(e)` | Errores con `code`, `message`, `hint` |
| `toSchemaIR(schema)` | El esquema como JSON simple |
| `defineConfig(config)` | `kastor.config.ts` tipado |
| `defineSeed<Db>(fn)`, `factory(db.users, ({ seq }) => data)` | Seeds y factories para pruebas |
| `InferSelect`, `InferInsert`, `KastorClient` | Tipos |

Cliente: `db.<model>.<method>(...)`, `db.$transaction`, `db.$sql`, `db.$execute`, `db.$schema`, `db.$dialect`, `db.$disconnect()`. La referencia completa con todas las opciones está en [kwy404.github.io/kastor/api.html](https://kwy404.github.io/kastor/api.html).

## Preguntas frecuentes

### ¿Un proyecto puede usar PostgreSQL, MySQL y SQLite?
Sí. El esquema y la API de consultas son los mismos en todas las bases de datos. kastor compila las mismas consultas para cada dialecto, así que pasar de SQLite en las pruebas a PostgreSQL en producción es un cambio de adaptador, no de código.

### ¿Hay un paso de generación?
No. kastor infiere todos los tipos del esquema con el compilador de TypeScript, así que no existe un comando `generate` ni un cliente generado que mantener sincronizado. Pruébalo en el [playground](https://kwy404.github.io/kastor/#playground).

### ¿Cómo se cargan las relaciones?
Usa `include`. kastor carga las relaciones anidadas en una sola sentencia por llamada: agregación JSON en todas las bases de datos SQL, etapas `$lookup` en un solo pipeline en MongoDB. Lee [cómo evitar las consultas N+1](https://kwy404.github.io/kastor/avoid-n-plus-1-queries.html).

### ¿Es compatible con SQL Server y Oracle?
kastor es compatible con ambos mediante los drivers `mssql` y `oracledb`: OUTPUT y MERGE en SQL Server, FETCH FIRST y MERGE en Oracle. Consulta la [matriz de compatibilidad de bases de datos](https://kwy404.github.io/kastor/#databases).

### ¿Funciona en Cloudflare D1 y Turso?
Sí: `d1(env.DB)` dentro de un Worker y `libsql(createClient(...))` para Turso. Consulta [kastor con Cloudflare Workers](https://kwy404.github.io/kastor/cloudflare-workers-orm.html).

### ¿MongoDB usa la misma API?
Sí. El adaptador de MongoDB de kastor usa el mismo esquema y la misma API de consultas, y compila los includes a pipelines con `$lookup`. Consulta la [matriz de compatibilidad de bases de datos](https://kwy404.github.io/kastor/#databases).

### ¿Funciona con una base de datos existente?
Sí. `npx kastor db pull` genera el esquema de TypeScript a partir de la base de datos en uso, relaciones incluidas, y `npx kastor migrate baseline` registra la base de datos como la primera migración sin modificarla. Si vienes de Prisma, `npx kastor import prisma` convierte schema.prisma directamente. Consulta [Migrar a kastor](https://kwy404.github.io/kastor/migrate-to-kastor.html).

## Comparación

Cada ORM toma decisiones distintas, así que esta tabla compara enfoques, no productos. Consulta la documentación de cada herramienta para ver los detalles actuales.

|  | kastor | ORM con cliente generado | Query builders SQL first | ORM con decorators |
| --- | --- | --- | --- | --- |
| Dónde vive el esquema | TypeScript | Un archivo de esquema en su propio lenguaje | TypeScript | Clases con decorators |
| Tipos tras cambiar el esquema | Inferidos con la siguiente tecla | Después de un comando de generación | Inferidos | Declarados a mano |
| Relaciones anidadas | Una consulta por llamada raíz | Depende | Depende de la API | Joins o consultas adicionales |
| Migraciones a partir del esquema | Integradas, la detección de renombrados pregunta primero | Normalmente integradas | Normalmente un kit aparte | Normalmente integradas |
| La misma API en SQL y MongoDB | Sí | Depende | Normalmente solo SQL | Depende |
| Dependencias en tiempo de ejecución | Cero (trae tu driver) | Depende | Pocas | Varias |

## El sitio web

El [sitio web](https://kwy404.github.io/kastor/) se genera con `scripts/build-site.mjs` en `docs/`. Está hecho con Monsoon, Voodoo.js y glyphfox: [Monsoon](https://kwy404.github.io/monsoon/) para la base de CSS, [Voodoo.js](https://kwy404.github.io/Voodoo.js/) para las partes interactivas y [glyphfox](https://kwy404.github.io/glyphfox/) para los iconos. Está disponible en inglés, portugués, español y japonés.

## Más proyectos de kwy404

- [Monsoon](https://kwy404.github.io/monsoon/): CSS utility-first sin paso de build
- [Voodoo.js](https://kwy404.github.io/Voodoo.js/): atributos reactivos para HTML simple
- [glyphfox](https://kwy404.github.io/glyphfox/): iconos que se mueven, se transforman y se fusionan
- [breakhound](https://kwy404.github.io/breakhound/): encuentra errores en cualquier biblioteca de JavaScript automáticamente
- [vueleap](https://kwy404.github.io/vueleap/): migración de Vue 2 a Vue 3
- [graphemely](https://kwy404.github.io/graphemely/): utilidades de cadenas que respetan los grafemas
- [numberparrot](https://kwy404.github.io/numberparrot/): interpreta números en formatos locales
- [edgegoat](https://kwy404.github.io/edgegoat/): entradas de casos límite para pruebas en JavaScript
- [cookieowl](https://kwy404.github.io/cookieowl/): un banner de consentimiento de cookies que bloquea los rastreadores antes del consentimiento
- [installkite](https://kwy404.github.io/installkite/): convierte cualquier sitio web en una PWA instalable que funciona sin conexión
- [a11ymedic](https://kwy404.github.io/a11ymedic/): revisiones de accesibilidad con la corrección exacta
- [fontsketch](https://kwy404.github.io/fontsketch/): crea tu propia fuente en el navegador

## Autor

Creado por **Alexandre Kohler** ([GitHub](https://github.com/kwy404) y [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)).

Se agradecen las contribuciones: lee [CONTRIBUTING.md](https://github.com/kwy404/kastor/blob/main/CONTRIBUTING.md) y la [política de seguridad](https://github.com/kwy404/kastor/blob/main/SECURITY.md). Las notas de versión están en [CHANGELOG.md](https://github.com/kwy404/kastor/blob/main/CHANGELOG.md).

## Licencia

[MIT](https://github.com/kwy404/kastor/blob/main/LICENSE) © 2026 Alexandre Kohler
