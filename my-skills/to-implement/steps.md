# Steps

## Step 1
- [x] **Title:** Install Drizzle ORM, Drizzle Kit, and the PostgreSQL driver

**Concept:** Database ORM, migration CLI, and PostgreSQL driver dependencies.

**How to do it:** Ask the user for confirmation before adding new dependencies, then install `drizzle-orm` and the `pg` PostgreSQL client as runtime dependencies, and `drizzle-kit`, `@types/pg`, and `tsx` (for running the seed script) as development dependencies.

**Research:** Drizzle ORM with `node-postgres` (`pg`) in Next.js.

## Step 2
- [x] **Title:** Add `DATABASE_URL` configuration and `.env.example`

**Concept:** Environment-based database connection configuration without committing secrets.

**How to do it:** Create `.env.example` at the project root documenting the required `DATABASE_URL` PostgreSQL connection string format. Ensure `.env` is ignored by git (`.gitignore` already ignores `.env`) and holds the local PostgreSQL `DATABASE_URL` for development and migrations.

**Research:** PostgreSQL connection URI format, Next.js `.env` loading rules.

## Step 3
- [x] **Title:** Configure Drizzle Kit in `drizzle.config.ts`

**Concept:** Migration generator and schema introspection configuration.

**How to do it:** Create `drizzle.config.ts` at the project root configured for the PostgreSQL dialect, pointing `schema` to `src/db/schema.ts`, `out` to `drizzle/`, and `dbCredentials.url` to `process.env.DATABASE_URL` (throwing an explicit error if `DATABASE_URL` is missing).

**Research:** `drizzle.config.ts` options (`defineConfig`, `dialect`, `schema`, `out`).

## Step 4
- [x] **Title:** Define `demand_status` and `demand_size` PostgreSQL enums

**Concept:** Database-level enum types shared with TypeScript domain constants.

**How to do it:** Create `src/db/schema.ts` and define two `pgEnum` declarations: `demand_status` using `ADMIN_DEMAND_STATUSES` (`pending`, `approved`, `rejected`, `completed`) and `demand_size` using `DEMAND_SIZES`.

**Research:** Drizzle `pgEnum` with `as const` tuple arrays.

## Step 5
- [x] **Title:** Define the `products` table in `src/db/schema.ts`

**Concept:** Normalized product catalog table with non-negative integer pricing.

**How to do it:** Add the `products` `pgTable` to `src/db/schema.ts` with a `uuid` primary key (`defaultRandom()`), non-null `name` (`text`), non-null `category` (`text`), non-null integer `price` with a SQL `CHECK` constraint enforcing `price >= 0`, and non-null `created_at` and `updated_at` `timestamp` columns with time zone defaulting to `now()`. Add an index on `category`.

**Research:** Drizzle `pgTable`, `uuid`, `integer`, `timestamp` (`withTimezone`), SQL `check` constraints, and `index`.

## Step 6
- [x] **Title:** Define the `demands` table and relations in `src/db/schema.ts`

**Concept:** Foreign key with `onDelete: "set null"` and historical `product_name` snapshot.

**How to do it:** Add the `demands` `pgTable` to `src/db/schema.ts` with a `uuid` primary key (`defaultRandom()`), nullable `product_id` (`uuid`) referencing `products.id` with `onDelete: "set null"`, non-null `product_name` (`text`), non-null `customer_name` (`text`), non-null `phone` (`text`), non-null `size` (`demandSizeEnum`), nullable `measurements` (`text`), nullable `notes` (`text`), non-null `status` (`demandStatusEnum`) defaulting to `"pending"`, and `created_at`/`updated_at` timestamps with time zone. Add indexes on `status`, `created_at`, and `product_id`, plus Drizzle `relations` linking `products` and `demands`.

**Research:** Drizzle foreign key `references` (`onDelete: "set null"`), `relations` helper, composite or single-column indexes.

## Step 7
- [x] **Title:** Create the `globalThis`-cached Drizzle database client

**Concept:** Singleton PostgreSQL connection pool surviving Next.js dev hot reloads.

**How to do it:** Create `src/db/index.ts` that reads `process.env.DATABASE_URL` (failing fast if missing), creates a `pg` `Pool` cached on `globalThis` in non-production environments, and exports the `drizzle` instance initialized with the pool and `src/db/schema.ts`.

