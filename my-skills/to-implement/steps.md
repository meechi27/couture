## Step 1
- [x] **Title:** Create the admin products store with newest-first list query

**Concept:** Server-side database query and row-to-domain mapping for listing products.

**How to do it:** Create `src/features/admin/server/admin-products-store.ts` following the same structure as `admin-demands-store.ts`. Define a row mapper from the Drizzle `products` table select type to the canonical `Product` type (`id`, `name`, `category`, `price`). Export an async `listAdminProducts` function that queries `products` via the shared Drizzle `db` client ordered by `createdAt` descending with `id` descending as a deterministic tie-breaker, and returns the mapped `Product` array.

**Research:** Drizzle ORM `desc()` multi-column ordering and `$inferSelect` row inference.

## Step 2
- [x] **Title:** Add UUID-guarded single-product lookup to the admin products store

**Concept:** Boundary identifier validation before executing a PostgreSQL UUID query.

**How to do it:** In `src/features/admin/server/admin-products-store.ts`, export an async `findAdminProductById` function accepting a string `id`. Validate the input against Zod's UUID schema first; if validation fails, return `null` immediately without querying PostgreSQL. Otherwise query `products` filtered by `id` equality, and return the mapped `Product` or `null` if no row is found.

**Research:** Zod v4 UUID validation (`z.uuid()`) and PostgreSQL `uuid` invalid-input error prevention.

## Step 3
- [x] **Title:** Support pre-selected product and URL history sync in `AdminProductsView`

**Concept:** Synchronizing client modal state with browser history (`pushState` and `popstate`).

**How to do it:** Update `src/features/admin/ui/admin-products-view.tsx` to accept an optional `initialSelectedProduct` prop (defaulting to `null`) to initialize the selected product state. When opening a product modal, update state and push `/admin/products/<id>` to `window.history` (guarded for browser environments and only when the pathname differs). When closing the modal, clear state and push `/admin/products` to `window.history`. Add a `popstate` effect listener that extracts the product ID from `window.location.pathname` when matching `/admin/products/<id>`, finds the matching product in `products` to sync modal state, and cleans up the listener on unmount.

**Research:** Next.js App Router compatibility with `window.history.pushState` and `popstate` event handling.

## Step 4
- [x] **Title:** Connect `/admin/products` route to the PostgreSQL products store

**Concept:** Opting a Next.js App Router page into request-time database rendering.

**How to do it:** Update `src/app/admin/products/page.tsx` to remove the `mockProducts` import, export `instant = false`, and make the page component `async`. Await `connection()` from `next/server` before calling `listAdminProducts()`, then pass the returned products array to `AdminProductsView`.

**Research:** Next.js 16 `cacheComponents` dynamic opt-out using `connection()` and `instant = false`.

## Step 5
- [x] **Title:** Connect `/admin/products/[id]` route to the database store and modal view

**Concept:** Dynamic deep-link route rendering the list view with a pre-opened modal and `notFound()` handling.

**How to do it:** Update `src/app/admin/products/[id]/page.tsx` to remove `generateStaticParams`, `mockProducts`, `findProduct`, and `AdminProductDetail`. Export `instant = false`, await `connection()`, resolve `id` from `params`, and call `findAdminProductById(id)`. If the result is `null`, invoke Next.js `notFound()`. Otherwise fetch the full list via `listAdminProducts()` and render `AdminPageHeader` and `AdminProductsView` with both `products` and `initialSelectedProduct`.

**Research:** Next.js App Router `notFound()` behavior in dynamic Server Components.

## Step 6
- [ ] **Title:** Add unit tests for `admin-products-store`

**Concept:** Unit testing database store ordering, mapping, and invalid-UUID short-circuiting.

**How to do it:** Add a Vitest test file under `src/features/admin/tests/` for `admin-products-store.ts` using mocked Drizzle `db` methods (matching existing store/action test patterns). Verify that `listAdminProducts` maps rows to `Product` and applies descending `createdAt` + `id` ordering, and that `findAdminProductById` returns `null` without calling `db.select` for malformed IDs while returning the mapped product or `null` for valid UUIDs.

**Research:** none

## Step 7
- [ ] **Title:** Add component tests for `AdminProductsView` URL-synced modal and verify checks

**Concept:** Verifying initial modal rendering, URL synchronization, and repository quality gates.

**How to do it:** Add or extend Vitest tests under `src/features/admin/tests/` to verify that `AdminProductsView` renders `AdminDetailModal` open when `initialSelectedProduct` is provided and closed when omitted, and verify URL sync behavior on open/close/`popstate` transitions. Run the project's lint, format check, and Vitest test suite to confirm everything passes.

**Research:** none
