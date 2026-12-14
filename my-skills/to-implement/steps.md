# Steps

## Step 1
- [x] **Title:** Extract the shared admin dialog shell from the demand dialogs

**Concept:** One reusable dialog shell instead of a third copy of the modal markup.

**How to do it:** Create `src/features/admin/ui/admin-dialog-shell.tsx` with `"use client"`. Move the fixed backdrop (`bg-black/50`, padding, fade-in), the panel container, `role` / `aria-modal` / `aria-labelledby` / `aria-describedby` wiring, the `useAdminDialogFocus` call, the backdrop `onMouseDown` handling via `handleDemandDialogDismissal`, and the closed-state `null` return out of `admin-demand-detail-modal.tsx` and `admin-demand-delete-dialog.tsx` into it. Expose props for the panel role, title/description ids, an optional `initialFocusRef`, a panel class extension point, and a close-control slot so consumers keep their own header layout; the shell must not hard-code a close-button placement or assume every dialog has one. Do not change any existing demand behavior in this step.

**Research:** WAI-ARIA dialog vs. alertdialog roles, composition patterns for shared dialog shells (children plus slots vs. compound components), focus management when the initial-focus control lives in consumer markup.

## Step 2
- [ ] **Title:** Migrate both demand dialogs onto the shell

**Concept:** Proving the extraction is behavior-preserving before any product code depends on it.

**How to do it:** Refactor `src/features/admin/ui/admin-demand-detail-modal.tsx` to render its header, fields, and status actions through `AdminDialogShell`, keeping `role="dialog"`, the `admin-demand-detail-title` / `admin-demand-detail-description` ids, the close-button label, and initial focus on the close control. Refactor `src/features/admin/ui/admin-demand-delete-dialog.tsx` to use the shell with `role="alertdialog"`, its existing ids, no close control, its `max-w-md` panel width, and initial focus on the Cancel button. Run the existing demand detail and delete dialog tests and keep them passing without assertion changes unless a real markup difference is intended.

**Research:** none

## Step 3
- [ ] **Title:** Create `AdminProductDetailModal` on the shared shell

**Concept:** Thin product-specific dialog content built on the existing modal mechanics.

**How to do it:** Create `src/features/admin/ui/admin-product-detail-modal.tsx` accepting `product: Product | null` and `onClose: () => void`. Render through `AdminDialogShell` with `role="dialog"`, stable title/description ids, a close control labelled for product details, a screen-reader description naming the product, and a definition list showing `product.name`, `product.id`, `product.category`, and `formatPrice(product.price)`. Return `null` when `product` is `null` (or let the shell do it via its open flag).

**Research:** none

## Step 4
- [ ] **Title:** Replace the View link with a button callback in `AdminProductsList`

**Concept:** Lifting product selection from a presentational list to its parent.

**How to do it:** Update `src/features/admin/ui/admin-products-list.tsx` to accept `onViewProduct: (product: Product) => void` in `AdminProductsListProps`. Replace the Next.js `<Link>` for **View** with a `<button type="button">` that calls `onViewProduct(product)` and remove the unused `next/link` import. Keep the existing button styling and focus-visible ring.

**Research:** none

## Step 5
- [ ] **Title:** Create the `AdminProductsView` client container

**Concept:** Minimal Client Component boundary for local product modal state.

**How to do it:** Create `src/features/admin/ui/admin-products-view.tsx` with `"use client"` accepting `products: readonly Product[]`. Hold `selectedProduct` (`Product | null`) in `useState`, create stable open and close callbacks with `useCallback`, and render `AdminProductsList` alongside `AdminProductDetailModal`.

**Research:** Next.js App Router Server vs. Client Component boundaries.

## Step 6
- [ ] **Title:** Render `AdminProductsView` in `/admin/products`

**Concept:** Connecting the Server Component route entry to the client container.

**How to do it:** Update `src/app/admin/products/page.tsx` to render `AdminProductsView` with `mockProducts` instead of rendering `AdminProductsList` directly. Keep `src/app/admin/products/[id]/page.tsx` untouched.

**Research:** none

## Step 7
- [ ] **Title:** Update and add unit tests for shell, products list, modal, and view

**Concept:** Server-render coverage for the shell contract and the product modal open/closed states.

**How to do it:** Update `src/features/admin/tests/admin-products-list.test.ts` to pass `onViewProduct` and assert the **View** `<button>` instead of `<a href="/admin/products/...">`. Add rendering tests for `AdminProductDetailModal` (open state showing name, ID, category, formatted price and dialog ARIA wiring; closed state returning empty markup) and `AdminProductsView` (rendering products with the modal initially closed). Add focused shell tests for role, labelling, optional close control, and closed state, or confirm the migrated demand dialog tests already cover the shell contract.

**Research:** React `renderToStaticMarkup` assertions in Vitest.

## Step 8
- [ ] **Title:** Verify the admin products modal feature

**Concept:** Final verification of tests, lint, typecheck, and build.

**How to do it:** Run `npx vitest run`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Confirm all tests pass, demand dialog tests still pass, and `/admin/products` and `/admin/products/[id]` both build cleanly.

**Research:** none
