# Technical Plan: Admin Demands Frontend Behavior (`/admin/demands`)

## Overview
Wire the interactive frontend behavior for the `/admin/demands` management screen in local client state. Admins can search demands, filter by status, update demand statuses (Approve, Reject, Complete), and delete demands with a confirmation prompt, while keeping the detail modal synchronized with the current demand state.

## Goals and Non-Goals

### Goals
- Wire **search** in `AdminDemandsFilterBar` to filter demands case-insensitively by customer name, product name, or phone number.
- Wire **status filtering** in `AdminDemandsFilterBar` so selecting All or a specific status (`pending`, `approved`, `rejected`, `completed`) filters the displayed list, combined with the active search query.
- Wire **Approve**, **Reject**, and **Complete** actions in both `AdminDemandsList` and `AdminDemandDetailModal` to update the target demand's status in local client state, keeping all action buttons enabled as in the current UI.
- Wire **Delete** in both `AdminDemandsList` and `AdminDemandDetailModal` to open a confirmation prompt; confirming removes the demand from local client state and closes the detail modal if that demand is currently open.
- Keep `AdminDemandDetailModal` synchronized with status updates made while the modal is open.
- Cover filtering, status transitions, deletion, and modal synchronization with unit tests.

### Non-Goals
- No backend persistence, server actions, API routes, or database writes (changes live in client memory and reset on page reload).
- No authentication, authorization, or role checks.
- No status-transition restrictions or disabling of action buttons based on current status.
- No sorting or pagination.

## Constraints and Assumptions
- Built on the existing Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Vitest stack.
- `src/app/admin/demands/page.tsx` remains a Server Component passing initial `mockDemands` into `AdminDemandsView`.
- Pure state-transition and filtering logic is kept outside React components so it can be unit-tested directly in Vitest's Node environment.
- Uses an accessible inline confirmation dialog (matching the existing modal accessibility pattern) rather than browser-native `window.confirm`.

## Architecture

### Components & Responsibilities
- **Pure Demand State & Filter Helpers (`src/features/admin/lib/`)**: Pure functions for filtering demands by search query and status, updating a demand's status, and removing a demand by ID.
- **Demands View Container (`AdminDemandsView`)**: Owns the client-side demands array, search query, active status filter, selected demand ID (or derived selected demand), and pending delete-confirmation demand. Passes state and callbacks down to child components.
- **Demands Filter Bar (`AdminDemandsFilterBar`)**: Controlled presentational component receiving the search query, active status filter, and change callbacks.
- **Demands List (`AdminDemandsList`)**: Receives the filtered demands array and callbacks for View, Approve, Reject, Complete, and Delete.
- **Demand Detail Modal (`AdminDemandDetailModal`)**: Receives the currently selected demand (synchronized from the demands array) and callbacks for Close, Approve, Reject, Complete, and Delete.
- **Delete Confirmation Dialog (`AdminDemandDeleteDialog` or inline confirmation modal)**: Accessible confirmation dialog displaying the target demand's identifier/customer and Confirm/Cancel actions, with Escape and backdrop dismissal.

### Data Flow
Initial `mockDemands` flow from the `/admin/demands` Server Component into `AdminDemandsView` as initial client state. `AdminDemandsView` derives the visible list by applying the pure filter helper using the current search query and status filter. Triggering Approve, Reject, or Complete updates the matching demand in the client state array, which immediately updates both `AdminDemandsList` and `AdminDemandDetailModal`. Triggering Delete sets a pending-delete target; confirming removes the demand from the array, clears the pending-delete target, and clears the active detail selection if it matches the deleted demand.

## Technology Choices
- **Client-side `useState` in `AdminDemandsView`**: Keeps all demands, filter, and modal state local to the feature boundary without introducing external state libraries.
- **Pure helper functions in `src/features/admin/lib/`**: Separates filtering and state-transition rules from React components for straightforward unit testing.
- **Accessible inline confirmation dialog over `window.confirm`**: Matches the existing `AdminDemandDetailModal` accessibility semantics (focus management, Escape/backdrop dismissal, ARIA roles) and avoids blocking browser dialogs.

## Risks and Open Unknowns
- **Ephemeral state**: Because there is no persistence layer yet, all status updates and deletions reset when the page reloads.

## Research List
- **Derived state vs. duplicated state in React**: Matters for keeping `selectedDemand` in `AdminDemandDetailModal` synchronized with updates to the demands array without stale copies.
- **Accessible confirmation dialog (`alertdialog` / `dialog` ARIA roles)**: Matters for focus trapping, `Escape` handling, and screen-reader announcements on destructive actions.

## Definition of Done
- Typing in the search input and selecting status filters in `AdminDemandsFilterBar` updates the displayed list in real time.
- Clicking Approve, Reject, or Complete in either the list or the detail modal updates the demand's status badge in both places.
- Clicking Delete opens a confirmation prompt; confirming removes the demand from the list and closes the detail modal if open, while canceling leaves the demand unchanged.
- Pure unit tests cover filtering, status updates, and deletion; lint, typecheck, and the full Vitest suite pass.
