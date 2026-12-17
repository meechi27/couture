# Plan: Database-Backed Read-Only Admin Products with URL-Synced Modal

## 1. Overview

Replace the static mock product data used in the admin products routes (`/admin/products` and `/admin/products/[id]`) with live, read-only PostgreSQL queries through Drizzle ORM. Unify both routes around the modal-based inspection experience: visiting `/admin/products/[id]` directly renders the products list with the detail modal pre-opened for that product, and opening or closing the modal synchronizes the browser URL between `/admin/products` and `/admin/products/[id]`.

## 2. Goals and Non-Goals

### Goals
- Serve `/admin/products` and `/admin/products/[id]` from the PostgreSQL `products` table, ordered newest first.
- Render `/admin/products/[id]` using the same products list and `AdminDetailModal` experience with the requested product pre-selected, returning a not-found response when the ID is missing or not a valid UUID.
- Synchronize the browser URL when opening a product modal (`/admin/products/[id]`) and closing it (`/admin/products`), so URLs remain shareable and bookmarkable.
- Remove runtime reliance on `mockProducts`, static parameter generation, and the standalone detail-only page layout from the admin products routes.

### Non-Goals
- Creating, editing, or deleting products from the admin UI (read-only for now).
- Migrating the public catalog (`/products`, `/products/[id]`) away from `mockProducts`.
- Adding authentication or authorization guards to `/admin` routes.
- Modifying the `products` database schema or adding new product fields.

## 3. Constraints and Assumptions

- **Existing stack:** Next.js 16 App Router (`cacheComponents: true`), React 19, TypeScript, Drizzle ORM, PostgreSQL (`pg` pool), Zod, Vitest.
- **Dynamic rendering convention:** Routes backed by request-time database reads opt into dynamic rendering via `connection()` and `instant = false`.
- **Database availability:** Assumes PostgreSQL is reachable via `DATABASE_URL`, migrations have been applied, and the `products` table is seeded when data is expected.
- **Identifier format:** The `products.id` column is a PostgreSQL `uuid`, so arbitrary non-UUID route segments must be rejected or treated as not found before querying.

## 4. Architecture

- **Server Store (`admin-products-store`):** A server-only data-access module inside the admin feature (`src/features/admin/server/`). Responsible for querying the `products` table via the shared Drizzle client, mapping rows to the canonical `Product` contract, ordering list results newest first (`createdAt` descending, with a deterministic tie-breaker), and validating UUID format before executing single-record lookups so malformed IDs return `null` instead of causing a database driver error.
- **Admin Products List Route (`/admin/products`):** Server Component entry point. Opts into request-time rendering, fetches the product list from the admin products store, and passes it to `AdminProductsView` with no initial selected product.
- **Admin Product Detail Route (`/admin/products/[id]`):** Server Component entry point. Opts into request-time rendering (removing static parameter generation), validates and looks up the requested product by `id`, triggers Next.js `notFound()` if absent or invalid, fetches the product list, and renders `AdminProductsView` with the matching product pre-selected so the detail modal opens immediately.
- **Admin Products View (`AdminProductsView`):** Client container managing modal selection state and URL synchronization. Accepts the product list and an optional initial selected product ID/record. Opening a product updates selection and pushes `/admin/products/[id]` to browser history; closing the modal clears selection and updates history back to `/admin/products`; browser back/forward navigation (`popstate`) keeps modal state aligned with the current URL.
- **UI Presentation (`AdminProductsList`, `AdminDetailModal`):** Unchanged in visual responsibility, rendering the list and modal dialog from the canonical `Product` contract. (`AdminProductDetail` is superseded for `/admin/products/[id]` by the modal-backed view.)

### Data Flow
1. Request hits `/admin/products` -> Server Component opts into dynamic rendering -> queries `admin-products-store` -> passes `Product[]` to `AdminProductsView` (modal closed).
2. User clicks **View** on a product -> `AdminProductsView` opens `AdminDetailModal` and updates the URL to `/admin/products/[id]`.
3. User closes the modal -> `AdminProductsView` closes `AdminDetailModal` and updates the URL back to `/admin/products`.
4. Request hits `/admin/products/[id]` directly -> Server Component opts into dynamic rendering -> validates UUID and fetches product + list from `admin-products-store` -> invokes `notFound()` if missing, or passes `Product[]` and initial selected product to `AdminProductsView` (modal open).

## 5. Technology Choices

- **Drizzle ORM over `pg.Pool` (existing):** Reuses the project's established database client and typed `products` table schema with zero new dependencies, keeping query patterns consistent with `admin-demands-store`.
- **Next.js request-time rendering (`connection()` + `instant = false`):** Ensures admin views reflect current database state without stale static builds, matching `/admin/demands`. Tradeoff: each full page visit incurs a database read instead of serving a prebuilt static page.
- **Boundary UUID validation (Zod):** Rejects malformed `[id]` route params cleanly before hitting PostgreSQL, avoiding unhandled `invalid input syntax for type uuid` database errors.
- **Client-side History synchronization (`window.history.pushState` / `popstate`) vs. full App Router navigation:** Updating the URL from `AdminProductsView` avoids re-running the Server Component and re-fetching the entire list on every modal open/close while preserving bookmarkable URLs and browser back/forward behavior. Tradeoff: requires keeping client state synchronized with `popstate` events.

## 6. Risks and Open Unknowns

- **Empty or unseeded database:** If `products` has no rows, `/admin/products` will render an empty state; existing empty-state handling in `AdminProductsList` should be verified.
- **Database connection failures:** An unreachable PostgreSQL instance will surface a server error on `/admin/products` and `/admin/products/[id]`, consistent with `/admin/demands`.
- **Browser Back/Forward and focus restoration:** Navigating via browser back/forward buttons between `/admin/products` and `/admin/products/[id]` must cleanly open or close `AdminDetailModal` without breaking dialog focus management.
- **Legacy mock-ID links:** Any bookmarked URLs using old mock string IDs (rather than the seeded deterministic UUIDs) will now resolve to `404 Not Found`.

## 7. Research List

- **Next.js App Router `cacheComponents` with `connection()` and `instant = false`:** Why it matters — determines how dynamic database-backed routes opt out of static caching in Next.js 16.
- **PostgreSQL `uuid` type error handling in `node-postgres` / Drizzle ORM:** Why it matters — passing a non-UUID string in a `WHERE id = ...` query throws a database error unless validated beforehand.
- **Drizzle ORM `desc()` ordering and deterministic tie-breakers:** Why it matters — ensures newest-first ordering remains stable when multiple seeded rows share identical `created_at` timestamps.
- **Next.js App Router + `window.history.pushState` / `popstate` interaction:** Why it matters — Next.js App Router patches history methods and tracks route state, so shallow URL updates for modals must work cleanly alongside Next.js navigation and browser back/forward buttons.

## 8. Definition of Done

- `/admin/products` renders products from PostgreSQL ordered newest first, with no imports from `mockProducts`.
- `/admin/products/[id]` renders the products list with `AdminDetailModal` open for the requested PostgreSQL product, with no `generateStaticParams` or `mockProducts` imports.
- Clicking **View** updates the URL to `/admin/products/[id]`, closing the modal updates it to `/admin/products`, and browser back/forward navigation updates the modal state accordingly.
- Requesting `/admin/products/[id]` with an unknown UUID or a malformed non-UUID string renders the not-found page cleanly without an unhandled database exception.
- Automated unit/component tests cover the admin products store (list ordering, UUID validation, found/not-found lookup), initial modal state, and URL sync behavior.
- Existing lint, format check, and test suite pass.
