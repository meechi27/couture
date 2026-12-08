# Technical Plan: Admin Demands UI (`/admin/demands`)

## Overview
A UI-only first step for the `/admin/demands` management screen in the couture admin panel. It renders static mock customer demand records in a responsive list alongside visual-only filter/search controls and workflow action buttons (Approve, Reject, Complete, Delete). The only interactive behavior in this phase is opening and closing the inline detail modal for a selected demand.

## Goals and Non-Goals

### Goals
- Add a **Demands** navigation item to the admin sidebar pointing to `/admin/demands`.
- Build the `/admin/demands` page matching the existing admin layout and visual system.
- Display a responsive list of mock demands showing summary fields (customer name, requested product, size, phone, status badge, and timestamp) plus an empty-state view.
- Render the visual UI for filter/search controls and full workflow action buttons (View, Approve, Reject, Complete, Delete) as normal enabled-looking elements without wiring any business logic.
- Implement open/close interaction for an accessible inline detail modal when clicking **View**, showing full demand details (including measurements and notes) alongside the unwired action buttons.

### Non-Goals
- No filtering, searching, sorting, or pagination logic.
- No status-transition, approval, rejection, completion, or deletion logic (no state mutations).
- No server actions, API routes, or database persistence.
- No authentication or authorization checks.

## Constraints and Assumptions
- Built on the existing Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4 stack.
- Reuses existing admin shell components (`AdminSidebarProvider`, `AdminPageHeader`, `AdminIcons`) and demand domain definitions (`DEMAND_SIZES`).
- Unwired controls (filter/search inputs and Approve, Reject, Complete, Delete buttons) are rendered as standard enabled-looking UI elements with no-op handlers.
- Mock demand records reference products consistent with the existing mock product catalog.

## Architecture

### Components & Responsibilities
- **Admin Navigation (`src/features/admin/admin-navigation.ts`, `admin-icons.tsx`)**: Registers the `/admin/demands` route and its icon for desktop and mobile sidebars.
- **Demands Route (`src/app/admin/demands/page.tsx`)**: Server route entry that renders the page header and passes static mock demand records to the demands UI container.
- **Mock Demands & Types (`src/features/admin/` or `src/features/demand/`)**: Defines the admin demand record contract (submitted demand fields plus identifier, status, and timestamp) and static mock data.
- **Demands View Container (`AdminDemandsView`)**: Thin client container holding only the selected demand state needed to open and close the detail modal.
- **Demands Filter Bar (`AdminDemandsFilterBar`)**: Presentational component rendering the visual search input and status filter controls with no filtering behavior.
- **Demands List (`AdminDemandsList`)**: Presentational component rendering responsive demand rows/cards with status badges, unwired action buttons, a **View** trigger, and an empty-state fallback.
- **Demand Detail Modal (`AdminDemandDetailModal`)**: Accessible inline dialog displaying full demand details (customer info, product, size, measurements, notes, status, and unwired action buttons) with button, backdrop, and `Escape`-key dismissal.

### Data Flow
Static mock demand records flow from the `/admin/demands` route into `AdminDemandsView`, which passes them directly to `AdminDemandsList` without transformation. Clicking **View** on a row sets that demand as the active selection in local state, opening `AdminDemandDetailModal`; closing the modal clears the selection. All other buttons and filter inputs are visual placeholders with no-op handlers.

## Technology Choices
- **Inline Modal over Dedicated Route (`/admin/demands/[id]`)**: Chosen so admins can inspect full demand details in place without leaving the list view. Tradeoff: individual demands are not deep-linkable by URL.
- **UI-Only Scope with Static Mock Data**: Keeps this step focused on layout, visual hierarchy, and modal accessibility before introducing state management, validation, or persistence.
- **Native Dialog / ARIA Modal Semantics**: Achieves accessible modal behavior using standard HTML/ARIA attributes and Tailwind CSS without adding third-party UI libraries.

## Risks and Open Unknowns
- **Visual-only controls**: Because filter inputs and action buttons appear enabled without performing actions, future steps must wire them to real state/server actions before user-facing release.

## Research List
- **Accessible Modal Dialog Patterns (WAI-ARIA Dialog / HTML `<dialog>`)**: Matters for focus management, `Escape`-key handling, backdrop click dismissal, and screen-reader announcements in the detail modal.
- **Next.js App Router Server vs. Client Component Boundaries**: Matters for keeping the route entry a Server Component while isolating modal open/close state to a small Client Component boundary.

## Definition of Done
- `/admin/demands` is accessible from the admin sidebar on desktop and mobile.
- Mock demands render in a responsive list with an empty-state fallback.
- Visual-only filter/search controls and enabled-looking action buttons (Approve, Reject, Complete, Delete) are present in the UI with no business logic attached.
- Clicking **View** opens the inline modal with full demand details (including measurements and notes) and closes cleanly via close button, backdrop click, or `Escape`.
- Component rendering and modal open/close behavior are covered by unit tests, and lint/typecheck pass.
