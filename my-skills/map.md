# Project Map

## Header

- Scanned: 2026-12-17
- Commit: ae0f73c
- Skipped: `.gitignore` entries (including `.env`), `.git`, `node_modules`, `.next`, `dist`, `build`, `coverage`, `.turbo`, `package-lock.json`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, `.skill` archives

## Overview

- Project type: Couture web application with public catalog, demand form, and admin panel
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL, Zod, Vitest, ESLint, Prettier

## Where things live

| To work on | Go to |
| --- | --- |
| App root layout and global styles | `src/app/layout.tsx` and `src/app/globals.css` |
| Database client and connection pool | `src/db/index.ts` |
| Database tables, enums, and relations | `src/db/schema.ts` |
| Database seed script | `src/db/seed.ts` |
| Drizzle Kit config and SQL migrations | `drizzle.config.ts` and `drizzle/` |
| Environment variable template | `.env.example` |
| Admin layout, sidebar, and navigation | `src/app/admin/layout.tsx` and `src/features/admin/admin-navigation.ts` |
| Admin demand types and action contracts | `src/features/admin/admin-demand.types.ts` and `src/features/admin/admin-demand-action.types.ts` |
| Admin demand PostgreSQL store | `src/features/admin/server/admin-demands-store.ts` |
| Admin demand Server Actions | `src/features/admin/actions/manage-demands.ts` |
| Admin demand filtering, mutations, and schemas | `src/features/admin/lib/` |
| Admin demand UI, filter bar, list, view, and delete dialog | `src/features/admin/ui/admin-demands-view.tsx`, `src/features/admin/ui/admin-demands-list.tsx`, `src/features/admin/ui/admin-demands-filter-bar.tsx`, and `src/features/admin/ui/admin-demand-delete-dialog.tsx` |
| Shared admin detail modal, dialog shell, focus, and dismissal helpers | `src/features/admin/ui/admin-detail-modal.tsx`, `src/features/admin/ui/admin-dialog-shell.tsx`, `src/features/admin/ui/use-admin-dialog-focus.ts`, and `src/features/admin/ui/admin-dialog-dismissal.ts` |
| Admin products PostgreSQL store | `src/features/admin/server/admin-products-store.ts` |
| Admin products list and URL-synced modal view | `src/features/admin/ui/admin-products-list.tsx` and `src/features/admin/ui/admin-products-view.tsx` |
| Customer demand form and validation | `src/features/demand/ui/` and `src/features/demand/lib/demand-schema.ts` |
| Customer demand submission Server Action | `src/features/demand/actions/submit-demand.ts` |
| Product catalog data, filtering, and pagination | `src/features/products/mock-products.ts` and `src/features/products/lib/` |
| Shared formatting and client error logging | `src/shared/lib/` |
| Project specification | `spec/SPEC-front-end-scaffold.md` |
| Implementation plan, steps, and review files | `my-skills/to-implement/` |

## Entry points

- Route `/` -> `src/app/page.tsx`
- Route `/products` -> `src/app/products/page.tsx`
- Route `/products/[id]` -> `src/app/products/[id]/page.tsx`
- Route `/admin` -> `src/app/admin/page.tsx`
- Route `/admin/demands` -> `src/app/admin/demands/page.tsx`
- Route `/admin/products` -> `src/app/admin/products/page.tsx`
- Route `/admin/products/[id]` -> `src/app/admin/products/[id]/page.tsx`
- Command `npm run dev` -> Next.js development server
- Command `npm run build` -> Next.js production build
- Command `npm run start` -> Next.js production server
- Command `npm run lint` -> ESLint check
- Command `npm run format` -> Prettier write
- Command `npm run format:check` -> Prettier check
- Command `npm run test` -> Vitest runner
- Command `npm run db:generate` -> Drizzle SQL migration generator
- Command `npm run db:migrate` -> Apply Drizzle migrations to PostgreSQL
- Command `npm run db:seed` -> Idempotent database seed script

## Conventions found

- Feature-driven modules under `src/features/` with `ui/`, `lib/`, `actions/`, `server/`, `tests/`
- Kebab-case file names across source and test files
- Vitest tests (`*.test.ts` / `*.test.tsx`) live in feature `tests/` folders
- Exception: `src/features/products/lib/find-product.test.ts` is co-located beside its module
- Node-only Vitest environment using `renderToStaticMarkup` for component render tests
- Validation enforced with Zod schemas at Server Action and store UUID lookup boundaries
- Next.js `cacheComponents: true` uses `connection()` and `instant = false` for dynamic routes