**Research:** `pg.Pool` with `globalThis` caching in Next.js App Router.

## Step 8
- [x] **Title:** Generate and apply the initial PostgreSQL migration

**Concept:** Versioned SQL schema migrations via Drizzle Kit.

**How to do it:** Add `db:generate` and `db:migrate` scripts to `package.json`. Run `drizzle-kit generate` to create the initial SQL migration inside `drizzle/`, inspect the generated SQL for the enums, tables, foreign key, check constraint, and indexes, and run `drizzle-kit migrate` against the local PostgreSQL database.

**Research:** `drizzle-kit generate` vs `drizzle-kit migrate` workflow.

## Step 9
- [x] **Title:** Create the idempotent database seed script

**Concept:** Repeatable initial data population for `products` and `demands`.

**How to do it:** Create `src/db/seed.ts` and add a `db:seed` script to `package.json`. Using deterministic UUIDs for the initial mock products and mock demands, insert records from `mockProducts` and `mockDemands` using `onConflictDoNothing()` so running the seed multiple times never creates duplicates or fails. Run the seed script and verify rows exist in both tables.

**Research:** Drizzle `onConflictDoNothing()`, deterministic UUIDs for repeatable seeding.

## Step 10
- [ ] **Title:** Update `AdminDemand` contract, UI fallback, and UUID validation

**Concept:** Handling nullable `productId` after product deletion and validating UUIDs.

**How to do it:** Update `AdminDemand` in `src/features/admin/admin-demand.types.ts` so `productId` can be `string | null`. Update `AdminDemandDetailModal` to display a clear fallback (such as `"Product removed"`) when `demand.productId` is `null` while still showing `demand.productName`. Update `demandIdSchema` in `src/features/admin/lib/admin-demand-action-schema.ts` to validate UUID format (`z.string().uuid()`).

**Research:** Zod `.uuid()` validation, nullable foreign keys in UI contracts.

## Step 11
- [ ] **Title:** Replace the in-memory demands store with async Drizzle queries

**Concept:** Database-backed repository layer implementing the store contract.

**How to do it:** Update `src/features/admin/server/admin-demands-store.ts` so `listAdminDemands`, `updateAdminDemandStatus`, and `deleteAdminDemand` become `async` functions using the Drizzle client from `src/db/index.ts`. Query `demands` ordered by `createdAt` descending, update status and `updatedAt` using `.update(demands).set(...).where(...).returning()`, and delete using `.delete(demands).where(...).returning()`, mapping database rows to `AdminDemand` (converting timestamps to ISO strings).

**Research:** Drizzle `select`, `orderBy(desc(...))`, `update().set().where().returning()`, and `delete().where().returning()`.

## Step 12
- [ ] **Title:** Update Server Actions and `/admin/demands` page for async store calls

**Concept:** Async Server Component data fetching and Server Action awaiting.

**How to do it:** Update `src/features/admin/actions/manage-demands.ts` to `await` `updateAdminDemandStatus` and `deleteAdminDemand`. Update `src/app/admin/demands/page.tsx` to `await listAdminDemands()` before passing `demands` to `AdminDemandsView`.

**Research:** Async Server Components and Server Actions in Next.js App Router.

## Step 13
- [ ] **Title:** Update unit tests for UUID validation, nullable `productId`, and async Drizzle store

**Concept:** Isolating database client mocks and testing updated contracts in Vitest.

**How to do it:** Update `admin-demand-action-schema.test.ts` and `manage-demands.test.ts` to use valid UUIDs and test invalid-UUID rejection. Update `admin-demand-detail-modal.test.ts` to cover `productId: null`. Update `admin-demands-store.test.ts` to mock the Drizzle `db` client and verify `listAdminDemands`, `updateAdminDemandStatus` (found and not-found), and `deleteAdminDemand` (found and not-found).

**Research:** Mocking Drizzle query chains in Vitest.

## Step 14
- [ ] **Title:** Verify the PostgreSQL-backed admin demands feature

**Concept:** Final verification of tests, lint, typecheck, and production build.

**How to do it:** Run the full Vitest suite (`npx vitest run`), ESLint (`npm run lint`), TypeScript typecheck (`npx tsc --noEmit`), and Next.js build (`npm run build`). Confirm all checks pass with zero errors.

**Research:** none
