<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/banner-dark.svg">
  <img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/banner.svg" alt="kastorのバナー: ロゴの隣に立つビーバーのエンジニアKasと、ほぼすべてのデータベースに対応するTypeScript ORM" width="100%">
</picture>

# kastor: ほぼすべてのデータベースに対応するTypeScript ORM

**スキーマは素のTypeScriptで記述。型は入力と同時に推論。生成ステップもバイナリエンジンも不要です。**

[![npmのバージョン](https://img.shields.io/npm/v/kastor-orm.svg)](https://www.npmjs.com/package/kastor-orm)
[![CI](https://github.com/kwy404/kastor/actions/workflows/ci.yml/badge.svg)](https://github.com/kwy404/kastor/actions/workflows/ci.yml)
[![ライセンス: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/kwy404/kastor/blob/main/LICENSE)
[![コアサイズ: 22 kB gzip](https://img.shields.io/badge/core-22%20kB%20gzip-e2601e)](https://www.npmjs.com/package/kastor-orm)

[English](https://github.com/kwy404/kastor/blob/main/README.md) | [Português (Brasil)](https://github.com/kwy404/kastor/blob/main/i18n/README.pt-BR.md) | [Español](https://github.com/kwy404/kastor/blob/main/i18n/README.es.md) | 日本語

[ウェブサイトとライブプレイグラウンド](https://kwy404.github.io/kastor/ja/) · [APIリファレンス](https://kwy404.github.io/kastor/api.html) · [ガイド](https://kwy404.github.io/kastor/guides.html) · [kastorへの移行](https://kwy404.github.io/kastor/migrate-to-kastor.html) · [フレームワーク](https://kwy404.github.io/kastor/frameworks.html) · [npm](https://www.npmjs.com/package/kastor-orm)

</div>

kastorは、PostgreSQL、CockroachDB、MySQL、MariaDB、SQLite (better-sqlite3、node:sqlite、bun:sqlite)、libSQLとTurso、Cloudflare D1、SQL Server、Oracle、MongoDBに対応した、オープンソースのTypeScript ORMです。スキーマを通常のTypeScriptの値として記述すると、TypeScriptコンパイラが入力と同時にすべての行の型を推論します。スキーマ言語もコード生成もダウンロードするエンジンも不要です。クエリはおなじみのオブジェクト (`where`、`include`、`select`) で書き、ネストしたincludeはJSON集計によって1回のクエリで読み込まれます。マイグレーションはスキーマの差分から読みやすいSQLファイルとして作成され、`npx kastor studio` でローカルのデータブラウザを開けます。

名前の由来は、ラテン語でビーバーを意味する *castor* です。ビーバーが丸太で頑丈な構造物を作るように、kastorは行から頑丈なデータ層を作ります。現場のエンジニア、Kasを紹介します。

<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/mascot-dark.svg">
  <img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/mascot.svg" alt="黄色いヘルメットをかぶり、脇に青写真の筒を抱え、耳に鉛筆を挟んだ、kastorのビーバーエンジニアKas" width="200">
</picture>
</div>

## 目次

- [特長](#特長)
- [クイックスタート](#クイックスタート)
- [対応データベース](#対応データベース)
- [スキーマ](#スキーマ)
- [クエリ](#クエリ)
- [書き込みとトランザクション](#書き込みとトランザクション)
- [生SQL](#生sql)
- [エラー](#エラー)
- [マイグレーションとCLI](#マイグレーションとcli)
- [Studio](#studio)
- [PrismaなどほかのORMからの移行](#prismaなどほかのormからの移行)
- [フレームワークでの利用](#フレームワークでの利用)
- [APIリファレンス](#apiリファレンス)
- [よくある質問](#よくある質問)
- [比較](#比較)
- [ウェブサイト](#ウェブサイト)
- [kwy404のその他のプロジェクト](#kwy404のその他のプロジェクト)
- [作者](#作者)
- [ライセンス](#ライセンス)

## 特長

| | | |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/schema.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/schema.svg" width="40" alt="スキーマのアイコン"></picture><br>**TypeScriptでスキーマを記述**<br>テーブル、カラム、インデックス、リレーションはすべて通常の値です。 | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/no-codegen.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/no-codegen.svg" width="40" alt="コード生成なしのアイコン"></picture><br>**生成ステップなし**<br>型は次のキー入力で推論されます。 | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/one-query.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/one-query.svg" width="40" alt="単一クエリのアイコン"></picture><br>**includeは1回のクエリで**<br>JSON集計で、N+1は発生しません。 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/migrations.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/migrations.svg" width="40" alt="マイグレーションのアイコン"></picture><br>**自動マイグレーション**<br>読みやすいSQLファイル。名前変更の検出は先に確認します。 | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/studio.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/studio.svg" width="40" alt="Studioのアイコン"></picture><br>**Studio**<br>データの閲覧と編集、ER図の確認ができます。 | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/errors.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/errors.svg" width="40" alt="エラーのアイコン"></picture><br>**ヒント付きのエラー**<br>安定したコード、わかりやすいメッセージ、対処法。 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/raw-sql.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/raw-sql.svg" width="40" alt="生SQLのアイコン"></picture><br>**型付きの生SQL**<br>タグ付きテンプレートで、値はパラメータになります。 | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/adapters.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/adapters.svg" width="40" alt="アダプターのアイコン"></picture><br>**ドライバーは自分で選択**<br>ドライバーは同梱せず、実行時の肥大化もありません。 | <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/dark/edge.svg"><img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/assets/icons/light/edge.svg" width="40" alt="エッジのアイコン"></picture><br>**サーバーレスとエッジ**<br>D1、Turso、Neon、Bun、DenoのWorkersに対応。 |

## クイックスタート

```bash
npx kastor-orm init
```

ウィザードがデータベースの種類を尋ね、`kastor.config.ts`、サンプルスキーマ、シード、`.env` を作成し、パッケージをインストールしたうえで、テーブルの作成と最初のクエリの実行まで行います。サーバーを用意したくない場合はSQLiteを選んでください。ターミナルで対話できない環境では、回答をフラグで渡します: `npx kastor-orm init --db postgres --yes`。

kastorはNode.js 18.18以降 (CIでは18、20、22、24をテスト)、Bun、Deno、Cloudflare Workersで動作します。

npmのパッケージ名は `kastor-orm` で、プロジェクトとCLIの名前はkastorです。パッケージをインストールする前は `npx kastor-orm init` を実行してください。インストール後は、`npx kastor migrate dev` のように、同じCLIを短い名前でも呼び出せます。

スキーマを `src/db/schema.ts` に宣言します。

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

クライアントを `src/db/index.ts` に作成します。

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

テーブルを作成して、クエリを実行します。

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

ここまでの内容は、何もインストールせずに[ライブプレイグラウンド](https://kwy404.github.io/kastor/#playground)で試せます。ブラウザ上で本物のkastorコンパイラが動き、推論された型と各データベース向けのSQLを並べて表示し、クエリをSQLite上で実行します。

### CDN

scriptタグ用のビルドは、コア全体と共有SQLコンパイラをグローバル変数 `Kastor` として公開します。そのため、ウェブサイトのプレイグラウンドのように、ページ上でデータベースなしにクエリを組み立ててSQLにコンパイルできます。クエリの実行にはサーバーランタイム (Node.js、Bun、Deno、Workers) とドライバーが必要です。

```html
<script src="https://cdn.jsdelivr.net/npm/kastor-orm@0.2.2/dist/kastor.js"></script>
<script>
  const { kastor, table, t, compileOnlyDialect, defineHooks, placeholderDollar, jsonPostgres } = Kastor
  const users = table('users', { id: t.id(), email: t.string(255).unique() })
  const dialect = compileOnlyDialect('postgres', defineHooks({ placeholder: placeholderDollar, json: jsonPostgres, returning: 'returning' }))
  const db = kastor({ adapter: { dialect, executor: {} }, schema: { users } })
  console.log(db.users.findMany({ where: { email: { endsWith: '@example.com' } } }).toSQL())
  // [{ sql: 'SELECT "t0"."id" AS "id", ... WHERE "t0"."email" LIKE $1 ESCAPE \'!\'', params: ['%@example.com'] }]
</script>
```

ESモジュール版: `https://cdn.jsdelivr.net/npm/kastor-orm@0.2.2/dist/kastor.browser.js`。

## 対応データベース

kastorにはドライバーが含まれていません。使用するドライバーをインストールし、そのインスタンスをアダプターに渡してください。

| データベース | インポート | 渡すもの | includeのコンパイル先 |
| --- | --- | --- | --- |
| PostgreSQL (Neon、Supabase、Vercel Postgresも含む) | `kastor-orm/postgres` | `postgres(new pg.Pool(...))` | `json_agg` + `json_build_object` |
| CockroachDB | `kastor-orm/cockroach` | `cockroach(new pg.Pool(...))` | `json_agg` + `json_build_object` |
| MySQL (PlanetScaleも含む) | `kastor-orm/mysql` | `mysql(mysql2.createPool(...))` | `JSON_ARRAYAGG` + `JSON_OBJECT` |
| MariaDB | `kastor-orm/mariadb` | `mariadb(mariadb.createPool(...))` | `JSON_ARRAYAGG` + `JSON_OBJECT` |
| SQLite (better-sqlite3, node:sqlite, bun:sqlite) | `kastor-orm/sqlite` | `sqlite(new Database('app.db'))` | `json_group_array` + `json_object` |
| libSQLとTurso | `kastor-orm/libsql` | `libsql(createClient({ url, authToken }))` | `json_group_array` + `json_object` |
| Cloudflare D1 | `kastor-orm/d1` | `d1(env.DB)` | `json_group_array` + `json_object` |
| SQL ServerとAzure SQL | `kastor-orm/mssql` | `mssql(await new sql.ConnectionPool(...).connect())` | `FOR JSON PATH` |
| Oracle | `kastor-orm/oracle` | `oracle(await oracledb.createPool(...))` | `JSON_ARRAYAGG` + `JSON_OBJECT` |
| MongoDB | `kastor-orm/mongodb` | `mongodb(client.db('app'))` | `$lookup` パイプライン (キーは既定ではObjectIdの文字列、数値にするには `{ ids: 'int' }`) |

アダプターは共通の適合性テストスイートを共有しており、CIで実際のデータベースに対して実行されます。データベースごとのreturning、upsert、ページングの構文は[サポートマトリクス](https://kwy404.github.io/kastor/#databases)を、各データベースのセットアップは[60秒で始める](https://kwy404.github.io/kastor/#start)を参照してください。

## スキーマ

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

| ビルダー | TypeScriptの型 | ビルダー | TypeScriptの型 |
| --- | --- | --- | --- |
| `t.id()` | `number` (自動採番キー) | `t.boolean()` | `boolean` |
| `t.bigId()` | `bigint` (自動採番キー) | `t.datetime()` | `Date` |
| `t.uuid()` | `string` | `t.date()` | `string` (`YYYY-MM-DD`) |
| `t.string(len?)` | `string` | `t.time()` | `string` (`HH:MM:SS`) |
| `t.text()` | `string` | `t.json<T>()` | `T` |
| `t.int()` | `number` | `t.bytes()` | `Uint8Array` |
| `t.bigint()` | `bigint` | `t.enum(['a', 'b'])` | `'a' \| 'b'` |
| `t.float()` | `number` | `t.decimal(p, s)` | `string` (厳密) |

修飾子: `.nullable()`、`.default(value)`、`.defaultNow()`、`.defaultRandom()`、`.defaultSql('...')`、`.unique()`、`.primaryKey()`、`.references(() => other.col, { onDelete, onUpdate })`、`.map('db_column')`、`.nativeType('varchar(64)')`。テーブルオプション: `indexes`、`primaryKey` (複合キー)、`softDelete: 'deletedAt'`。インデックスビルダーでは `.unique()`、`.name('...')` に加え、降順にするための `.desc()` (すべてのカラム) または `.desc(p.col)` (一部のカラム) を使えます。

リレーションはクライアントの隣で宣言するため、テーブル同士が循環してインポートし合うことはありません: `one(target, { fields, references })`、`many(target)`、多対多には `many(target, { through: joinTable })` を使います。

## クエリ

すべてのモデルに `findMany`、`findFirst`、`findFirstOrThrow`、`findUnique`、`findUniqueOrThrow`、`findPage`、`count`、`aggregate`、`groupBy` があり、`where`、`select`、`include`、`orderBy`、`take`、`skip`、`cursor`、`distinct` を指定できます。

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

フィルター: `equals`、`not`、`in`、`notIn`、`lt`、`lte`、`gt`、`gte`、`contains`、`startsWith`、`endsWith`、`mode: 'insensitive'`、`AND`、`OR`、`NOT`、リレーションフィルターの `some`、`every`、`none`、`is`、`isNot`、そしてnullチェック。クエリは遅延評価され、`await` するまで何も実行されません。`query.toSQL()` を使うと、実行せずにSQL文を取得できます。

SQLiteでは、`mode: 'insensitive'` はSQLiteの `LOWER()` を使いますが、これはASCII文字しか小文字に変換しません (`É` と `é` は一致しません)。better-sqlite3またはnode:sqlite (Node 22.13以降) では、`sqlite(db, { unicodeCase: true })` を渡すと、その接続の `LOWER()` と `UPPER()` がUnicode対応版に置き換わります。libSQL、D1、bun:sqliteでは、カラムの小文字のコピーを (`toLowerCase()` で書き込んで) 保持し、それを対象にフィルターしてください。

## 書き込みとトランザクション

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

ほかに `createMany`、`createManyAndReturn`、`updateMany`、`delete` があり、論理削除のテーブルでは `restore`、`hardDelete`、`hardDeleteMany` も使えます。

## 生SQL

```ts
import { sql } from 'kastor-orm'

const rows = await db.$sql<{ day: string; signups: number }>`
  select date(created_at) as day, count(*) as signups
  from users where created_at >= ${since} group by day order by day
`
const changed = await db.$execute`update posts set views = 0 where author_id = ${id}`
const recent = await db.posts.findMany({ where: { AND: [sql`length(title) > ${10}`] } })
```

テンプレート内の値は常にパラメータになります。`sql.raw`、`sql.join`、`sql.ident` でSQLの断片を組み立てられます。

## エラー

すべての失敗は `KastorError` として投げられ、安定した `code`、平易な英語の `message`、対処法を示す `hint`、`meta`、そして `cause` としてドライバーのエラーを持ちます。

```ts
import { isKastorError } from 'kastor-orm'

try {
  await db.users.create({ data: { email } })
} catch (e) {
  if (isKastorError(e) && e.code === 'UNIQUE_VIOLATION') console.log(e.message, e.hint)
}
```

コード: `UNIQUE_VIOLATION`、`FOREIGN_KEY_VIOLATION`、`NOT_NULL_VIOLATION`、`CHECK_VIOLATION`、`SERIALIZATION_FAILURE`、`DEADLOCK`、`CONNECTION_FAILED`、`TIMEOUT`、`NOT_FOUND` などがあり、どのデータベースでも同じです。

## マイグレーションとCLI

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

| コマンド | 動作 |
| --- | --- |
| `npx kastor-orm init` | データベースの種類を尋ね、`kastor.config.ts`、サンプルスキーマ、シードを作成し、パッケージをインストールして最初のクエリを実行します (`--db`、`--yes`、`--no-install`、`--no-run`) |
| `npx kastor migrate dev --name <name>` | スキーマとデータベースの差分を取り、`kastor/migrations/<timestamp>_<name>/migration.sql` を書き出して適用します。名前変更の可能性がある場合は確認を求め、黙って削除することはありません。`--create-only`、`--rename users.name:fullName`、`--accept-data-loss` |
| `npx kastor migrate baseline` | 既存のデータベースを取り込みます: 現在のスキーマを最初のマイグレーションとして、実行せずに記録します (`--name init`、`--from-prisma prisma/migrations`) |
| `npx kastor migrate deploy` | 未適用のマイグレーションを適用します (CIと本番環境向け) |
| `npx kastor migrate status` | 適用済みと未適用のマイグレーションを一覧表示します |
| `npx kastor migrate reset` | すべてを削除し、全マイグレーションを再適用して、シードを実行します |
| `npx kastor db push` | マイグレーションファイルなしでスキーマを同期します。プロトタイプ向けです |
| `npx kastor db pull` | 既存のデータベースからTypeScriptのスキーマを書き出します (`--out`、`--print`) |
| `npx kastor db seed` | シードファイルを実行します |
| `npx kastor import prisma` | schema.prismaを同じデータベース向けのkastorスキーマに変換し、レポートを表示します (`--schema`、`--out`、`--config`) |
| `npx kastor studio` | ローカルのstudioを開きます |
| `npx kastor doctor` | 設定、接続、ドリフト、未適用のマイグレーションを確認します |

ワークフロー全体は[データベースマイグレーションの解説](https://kwy404.github.io/kastor/database-migrations-explained.html)を参照してください。

## Studio

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/docs/assets/studio-data-dark.png">
  <img src="https://raw.githubusercontent.com/kwy404/kastor/1da873e30e031ca462b1f5cb2a41334aa8eceb9e/docs/assets/studio-data-light.png" alt="postsテーブルを閲覧しているkastor studio: フィルター、行、外部キー、操作" width="100%">
</picture>

`npx kastor studio` はローカルのウェブUIを開きます。すべてのテーブルの閲覧、フィルターと検索、行の追加、編集、削除、外部キーの辿り、データベース全体の図の確認ができます。Queriesページには、最近のクエリのSQLがパラメータと実行時間つきで表示されます。プライベートなセッショントークンで保護された127.0.0.1上で動作し、`--read-only` を付ければ触ってはいけないデータを守れます。

## PrismaなどほかのORMからの移行

データベースもデータもそのままです。kastorは既存のスキーマを読み取り、何も実行せずにデータベースを最初のマイグレーションとして記録し、以降を引き継ぎます。

```bash
npm i kastor-orm pg
npx kastor import prisma --config                               # schema.prisma to src/db/schema.ts, plus a report
npx kastor migrate baseline --from-prisma prisma/migrations     # adopt the database, keep Prisma's history
npx kastor migrate dev                                          # should say: Already in sync
```

インポートではモデル名が保たれるため、Prisma Clientの呼び出しの多くは最初の単語を変えるだけで済みます。

```ts
// Before: prisma.post.findMany({ where: { published: true }, include: { author: true }, take: 20 })
const posts = await db.post.findMany({ where: { published: true }, include: { author: true }, take: 20 })

// Before: prisma.$queryRaw`select count(*) from "Post"`
const [row] = await db.$sql<{ n: number }>`select count(*)::int as n from "Post"`
```

ほかのORMや言語からの場合は、`npx kastor db pull` で稼働中のデータベースからTypeScriptのスキーマを書き出し、`npx kastor migrate baseline --name init` で取り込みます。APIの対応表と注意点を載せたステップごとのガイドがあります。

| 移行元 | ガイド | 最初の一歩 |
| --- | --- | --- |
| Prisma | [Prismaからの移行](https://kwy404.github.io/kastor/migrate-from-prisma.html) | `npx kastor import prisma` のあと `migrate baseline --from-prisma` で履歴を引き継ぎます |
| Drizzle ORM | [Drizzle ORMからの移行](https://kwy404.github.io/kastor/migrate-from-drizzle.html) | `db pull` のあと `migrate baseline` |
| TypeORM | [TypeORMからの移行](https://kwy404.github.io/kastor/migrate-from-typeorm.html) | エンティティとリポジトリを `table()` とクライアントに置き換えます |
| Sequelize | [Sequelizeからの移行](https://kwy404.github.io/kastor/migrate-from-sequelize.html) | モデルと `Op` を、推論された型と `where` オブジェクトに置き換えます |
| Knex | [Knexからの移行](https://kwy404.github.io/kastor/migrate-from-knex.html) | ビルダーのチェーンを型付きクエリに、生SQLは `$sql` に置き換えます |
| Mongoose | [Mongooseからの移行](https://kwy404.github.io/kastor/migrate-from-mongoose.html) | スキーマと `populate` を、MongoDB上の `table()` と `include` に置き換えます |
| Laravel Eloquent (PHP) | [Laravel Eloquentからの移行](https://kwy404.github.io/kastor/migrate-from-laravel-eloquent.html) | サービスをTypeScriptに移すか、Laravelとデータベースを共有します |
| Django ORM (Python) | [Django ORMからの移行](https://kwy404.github.io/kastor/migrate-from-django-orm.html) | サービスをTypeScriptに移すか、Djangoとデータベースを共有します |
| Rails Active Record (Ruby) | [Rails Active Recordからの移行](https://kwy404.github.io/kastor/migrate-from-rails-active-record.html) | サービスをTypeScriptに移すか、Railsとデータベースを共有します |

すべての移行パスとコマンドを1か所にまとめたページ: [kastorへの移行](https://kwy404.github.io/kastor/migrate-to-kastor.html)。

## フレームワークでの利用

kastorはサーバー側で動作します。クライアントはプロセスごとに1つ (Workersではリクエストごと) 作成し、サーバーのコードからのみインポートして、ホットリロードをまたいで再利用してください。

**Next.js (App Router)**: ホットリロードをまたいでクライアントを再利用し、サーバーコンポーネントとサーバーアクションからクエリを実行します。SQLiteを使った完全なスターターは [examples/nextjs](https://github.com/kwy404/kastor/tree/main/examples/nextjs) にあります。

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

**Cloudflare WorkersとHono**: バインディングはリクエストごとに渡されるため、クライアントはその中で作成します。バインディングをラップしても接続は開かれません。

```ts
app.get('/posts', async (c) => {
  const db = kastor({ adapter: d1(c.env.DB), schema, relations })
  return c.json(await db.posts.findMany({ where: { published: true }, take: 20 }))
})
```

**NestJS**: クライアントをグローバルモジュールのプロバイダーとして登録し、注入して使います。

```ts
@Global()
@Module({ providers: [{ provide: KASTOR, useFactory: () => createDb(process.env.DATABASE_URL!) }], exports: [KASTOR] })
export class DbModule {}
```

各ガイド (英語) では、プロジェクト構成、ホットリロードとサーバーレスでの接続の再利用、環境変数、CIとデプロイでのマイグレーションを扱っています。

| フレームワーク | ガイド | ポイント |
| --- | --- | --- |
| Next.js App Router | [kastorとNext.js App Router](https://kwy404.github.io/kastor/nextjs-app-router-orm.html) | サーバーコンポーネント、サーバーアクション、ルートハンドラー、Neon、Turso、D1を使ったエッジ |
| Nuxt | [kastorとNuxt](https://kwy404.github.io/kastor/nuxt-orm.html) | Nitroのサーバールート、runtimeConfig |
| SvelteKit | [kastorとSvelteKit](https://kwy404.github.io/kastor/sveltekit-orm.html) | load関数、form actions、$lib/server |
| RemixとReact Router | [kastorとRemixとReact Router](https://kwy404.github.io/kastor/remix-react-router-orm.html) | `.server` モジュール内のloaderとaction |
| Astro | [kastorとAstro](https://kwy404.github.io/kastor/astro-orm.html) | オンデマンドのページ、エンドポイント、actions |
| NestJS | [kastorとNestJS](https://kwy404.github.io/kastor/nestjs-orm.html) | グローバルモジュールとプロバイダー |
| Express | [kastorとExpress](https://kwy404.github.io/kastor/express-orm.html) | エラーミドルウェア、グレースフルシャットダウン |
| Fastify | [kastorとFastify](https://kwy404.github.io/kastor/fastify-orm.html) | 型付きデコレーターを持つプラグイン |
| Hono | [kastorとHono](https://kwy404.github.io/kastor/hono-orm.html) | Node、Bun、Deno、Workers |
| AdonisJS | [kastorとAdonisJS](https://kwy404.github.io/kastor/adonisjs-orm.html) | Lucidの隣、またはLucidの代わりとなるサービスモジュール |
| Bun | [kastorとBun](https://kwy404.github.io/kastor/bun-orm.html) | bun:sqlite、Bun.serve |
| Deno | [kastorとDeno](https://kwy404.github.io/kastor/deno-orm.html) | npm specifier、Deno.serve |
| Cloudflare Workers | [kastorとCloudflare Workers](https://kwy404.github.io/kastor/cloudflare-workers-orm.html) | D1、Hyperdrive、Turso |
| Electron | [kastorとElectron](https://kwy404.github.io/kastor/electron-sqlite-orm.html) | メインプロセスのSQLite、型付きIPC |
| AWS Lambda | [kastorとAWS Lambda](https://kwy404.github.io/kastor/aws-lambda-orm.html) | 接続の再利用、RDS Proxy |

**React** (Vite SSR)、**Vue**、**Angular** (SSR) も同じ原則に従います。クエリはサーバー側のコード (loader、サーバールート、`@angular/ssr` が生成するExpressサーバー) から実行し、コンポーネントにはプレーンなデータだけを渡します。各フレームワークの簡単なセットアップは[フレームワークのページ](https://kwy404.github.io/kastor/frameworks.html)にあります。

## APIリファレンス

| エクスポート | 内容 |
| --- | --- |
| `kastor({ adapter, schema, relations?, log? })` | クライアントを作成します |
| `table(name, columns, options?)` | テーブルを宣言します |
| `t` | カラムビルダー |
| `index(...cols)`, `uniqueIndex(...cols)` | `table(..., { indexes })` 用のインデックスビルダー |
| `one(target, config?)`, `many(target, config?)` | リレーション |
| `sql` | 生SQLの断片を作るタグ付きテンプレート |
| `KastorError`, `isKastorError(e)` | `code`、`message`、`hint` を持つエラー |
| `toSchemaIR(schema)` | プレーンなJSONとしてのスキーマ |
| `defineConfig(config)` | 型付きの `kastor.config.ts` |
| `defineSeed<Db>(fn)`, `factory(db.users, ({ seq }) => data)` | シードとテスト用ファクトリー |
| `InferSelect`, `InferInsert`, `KastorClient` | 型 |

クライアント: `db.<model>.<method>(...)`、`db.$transaction`、`db.$sql`、`db.$execute`、`db.$schema`、`db.$dialect`、`db.$disconnect()`。すべてのオプションを載せた完全なリファレンスは [kwy404.github.io/kastor/api.html](https://kwy404.github.io/kastor/api.html) にあります。

## よくある質問

### 1つのプロジェクトでPostgreSQL、MySQL、SQLiteを使えますか?
はい。スキーマとクエリAPIはどのデータベースでも同じです。kastorは同じクエリを各ダイアレクトにコンパイルするため、テストではSQLite、本番ではPostgreSQLという切り替えも、コードではなくアダプターの変更だけで済みます。

### 生成ステップはありますか?
いいえ。kastorはTypeScriptコンパイラを使ってスキーマからすべての型を推論するため、`generate` コマンドも、同期を保つ必要がある生成済みクライアントもありません。[プレイグラウンド](https://kwy404.github.io/kastor/#playground)で試せます。

### リレーションはどのように読み込まれますか?
`include` を使います。kastorはネストしたリレーションを、1回の呼び出しにつき1つのSQL文で読み込みます。SQL系のデータベースではJSON集計、MongoDBでは1つのパイプライン内の `$lookup` ステージを使います。[N+1クエリの回避](https://kwy404.github.io/kastor/avoid-n-plus-1-queries.html)もお読みください。

### SQL ServerとOracleに対応していますか?
はい。`mssql` と `oracledb` ドライバーで両方に対応しています。SQL ServerではOUTPUTとMERGE、OracleではFETCH FIRSTとMERGEを使います。[データベースのサポートマトリクス](https://kwy404.github.io/kastor/#databases)を参照してください。

### Cloudflare D1とTursoで動きますか?
はい。Worker内では `d1(env.DB)`、Tursoでは `libsql(createClient(...))` を使います。[kastorとCloudflare Workers](https://kwy404.github.io/kastor/cloudflare-workers-orm.html)を参照してください。

### MongoDBでも同じAPIを使えますか?
はい。kastorのMongoDBアダプターは同じスキーマとクエリAPIを受け取り、includeを `$lookup` パイプラインにコンパイルします。[データベースのサポートマトリクス](https://kwy404.github.io/kastor/#databases)を参照してください。

### 既存のデータベースでも使えますか?
はい。`npx kastor db pull` で稼働中のデータベースからリレーションを含むTypeScriptのスキーマを書き出し、`npx kastor migrate baseline` でデータベースを変更せずに最初のマイグレーションとして記録します。Prismaからの移行なら、`npx kastor import prisma` でschema.prismaを直接変換できます。[kastorへの移行](https://kwy404.github.io/kastor/migrate-to-kastor.html)を参照してください。

## 比較

ORMはそれぞれ異なるトレードオフを選んでいるため、この表は製品ではなくアプローチを比較しています。最新の詳細は各ツールのドキュメントで確認してください。

|  | kastor | 生成クライアント型ORM | SQLファーストのクエリビルダー | デコレーター型ORM |
| --- | --- | --- | --- | --- |
| スキーマの置き場所 | TypeScript | 独自言語のスキーマファイル | TypeScript | デコレーター付きのクラス |
| スキーマ変更後の型 | 次のキー入力で推論 | 生成コマンドの実行後 | 推論 | 手作業で宣言 |
| ネストしたリレーション | ルートの呼び出しごとに1クエリ | ツール次第 | APIによって異なる | JOINまたは追加のクエリ |
| スキーマからのマイグレーション | 組み込み。名前変更の検出は先に確認 | たいてい組み込み | たいてい別のキット | たいてい組み込み |
| SQLとMongoDBで同じAPI | はい | ツール次第 | たいていSQLのみ | ツール次第 |
| 実行時の依存関係 | ゼロ (ドライバーは自分で用意) | ツール次第 | 少数 | 複数 |

## ウェブサイト

[ウェブサイト](https://kwy404.github.io/kastor/)は `scripts/build-site.mjs` から `docs/` に生成されます。Monsoon、Voodoo.js、glyphfoxで作られています。CSSの基盤には[Monsoon](https://kwy404.github.io/monsoon/)、インタラクティブな部分には[Voodoo.js](https://kwy404.github.io/Voodoo.js/)、アイコンには[glyphfox](https://kwy404.github.io/glyphfox/)を使っています。英語、ポルトガル語、スペイン語、日本語で提供されています。

## kwy404のその他のプロジェクト

- [Monsoon](https://kwy404.github.io/monsoon/): ビルドステップ不要のユーティリティファーストCSS
- [Voodoo.js](https://kwy404.github.io/Voodoo.js/): 素のHTMLのためのリアクティブな属性
- [glyphfox](https://kwy404.github.io/glyphfox/): 動き、変形し、融合するアイコン
- [breakhound](https://kwy404.github.io/breakhound/): あらゆるJavaScriptライブラリのバグを自動で発見
- [vueleap](https://kwy404.github.io/vueleap/): Vue 2からVue 3への移行
- [graphemely](https://kwy404.github.io/graphemely/): 書記素を考慮した文字列ユーティリティ
- [numberparrot](https://kwy404.github.io/numberparrot/): 地域ごとの形式の数値を解析
- [edgegoat](https://kwy404.github.io/edgegoat/): JavaScriptテスト用のエッジケース入力
- [cookieowl](https://kwy404.github.io/cookieowl/): 同意を得る前にトラッカーをブロックするCookie同意バナー
- [installkite](https://kwy404.github.io/installkite/): あらゆるウェブサイトをオフライン対応のインストール可能なPWAに
- [a11ymedic](https://kwy404.github.io/a11ymedic/): 正確な修正方法つきのアクセシビリティチェック
- [fontsketch](https://kwy404.github.io/fontsketch/): ブラウザ上で自分だけのフォントを作成

## 作者

作者は **Alexandre Kohler** です ([GitHub](https://github.com/kwy404) と [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/))。

コントリビューションを歓迎します。[CONTRIBUTING.md](https://github.com/kwy404/kastor/blob/main/CONTRIBUTING.md) と[セキュリティポリシー](https://github.com/kwy404/kastor/blob/main/SECURITY.md)をお読みください。リリースノートは [CHANGELOG.md](https://github.com/kwy404/kastor/blob/main/CHANGELOG.md) にあります。

## ライセンス

[MIT](https://github.com/kwy404/kastor/blob/main/LICENSE) © 2026 Alexandre Kohler
