# Steps

## Step 1
- [x] **Title:** Remove dead `admin-demand-selection` helper and its test

**Concept:** Removing unused single-line helper abstractions.

**How to do it:** Delete `src/features/admin/lib/admin-demand-selection.ts` and `src/features/admin/tests/admin-demand-selection.test.ts`. Confirm no remaining files import `openDemandSelection` or `closeDemandSelection`.

**Research:** none

## Step 2
- [x] **Title:** Inline empty-list checks in `AdminDemandsList` and `AdminProductsList`

**Concept:** Replacing trivial one-line wrappers with direct expressions.

**How to do it:** In `src/features/admin/ui/admin-demands-list.tsx` and `src/features/admin/ui/admin-products-list.tsx`, replace calls to `isAdminDemandsListEmpty` and `isAdminProductsListEmpty` with direct `.length === 0` checks and remove both helper functions. Update `admin-demands-list.test.ts` and `admin-products-list.test.ts` to remove tests for those deleted helpers while keeping the empty-state rendering tests.

**Research:** none

## Step 3
- [x] **Title:** Inline single-use constants and remove unused `DEMAND_ACTION_NOOP`

**Concept:** Keeping obvious single-use literals inline instead of over-constanted.

**How to do it:** Remove unused `DEMAND_ACTION_NOOP` and inline the single-use locale, time zone, empty-value, and fallback literals in `src/features/admin/ui/admin-demand-ui.tsx` (keeping `DEMAND_STATUS_LABELS` and `DEMAND_STATUS_BADGE_CLASSES` as mappings). Inline `ALL_DEMAND_STATUS_FILTER_LABEL` in `src/features/admin/ui/admin-demands-filter-bar.tsx`, inline the dialog title/description ID constants in `src/features/admin/ui/admin-demand-delete-dialog.tsx`, and inline `ADMIN_DEMANDS_PATH` in `src/features/admin/actions/manage-demands.ts`.

**Research:** none

## Step 4
- [x] **Title:** Create the unified `AdminDetailModal` component

**Concept:** Consolidating duplicate modal structure into one shared detail dialog.

**How to do it:** Create `src/features/admin/ui/admin-detail-modal.tsx` wrapping `AdminDialogShell`. Accept props for `isOpen`, `title`, optional `subtitle`, screen-reader `description`, `closeLabel`, a `fields` array of `{ label, value }` items, optional `footer` content, and `onClose`. Render the header, inline close button (using `CloseIcon`), `<dl>` field list, and optional bordered footer directly inside this component without extra wrapper files.

**Research:** Rule of Three and avoiding premature abstraction.

## Step 5
- [ ] **Title:** Migrate `AdminDemandsView` to `AdminDetailModal` and inline single-use constants

**Concept:** Direct modal usage and removing intermediate demand modal layer.

**How to do it:** Update `src/features/admin/ui/admin-demands-view.tsx` to inline `DEFAULT_DEMAND_STATUS_FILTER` and `UNEXPECTED_ACTION_ERROR`, and render `AdminDetailModal` directly instead of `AdminDemandDetailModal` when a demand is selected. Pass the demand title, ID subtitle, screen-reader summary, formatted detail fields (customer, phone, product with `Product ID` or `"Product removed"` fallback, size, measurements, notes, status badge, created timestamp), and workflow action buttons (`Approve`, `Reject`, `Complete`, `Delete`) as footer content.

**Research:** none

## Step 6
- [ ] **Title:** Migrate `AdminProductsView` to `AdminDetailModal`

**Concept:** Direct modal usage and removing intermediate product modal layer.

**How to do it:** Update `src/features/admin/ui/admin-products-view.tsx` to render `AdminDetailModal` directly instead of `AdminProductDetailModal` when a product is selected. Pass the product title, screen-reader summary, and formatted detail fields (name, ID, category, formatted price).

**Research:** none

## Step 7
- [ ] **Title:** Remove superseded detail modal and micro-wrapper files

**Concept:** Cleaning up obsolete wrapper components after migration.

**How to do it:** Delete `src/features/admin/ui/admin-detail-field.tsx`, `src/features/admin/ui/admin-dialog-close-button.tsx`, `src/features/admin/ui/admin-demand-detail-modal.tsx`, and `src/features/admin/ui/admin-product-detail-modal.tsx`. Verify no imports still reference them.

**Research:** none

## Step 8
- [ ] **Title:** Consolidate and update detail modal unit tests

**Concept:** Aligning test coverage with the unified `AdminDetailModal`.

**How to do it:** Replace `admin-demand-detail-modal.test.ts` and `admin-product-detail-modal.test.ts` with `src/features/admin/tests/admin-detail-modal.test.ts` covering `AdminDetailModal` (open/closed states, ARIA attributes, close button, `<dl>` fields, optional subtitle and footer) plus `handleDemandDialogDismissal` keyboard and backdrop dismissal tests. Add or verify coverage in `admin-demands-view.test.ts` / `admin-products-view.test.ts` if needed for domain formatting.

**Research:** none

## Step 9
- [ ] **Title:** Verify the simplified admin feature

**Concept:** Final verification of tests, lint, typecheck, and production build.

**How to do it:** Run `npx vitest run`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Confirm every test, lint check, typecheck, and route build passes with zero errors.

**Research:** none