## Structure

- `.agents/skills/` — Local agent skill definitions and pattern references
- `.opencode/commands/` — Command wrappers mirroring local agent skills
- `.freebuff/` — Freebuff project identifier and ignore rules
- `drizzle/` — Generated PostgreSQL migration files and metadata
- `my-skills/` — Skill workspace, project map, and `_backup/` archives
- `spec/` — Front-end scaffold specification document
- `src/app/` — Next.js App Router layouts and route segments
- `src/db/` — PostgreSQL connection, Drizzle schema, and seed
- `src/features/admin/` — Admin panel domain, stores, actions, UI, tests
- `src/features/demand/` — Customer demand submission form, schema, action, tests
- `src/features/products/` — Product catalog types, mock data, helpers, tests
- `src/shared/` — Cross-feature helper utilities and unit tests

## Nodes

| ID | Type | Path | Status |
| --- | --- | --- | --- |
| route-home | route | `src/app/page.tsx` | implemented |
| route-products | route | `src/app/products/page.tsx` | implemented |
| route-product-detail | route | `src/app/products/[id]/page.tsx` | implemented |
| route-admin-layout | layout | `src/app/admin/layout.tsx` | implemented |
| route-admin | route | `src/app/admin/page.tsx` | implemented |
| route-admin-demands | route | `src/app/admin/demands/page.tsx` | implemented |
| route-admin-products | route | `src/app/admin/products/page.tsx` | implemented |
| route-admin-product-detail | route | `src/app/admin/products/[id]/page.tsx` | implemented |
| ui-products-search | ui | `src/features/products/ui/search-form.tsx` | implemented |
| ui-demand-form | ui | `src/features/demand/ui/demand-form.tsx` | implemented |
| action-submit-demand | server-action | `src/features/demand/actions/submit-demand.ts` | stub |
| ui-admin-sidebar | ui | `src/features/admin/ui/admin-sidebar-provider.tsx` | implemented |
| ui-admin-demands-view | ui | `src/features/admin/ui/admin-demands-view.tsx` | implemented |
| ui-admin-demands-filter-bar | ui | `src/features/admin/ui/admin-demands-filter-bar.tsx` | implemented |
| ui-admin-demands-list | ui | `src/features/admin/ui/admin-demands-list.tsx` | implemented |
| ui-admin-demand-delete-dialog | ui | `src/features/admin/ui/admin-demand-delete-dialog.tsx` | implemented |
| ui-admin-products-view | ui | `src/features/admin/ui/admin-products-view.tsx` | implemented |
| ui-admin-products-list | ui | `src/features/admin/ui/admin-products-list.tsx` | implemented |
| ui-admin-detail-modal | ui | `src/features/admin/ui/admin-detail-modal.tsx` | implemented |
| ui-admin-dialog-shell | ui | `src/features/admin/ui/admin-dialog-shell.tsx` | implemented |
| action-manage-demands | server-action | `src/features/admin/actions/manage-demands.ts` | implemented |
| store-admin-demands | server-store | `src/features/admin/server/admin-demands-store.ts` | implemented |
| store-admin-products | server-store | `src/features/admin/server/admin-products-store.ts` | implemented |
| lib-products | lib | `src/features/products/lib/` | implemented |
| lib-demand-validation | lib | `src/features/demand/lib/demand-schema.ts` | implemented |
| lib-admin-demand-logic | lib | `src/features/admin/lib/` | implemented |
| data-mock-products | mock-data | `src/features/products/mock-products.ts` | mock |
| data-mock-demands | mock-data | `src/features/admin/mock-demands.ts` | mock |
| db-client | db-client | `src/db/index.ts` | implemented |
| db-schema | db-schema | `src/db/schema.ts` | implemented |
| db-seed | script | `src/db/seed.ts` | implemented |
| ext-postgres | external | `DATABASE_URL` | unverified |
| shared-format-price | shared-lib | `src/shared/lib/format-price.ts` | implemented |
| shared-log-client-error | shared-lib | `src/shared/lib/log-client-error.ts` | implemented |
| shared-demand-sizes | shared-lib | `src/features/demand/lib/demand-sizes.ts` | implemented |
| shared-admin-page-header | shared-ui | `src/features/admin/ui/admin-page-header.tsx` | implemented |

