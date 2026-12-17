# Technical Plan: Simplify Admin Over-Abstractions & Unify Detail Modal

## Overview
Clean up premature abstractions, dead single-use helpers, and noisy single-use constants in `src/features/admin/`, and consolidate the demand and product detail modals—along with their micro-wrapper files—into a single shared `AdminDetailModal` component used directly by both admin views.

## Goals and Non-Goals

### Goals
- Remove unused or trivial one-line helpers (`admin-demand-selection.ts` and its test, `isAdminDemandsListEmpty`, `isAdminProductsListEmpty`, and unused `DEMAND_ACTION_NOOP`).
- Inline single-use constants for obvious UI strings, route paths, and element IDs across `admin-demands-filter-bar.tsx`, `admin-demands-view.tsx`, `admin-demand-ui.tsx`, `admin-demand-delete-dialog.tsx`, and `manage-demands.ts`.
- Replace `AdminDetailField`, `AdminDialogCloseButton`, `AdminDemandDetailModal`, and `AdminProductDetailModal` with a single `AdminDetailModal` (`src/features/admin/ui/admin-detail-modal.tsx`) that renders a dialog header, description, close button, `<dl>` field list, and optional action footer inside `AdminDialogShell`.
- Update `AdminDemandsView` and `AdminProductsView` to render `AdminDetailModal` directly with their domain-specific title, subtitle, description, fields, and actions.
- Update and consolidate admin modal/list unit tests so all behavior and accessibility assertions pass.

### Non-Goals
- No changes to user-facing visual design, layout, or accessibility semantics (`role="dialog"`, `aria-modal`, `aria-labelledby`, `aria-describedby`, focus trapping, `inert` background handling).
- No changes to PostgreSQL schema, Drizzle store, or Server Action behavior.
- No changes outside `src/features/admin/`.

## Constraints and Assumptions
- Built on the existing Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Vitest stack.
- `AdminDialogShell` (`admin-dialog-shell.tsx`), `useAdminDialogFocus`, and `handleDemandDialogDismissal` remain shared between `AdminDetailModal` and `AdminDemandDeleteDialog`.
- Existing test coverage for demand detail rendering (including `Product removed` and `Not provided` placeholders) and product detail rendering (name, ID, category, formatted price) is preserved against `AdminDetailModal` and the view components.

## Architecture

### Components & Responsibilities
- **Shared Detail Modal (`src/features/admin/ui/admin-detail-modal.tsx`)**: Generic admin detail dialog built on `AdminDialogShell`. Accepts `isOpen`, `title`, optional `subtitle`, screen-reader `description`, `closeLabel`, a list of `{ label, value }` field entries, optional `footer` content (for workflow action buttons), and `onClose`. Owns the header, close button, and `<dl>` field grid inline without separate micro-component files.
- **Admin Demands View (`AdminDemandsView`)**: Passes the selected demand's title, ID subtitle, screen-reader summary, formatted detail fields (customer, phone, product with `Product ID` or `Product removed` fallback, size, measurements, notes, status badge, created timestamp), and workflow action buttons directly into `AdminDetailModal`.
- **Admin Products View (`AdminProductsView`)**: Passes the selected product's title, screen-reader summary, and formatted detail fields (name, ID, category, formatted price) directly into `AdminDetailModal`.
- **Admin Lists & UI Helpers (`AdminDemandsList`, `AdminProductsList`, `admin-demand-ui.tsx`, `AdminDemandsFilterBar`, `AdminDemandDeleteDialog`, `manage-demands.ts`)**: Inline trivial length checks (`items.length === 0`) and obvious single-use literals so each file reads directly top-to-bottom.

### Data Flow
Both `AdminDemandsView` and `AdminProductsView` continue to manage selection state locally and pass derived field arrays and callbacks directly to `AdminDetailModal`, removing the intermediate `AdminDemandDetailModal` and `AdminProductDetailModal` layers.

## Technology Choices
- **Single `AdminDetailModal` over two domain modals**: Eliminates four small files (`admin-detail-field.tsx`, `admin-dialog-close-button.tsx`, `admin-demand-detail-modal.tsx`, `admin-product-detail-modal.tsx`) while keeping both views predictable and consistent.
- **Retain `AdminDialogShell`**: Still shared by two distinct dialog types (`AdminDetailModal` and `AdminDemandDeleteDialog`) that differ in ARIA role (`dialog` vs `alertdialog`) and body structure.

## Risks and Open Unknowns
- **Test imports**: Existing unit tests importing `isAdminDemandsListEmpty`, `isAdminProductsListEmpty`, `AdminDemandDetailModal`, `AdminProductDetailModal`, or `admin-demand-selection.ts` must be updated or replaced when those symbols are removed.

## Research List
- **Rule of Three and avoiding premature abstraction**: Matters for keeping shared UI components simple without over-parameterizing them.

## Definition of Done
- Dead helpers (`admin-demand-selection.ts`, `isAdminDemandsListEmpty`, `isAdminProductsListEmpty`, `DEMAND_ACTION_NOOP`) and micro-files (`admin-detail-field.tsx`, `admin-dialog-close-button.tsx`, `admin-demand-detail-modal.tsx`, `admin-product-detail-modal.tsx`) are removed.
- Single-use string constants in the targeted admin files are inlined.
- `AdminDetailModal` powers both `/admin/demands` and `/admin/products` detail views with identical accessibility and visual behavior.
- Vitest (`npx vitest run`), ESLint (`npm run lint`), TypeScript (`npx tsc --noEmit`), and Next.js build (`npm run build`) all pass.
