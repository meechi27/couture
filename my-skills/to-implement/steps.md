# Steps

## Step 1
- [x] **Title:** Define admin demand action types and Zod validation schemas

**Concept:** Typed Server Action contracts and boundary input validation.

**How to do it:** Create `src/features/admin/admin-demand-action.types.ts` defining the structured result type for admin demand mutations (success with optional updated demand, or failure with an error message). Create `src/features/admin/lib/admin-demand-action-schema.ts` with Zod schemas validating a non-empty demand ID for deletion and a non-empty demand ID plus a valid `ADMIN_DEMAND_STATUSES` value for status updates.

**Research:** Zod enum and string validation schemas, discriminated union action result types in TypeScript.

## Step 2
- [x] **Title:** Create the `globalThis`-backed in-memory demands store

**Concept:** Process-scoped in-memory server store surviving Next.js dev hot reloads.

**How to do it:** Create `src/features/admin/server/admin-demands-store.ts` storing a mutable demands array on `globalThis` seeded with shallow copies of `mockDemands`. Export functions to list current demands, update a demand's status by ID (reusing `updateDemandStatus` and returning the updated demand or null if the ID is missing), and remove a demand by ID (reusing `removeDemand` and returning whether a record was removed).

**Research:** `globalThis` singleton pattern in Next.js, immutable array helpers in server stores.

## Step 3
- [x] **Title:** Create the admin demand Server Actions

**Concept:** Next.js `"use server"` mutation boundary with validation and cache revalidation.

**How to do it:** Create `src/features/admin/actions/manage-demands.ts` with `"use server"` exporting two async actions: one to update a demand's status and one to delete a demand. Each action parses its input with the Zod schemas from Step 1, calls the in-memory store from Step 2, returns a typed error result if validation fails or the demand is not found, and calls `revalidatePath("/admin/demands")` before returning success.

**Research:** Next.js Server Actions (`"use server"`), `revalidatePath`, structured error returns without throwing.

## Step 4
- [x] **Title:** Load demands from the server store in `/admin/demands`

**Concept:** Dynamic Server Component data loading.

**How to do it:** Update `src/app/admin/demands/page.tsx` to export `dynamic = "force-dynamic"` and read the initial demands array from `admin-demands-store.ts` instead of importing `mockDemands` directly.

**Research:** Next.js App Router `force-dynamic` route segment config.

## Step 5
- [ ] **Title:** Support pending disabled state on demand action buttons and dialogs

**Concept:** Preventing duplicate mutations while awaiting server confirmation.

**How to do it:** Update `DemandActionButton` in `src/features/admin/ui/admin-demand-ui.tsx` to accept an optional `disabled` prop with appropriate disabled styling. Add an `isPending` prop to `AdminDemandsList`, `AdminDemandDetailModal`, and `AdminDemandDeleteDialog` so action buttons (and the delete dialog's Confirm Delete and Cancel buttons) are disabled while a Server Action is in flight.

**Research:** Accessible disabled button states in React and Tailwind CSS.

## Step 6
- [ ] **Title:** Wire Server Actions, pending state, and error banner in `AdminDemandsView`

**Concept:** Awaiting Server Actions with `useTransition` and surfacing server errors.

**How to do it:** Update `src/features/admin/ui/admin-demands-view.tsx` to wrap Approve, Reject, Complete, and Confirm Delete calls in `startTransition` from `useTransition`, pass `isPending` to the list and dialogs, and wait for the Server Action result before updating local demands state and closing the delete dialog (and detail modal on delete). Store any returned action error in state and render a dismissible inline error banner above the list when present.

**Research:** React `useTransition` with async Server Actions, `role="alert"` error banners.

## Step 7
- [ ] **Title:** Add unit tests for the in-memory store and Server Actions

**Concept:** Unit testing server store behavior and Next.js Server Actions in Vitest.

**How to do it:** Add tests in `src/features/admin/tests/` covering `admin-demands-store.ts` (initial seeding, status updates, missing-ID updates, deletions, missing-ID deletions) and `manage-demands.ts` (mocking `next/cache`'s `revalidatePath`, verifying Zod validation errors, not-found errors, and successful mutations).

**Research:** Mocking `next/cache` in Vitest.

## Step 8
- [ ] **Title:** Verify the wired admin demands feature

**Concept:** Final verification of tests, lint, and typecheck.

**How to do it:** Run the full Vitest suite, ESLint, and TypeScript typecheck for the project. Confirm all existing and new tests pass with no lint or type errors.

**Research:** none