## Links

| FROM -> TO | Relation | Evidence |
| --- | --- | --- |
| `route-home` -> `route-products` | redirects | `src/app/page.tsx` `Home` -> `redirect` |
| `route-products` -> `ui-products-search` | renders | `src/app/products/page.tsx` `ProductsPage` -> `SearchForm` |
| `route-products` -> `lib-products` | calls | `src/app/products/page.tsx` `ProductsPage` -> `filterProducts`, `paginateProducts`, `buildProductsHref` |
| `route-products` -> `data-mock-products` | reads | `src/app/products/page.tsx` `ProductsPage` -> `mockProducts` |
| `route-products` -> `route-product-detail` | redirects | `src/app/products/page.tsx` `ProductsPage` -> `Link` `/products/[id]` |
| `ui-products-search` -> `route-products` | redirects | `src/features/products/ui/search-form.tsx` `SearchForm` -> GET `/products` |
| `route-product-detail` -> `lib-products` | calls | `src/app/products/[id]/page.tsx` `ProductDetails` -> `findProduct` |
| `route-product-detail` -> `data-mock-products` | reads | `src/app/products/[id]/page.tsx` `generateStaticParams` -> `mockProducts` |
| `route-product-detail` -> `ui-demand-form` | renders | `src/app/products/[id]/page.tsx` `ProductDetails` -> `DemandForm` |
| `ui-demand-form` -> `action-submit-demand` | calls | `src/features/demand/ui/demand-form.tsx` `submitDemandAction` -> `submitDemand` |
| `action-submit-demand` -> `lib-demand-validation` | guards | `src/features/demand/actions/submit-demand.ts` `submitDemand` -> `demandSchema.safeParse` |
| `route-admin-layout` -> `ui-admin-sidebar` | renders | `src/app/admin/layout.tsx` `AdminLayout` -> `AdminSidebarProvider` |
| `route-admin-demands` -> `store-admin-demands` | calls | `src/app/admin/demands/page.tsx` `AdminDemandsPage` -> `listAdminDemands` |
| `route-admin-demands` -> `ui-admin-demands-view` | renders | `src/app/admin/demands/page.tsx` `AdminDemandsPage` -> `AdminDemandsView` |
| `ui-admin-demands-view` -> `ui-admin-demands-filter-bar` | renders | `src/features/admin/ui/admin-demands-view.tsx` `AdminDemandsView` -> `AdminDemandsFilterBar` |
| `ui-admin-demands-view` -> `ui-admin-demands-list` | renders | `src/features/admin/ui/admin-demands-view.tsx` `AdminDemandsView` -> `AdminDemandsList` |
| `ui-admin-demands-view` -> `ui-admin-detail-modal` | renders | `src/features/admin/ui/admin-demands-view.tsx` `AdminDemandsView` -> `AdminDetailModal` |
| `ui-admin-demands-view` -> `ui-admin-demand-delete-dialog` | renders | `src/features/admin/ui/admin-demands-view.tsx` `AdminDemandsView` -> `AdminDemandDeleteDialog` |
| `ui-admin-demands-view` -> `lib-admin-demand-logic` | calls | `src/features/admin/ui/admin-demands-view.tsx` `AdminDemandsView` -> `filterDemands`, `updateDemandStatus`, `removeDemand` |
| `ui-admin-demands-view` -> `action-manage-demands` | calls | `src/features/admin/ui/admin-demands-view.tsx` `AdminDemandsView` -> `updateDemandStatusAction`, `deleteDemandAction` |
| `action-manage-demands` -> `lib-admin-demand-logic` | guards | `src/features/admin/actions/manage-demands.ts` `updateDemandStatusAction`, `deleteDemandAction` -> `updateDemandStatusSchema.safeParse`, `deleteDemandSchema.safeParse` |
| `action-manage-demands` -> `store-admin-demands` | calls | `src/features/admin/actions/manage-demands.ts` `updateDemandStatusAction`, `deleteDemandAction` -> `updateAdminDemandStatus`, `deleteAdminDemand` |
| `store-admin-demands` -> `db-client` | calls | `src/features/admin/server/admin-demands-store.ts` `listAdminDemands`, `updateAdminDemandStatus`, `deleteAdminDemand` -> `db.select`, `db.update`, `db.delete` |
| `store-admin-demands` -> `db-schema` | reads | `src/features/admin/server/admin-demands-store.ts` `listAdminDemands` -> `demands` |
| `store-admin-demands` -> `db-schema` | writes | `src/features/admin/server/admin-demands-store.ts` `updateAdminDemandStatus`, `deleteAdminDemand` -> `demands` |
| `route-admin-products` -> `store-admin-products` | calls | `src/app/admin/products/page.tsx` `AdminProductsPage` -> `listAdminProducts` |
| `route-admin-products` -> `ui-admin-products-view` | renders | `src/app/admin/products/page.tsx` `AdminProductsPage` -> `AdminProductsView` |
| `route-admin-product-detail` -> `store-admin-products` | calls | `src/app/admin/products/[id]/page.tsx` `AdminProductDetailPage` -> `findAdminProductById`, `listAdminProducts` |
| `route-admin-product-detail` -> `ui-admin-products-view` | renders | `src/app/admin/products/[id]/page.tsx` `AdminProductDetailPage` -> `AdminProductsView` |
| `ui-admin-products-view` -> `ui-admin-products-list` | renders | `src/features/admin/ui/admin-products-view.tsx` `AdminProductsView` -> `AdminProductsList` |
| `ui-admin-products-view` -> `ui-admin-detail-modal` | renders | `src/features/admin/ui/admin-products-view.tsx` `AdminProductsView` -> `AdminDetailModal` |
| `store-admin-products` -> `db-client` | calls | `src/features/admin/server/admin-products-store.ts` `listAdminProducts`, `findAdminProductById` -> `db.select` |
| `store-admin-products` -> `db-schema` | reads | `src/features/admin/server/admin-products-store.ts` `listAdminProducts`, `findAdminProductById` -> `products` |
| `ui-admin-detail-modal` -> `ui-admin-dialog-shell` | renders | `src/features/admin/ui/admin-detail-modal.tsx` `AdminDetailModal` -> `AdminDialogShell` |
| `ui-admin-demand-delete-dialog` -> `ui-admin-dialog-shell` | renders | `src/features/admin/ui/admin-demand-delete-dialog.tsx` `AdminDemandDeleteDialog` -> `AdminDialogShell` |
| `db-client` -> `ext-postgres` | calls | `src/db/index.ts` `pool` -> `new Pool` |
| `db-seed` -> `db-client` | calls | `src/db/seed.ts` `seedDatabase` -> `db.insert`, `db.select` |
| `db-seed` -> `db-schema` | writes | `src/db/seed.ts` `seedDatabase` -> `products`, `demands` |
| `db-seed` -> `data-mock-products` | reads | `src/db/seed.ts` `seedDatabase` -> `mockProducts` |
| `db-seed` -> `data-mock-demands` | reads | `src/db/seed.ts` `seedDatabase` -> `mockDemands` |

