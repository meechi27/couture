# Steps

## Step 1
- [x] **Title:** Create the pure demand filtering helper

**Concept:** Pure list filtering by search query and status.

**How to do it:** Create `src/features/admin/lib/filter-demands.ts` exporting a pure function that accepts the demands array, a search query string, and a status filter (`all` or an `AdminDemandStatus`). Trim and lowercase the search query, match it case-insensitively against each demand's customer name, product name, or phone number, and combine that with the status filter.

**Research:** Pure array filtering and case-insensitive substring matching in TypeScript.

## Step 2
- [x] **Title:** Create the pure demand status-update and delete helpers

**Concept:** Immutable client-state transitions for demand records.

**How to do it:** Create `src/features/admin/lib/admin-demand-mutations.ts` exporting two pure functions: one that returns a new demands array with a target demand's status updated to a given `AdminDemandStatus`, and one that returns a new demands array with a target demand removed by its identifier.

**Research:** Immutable array updates in TypeScript.

## Step 3
- [x] **Title:** Make `AdminDemandsFilterBar` a controlled component

**Concept:** Controlled form and filter inputs.

**How to do it:** Update `src/features/admin/ui/admin-demands-filter-bar.tsx` to accept props for the current search query, search change callback, active status filter, and status filter change callback. Remove the local status filter state so `AdminDemandsView` owns both filter values.

**Research:** Controlled components in React.

## Step 4
- [x] **Title:** Wire workflow action callbacks in `AdminDemandsList`

**Concept:** Lifting row action events to the parent container.

**How to do it:** Update `src/features/admin/ui/admin-demands-list.tsx` to accept callbacks for Approve, Reject, Complete, and Delete (each receiving the target demand or its identifier). Replace the no-op handlers on each row's action buttons with calls to these callbacks.

**Research:** Callback props and event delegation in React.

## Step 5
- [x] **Title:** Wire workflow action callbacks in `AdminDemandDetailModal`

**Concept:** Lifting modal action events to the parent container.

**How to do it:** Update `src/features/admin/ui/admin-demand-detail-modal.tsx` to accept callbacks for Approve, Reject, Complete, and Delete. Replace the no-op handlers on the modal's footer action buttons with calls to these callbacks for the currently displayed demand.

**Research:** none

## Step 6
- [x] **Title:** Create the accessible delete confirmation dialog

**Concept:** Accessible confirmation dialog (`alertdialog`) for destructive actions.

**How to do it:** Create `src/features/admin/ui/admin-demand-delete-dialog.tsx` accepting the demand pending deletion (or null), an on-confirm callback, and an on-cancel callback. Render an accessible dialog displaying the customer name and demand identifier, Confirm Delete and Cancel buttons, `Escape`-key dismissal, backdrop click dismissal, and focus management matching `AdminDemandDetailModal`.

**Research:** WAI-ARIA `alertdialog` pattern, focus management, and `Escape`/backdrop dismissal.

## Step 7
- [ ] **Title:** Wire filtering, mutations, and delete confirmation in `AdminDemandsView`

**Concept:** Derived state and single-source-of-truth state orchestration.

**How to do it:** Update `src/features/admin/ui/admin-demands-view.tsx` to hold the client-side demands array, search query, active status filter, selected demand ID, and pending-delete demand in state. Derive the filtered demands list using `filterDemands` and derive the selected demand from the current demands array by ID so the detail modal stays synchronized on status updates. Wire the Approve, Reject, Complete, and Delete handlers, and close the detail modal if the deleted demand was open.

**Research:** Derived state vs. duplicated state in React.

## Step 8
- [ ] **Title:** Add unit tests for demand filtering and mutations

**Concept:** Unit testing pure business logic in Node/Vitest.

**How to do it:** Add tests in `src/features/admin/tests/` covering `filterDemands` (empty query, customer/product/phone matches, case-insensitivity, status filter, combined filters) and the status-update and delete helpers (updating a matching demand, leaving others unchanged, removing by ID).

**Research:** Vitest unit testing for pure TypeScript helpers.

## Step 9
- [ ] **Title:** Verify the demands feature

**Concept:** Final verification of tests, lint, and typecheck.

**How to do it:** Run the Vitest suite, ESLint, and TypeScript typecheck for the project. Confirm all existing and new tests pass with no lint or type errors.

**Research:** none
