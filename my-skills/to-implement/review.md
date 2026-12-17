# Code Review Findings

## Blocker

### 1. Missing `try/catch` guard around `decodeURIComponent` in `AdminProductsView`
- **Where:** `src/features/admin/ui/admin-products-view.tsx` (`AdminProductsView` — `syncSelectionFromUrl`, Step 9)
- **What is wrong:** `decodeURIComponent(match[1])` is still called directly without a `try/catch` block, so Step 9's requirement to resolve malformed percent-encoded path segments to `null` instead of throwing `URIError` is not implemented in the file.
- **Pattern:** 1. Missing
- **Research:** `decodeURIComponent` `URIError` edge cases in browser history listeners.

## Important

None.

## Minor

None.