## User flows

- Browse and search catalog: `route-home` -> `route-products` -> `ui-products-search` -> `route-products` -> `lib-products` -> `data-mock-products` -> `route-products` (empty search or out-of-range page renders recovery links)
- Submit customer demand (valid): `route-products` -> `route-product-detail` -> `lib-products` -> `ui-demand-form` -> `action-submit-demand` -> `lib-demand-validation` -> `ui-demand-form` (success dialog; no DB write)
- Submit customer demand (validation or unexpected failure): `ui-demand-form` -> `action-submit-demand` -> `lib-demand-validation` -> `ui-demand-form` (inline field errors and focus move, or `shared-log-client-error` + form error alert; no auth gate)
- Load and filter admin demands: `route-admin-layout` -> `route-admin-demands` -> `store-admin-demands` -> `db-client` -> `ext-postgres` -> `ui-admin-demands-view` -> `ui-admin-demands-filter-bar` + `lib-admin-demand-logic` -> `ui-admin-demands-list`
- Update or delete admin demand (valid): `ui-admin-demands-view` -> `ui-admin-detail-modal` or `ui-admin-demand-delete-dialog` -> `action-manage-demands` -> `lib-admin-demand-logic` -> `store-admin-demands` -> `db-client` -> `ext-postgres` -> `ui-admin-demands-view` (updates state and closes deleted modal; no auth gate)
- Update or delete admin demand (validation, not-found, or unexpected failure): `ui-admin-demands-view` -> `action-manage-demands` -> `lib-admin-demand-logic` / `store-admin-demands` -> `ui-admin-demands-view` (`role="alert"` inline error banner; no auth gate)
- Inspect admin product (list or direct URL): `route-admin-layout` -> `route-admin-products` -> `store-admin-products` -> `db-client` -> `ext-postgres` -> `ui-admin-products-view` -> `ui-admin-products-list` -> `ui-admin-detail-modal` (pushState to `/admin/products/[id]` on open and `/admin/products` on close); direct URL `route-admin-product-detail` -> `store-admin-products` -> `db-client` -> `ext-postgres` -> `ui-admin-products-view` with modal open (invalid UUID or missing ID triggers `notFound()`)

