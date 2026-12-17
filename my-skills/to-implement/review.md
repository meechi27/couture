# Code Review Findings

## Blocker

None.

## Important

None.

## Minor

### 1. Unused `AdminProductDetail` component
- **Where:** `src/features/admin/ui/admin-product-detail.tsx` (`AdminProductDetail`)
- **What is wrong:** `src/app/admin/products/[id]/page.tsx` now renders `AdminProductsView` with `initialSelectedProduct`, leaving `AdminProductDetail` with no active callers in the application.
- **Pattern:** 18. Dead code
- **Research:** Dead code elimination and component deprecation checks in Next.js App Router projects.

### 2. Uncaught `URIError` risk in `popstate` URL decoding
- **Where:** `src/features/admin/ui/admin-products-view.tsx` (`AdminProductsView` — `syncSelectionFromUrl`)
- **What is wrong:** `decodeURIComponent` is called on the captured route segment from `window.location.pathname` without handling malformed percent-encoding, which throws a `URIError` instead of resolving to no selection.
- **Pattern:** 13. Correctness
- **Research:** `decodeURIComponent` `URIError` edge cases in browser history listeners.
