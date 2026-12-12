# Technical Plan: Admin Demands Server Actions & In-Memory Store (`/admin/demands`)

## Overview
Wire the `/admin/demands` admin UI to Next.js Server Actions backed by an in-memory server store seeded from `mockDemands`. Status updates (Approve, Reject, Complete) and deletions execute on the server with input validation, and the UI waits for server confirmation while surfacing pending and error states.

## Goals and Non-Goals

### Goals
- Introduce a server-side in-memory demands store seeded from `mockDemands` so reads, status updates, and deletions share state for the lifetime of the server process.
- Load initial demands in `src/app/admin/demands/page.tsx` from the server store rather than directly importing `mockDemands`.
- Add Next.js Server Actions for updating a demand's status (`pending`, `approved`, `rejected`, `completed`) and deleting a demand by ID, with Zod input validation and structured action results.
- Update `AdminDemandsView` to invoke these Server Actions, wait for the server response before applying/syncing state, show a pending state during in-flight actions, and display an inline error banner if an action fails.
- Revalidate `/admin/demands` on mutations so server-rendered reloads reflect the updated in-memory state.
- Add unit tests for the in-memory store and Server Actions (including validation and not-found error paths).

### Non-Goals
- No database, ORM, or disk persistence (data resets when the server process restarts).
- No authentication, authorization, or session checks.
- No wiring of customer demand submission (`submitDemand`) or admin products in this phase.
- No optimistic UI updates; the UI waits for the server response.
- No server-side search or filtering (search and status filtering remain client-side over the loaded demands).

## Constraints and Assumptions
- Built on the existing Next.js 16 App Router, React 19, TypeScript, Zod, and Vitest stack.
- Pure demand mutation helpers (`updateDemandStatus`, `removeDemand`) and `filterDemands` remain reusable across server store and client state.
- In Next.js dev mode or multi-worker deployments, module state may be isolated per process/worker; a `globalThis`-cached store is assumed for consistent dev-server behavior across hot reloads.
- `AdminDemand` and `ADMIN_DEMAND_STATUSES` remain the canonical domain contract.

## Architecture

### Components & Responsibilities
- **In-Memory Demands Store (`src/features/admin/server/` or `lib/`)**: Server-only module holding the in-memory `AdminDemand[]` collection (cached on `globalThis` and seeded from `mockDemands`), exposing functions to list demands, update a demand's status (returning the updated record or a not-found result), and delete a demand by ID (returning success or not-found).
- **Demand Validation Schemas (`src/features/admin/lib/`)**: Zod schemas validating the demand ID and target `AdminDemandStatus` at the Server Action boundary.
- **Admin Demand Server Actions (`src/features/admin/actions/`)**: `"use server"` actions for updating demand status and deleting a demand. Each validates input with Zod, calls the in-memory store, calls `revalidatePath("/admin/demands")` on success, and returns a typed success/error result (never throwing raw errors to the UI).
- **Demands Route (`src/app/admin/demands/page.tsx`)**: Dynamic Server Component (`force-dynamic` or reading from the store) that fetches the current demands from the server store and passes them to `AdminDemandsView`.
- **Demands View Container (`AdminDemandsView`)**: Calls the Server Actions inside a React transition (`useTransition` / pending state), waits for the returned result, updates local demands state (and closes dialogs on delete) on success, and displays a dismissible inline error message on failure.
- **Action Controls & Dialogs (`AdminDemandsList`, `AdminDemandDetailModal`, `AdminDemandDeleteDialog`)**: Accept a pending/disabled flag during in-flight Server Actions to prevent duplicate submissions while waiting for the server response.

### Data Flow
On page load, `AdminDemandsPage` reads the current demands list from the in-memory server store and passes it to `AdminDemandsView`. When an admin clicks Approve, Reject, Complete, or Confirm Delete, `AdminDemandsView` marks the UI as pending and invokes the corresponding Server Action. The Server Action validates the payload with Zod, mutates the in-memory store, revalidates `/admin/demands`, and returns a typed result. On success, `AdminDemandsView` updates its demands list from the server response (and closes the delete dialog and detail modal if deleted); on failure, it leaves the list unchanged and renders an inline error banner.

## Technology Choices
- **Next.js Server Actions (`"use server"`)**: Matches the existing `submitDemand` pattern in `src/features/demand/actions/` without adding API route boilerplate.
- **`globalThis`-backed in-memory store**: Survives Next.js dev-mode module reloads without introducing a database or filesystem dependency.
- **Wait-for-confirmation (`useTransition`) over optimistic updates**: Keeps UI state truthful to server outcomes and avoids rollback complexity for irreversible deletes.

## Risks and Open Unknowns
- **Process/worker isolation**: In serverless or multi-worker production environments, an in-memory store is not shared across instances and resets on cold starts.
- **Concurrent mutations**: Without a database, simultaneous admin actions in the same process rely on single-threaded JS execution order.

## Research List
- **Next.js Server Actions & `revalidatePath`**: Matters for how App Router mutations refresh Server Component data and return typed results to Client Components.
- **`globalThis` singleton pattern in Next.js**: Matters for preserving in-memory dev state across Hot Module Replacement (HMR) without leaking across unrelated modules.
- **React `useTransition` with async Server Actions**: Matters for tracking pending state cleanly while waiting for server confirmation.

## Definition of Done
- `/admin/demands` loads demands from the in-memory server store.
- Approve, Reject, Complete, and Confirm Delete call Server Actions, show a pending state while waiting, and persist changes in the server store across page refreshes (until server restart).
- Invalid inputs or missing demand IDs return typed errors and display an inline error message in the UI without crashing or corrupting state.
- Unit tests cover the in-memory store and Server Actions; Vitest, ESLint, and TypeScript typecheck pass.