## Data model

- Table `products` (`src/db/schema.ts`): `id` (uuid PK), `name` (text, not null), `category` (text, not null, indexed), `price` (integer, not null, check `>= 0`), `created_at` (timestamptz), `updated_at` (timestamptz); relation `products` 1 -> N `demands`
- Table `demands` (`src/db/schema.ts`): `id` (uuid PK), `product_id` (uuid FK -> `products.id`, nullable, `onDelete: set null`, indexed), `product_name` (text, not null), `customer_name` (text, not null), `phone` (text, not null), `size` (`demand_size` enum), `measurements` (text, nullable), `notes` (text, nullable), `status` (`demand_status` enum, default `pending`, indexed), `created_at` (timestamptz, indexed), `updated_at` (timestamptz); relation `demands` N -> 1 `products`

## Boundaries

- Browser: `ui-admin-sidebar`, `ui-admin-demands-view`, `ui-admin-demands-filter-bar`, `ui-admin-demands-list`, `ui-admin-demand-delete-dialog`, `ui-admin-products-view`, `ui-admin-products-list`, `ui-admin-detail-modal`, `ui-admin-dialog-shell`, `ui-demand-form`, `lib-admin-demand-logic`, `shared-format-price`, `shared-log-client-error`, `shared-demand-sizes`
- Server: `route-home`, `route-products`, `route-product-detail`, `route-admin-layout`, `route-admin`, `route-admin-demands`, `route-admin-products`, `route-admin-product-detail`, `ui-products-search`, `action-submit-demand`, `action-manage-demands`, `store-admin-demands`, `store-admin-products`, `lib-products`, `lib-demand-validation`, `lib-admin-demand-logic`, `db-client`, `db-schema`, `db-seed`, `data-mock-products`, `data-mock-demands`, `shared-format-price`, `shared-demand-sizes`, `shared-admin-page-header`
- External: `ext-postgres` (via `DATABASE_URL` and `pg.Pool`)

## Shared modules

- `shared-format-price` (`src/shared/lib/format-price.ts`): `route-products`, `route-product-detail`, `ui-admin-products-list`, `ui-admin-products-view`
- `shared-log-client-error` (`src/shared/lib/log-client-error.ts`): `ui-demand-form`
- `shared-demand-sizes` (`src/features/demand/lib/demand-sizes.ts`): `ui-demand-form`, `lib-demand-validation`, `db-schema`
- `shared-admin-page-header` (`src/features/admin/ui/admin-page-header.tsx`): `route-admin`, `route-admin-demands`, `route-admin-products`, `route-admin-product-detail`
- `ui-admin-dialog-shell` (`src/features/admin/ui/admin-dialog-shell.tsx`): `ui-admin-detail-modal`, `ui-admin-demand-delete-dialog`
- `ui-admin-detail-modal` (`src/features/admin/ui/admin-detail-modal.tsx`): `ui-admin-demands-view`, `ui-admin-products-view`

## Open items

- TODOs: none
- Mock data in active routes/scripts: `data-mock-products` powers `route-products`, `route-product-detail`, and `db-seed`; `data-mock-demands` powers `db-seed`
- Stubs and missing guards: `action-submit-demand` (`src/features/demand/actions/submit-demand.ts`) validates via Zod without persisting to `ext-postgres`; no authentication or authorization guards on `/admin` routes or `action-manage-demands`
- Features with no tests (incomplete): `route-home`, `route-product-detail`, `route-admin`, `route-admin-demands`, `route-admin-products`, `route-admin-product-detail`, `ui-products-search`, `db-client`, `db-schema`, `db-seed`, `shared-log-client-error`
- Next step from plan files (`my-skills/to-implement/`): none
