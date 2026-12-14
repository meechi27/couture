# Technical Plan: Admin Products Detail Modal (`/admin/products`)

## Overview
Replace the `/admin/products` list's **View** navigation link with an accessible inline detail modal (`AdminProductDetailModal`) matching the `/admin/demands` modal experience, while keeping the `/admin/products/[id]` route intact for direct URL access.

## Goals and Non-Goals

### Goals
- Replace the `<Link>` **View** control in `AdminProductsList` with a button callback that opens an inline product detail modal.
- Build `AdminProductDetailModal` displaying product details (`name`, `id`, `category`, formatted `price`), reusing the existing admin dialog focus management (`useAdminDialogFocus`) and dismissal logic (`handleDemandDialogDismissal`).
- Introduce `AdminProductsView` as the Client Component boundary holding the selected product state for `/admin/products`.
- Keep `/admin/products/[id]` and `AdminProductDetail` working for direct URLs.
- Cover the modal and updated list/view rendering with unit tests.

### Non-Goals
- No product edit, create, or delete actions.
- No search or category filtering controls on `/admin/products`.
- No migration of `mockProducts` to PostgreSQL in this phase.

## Constraints and Assumptions
- Built on the existing Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Vitest stack.
- Reuses `useAdminDialogFocus`, `handleDemandDialogDismissal`, `CloseIcon`, and `formatPrice` rather than duplicating modal accessibility logic.
- `/admin/products` continues to load `mockProducts` from `src/features/products/mock-products.ts`.

## Architecture

### Components & Responsibilities
- **Product Detail Modal (`src/features/admin/ui/admin-product-detail-modal.tsx`)**: Accessible `role="dialog"` (`aria-modal="true"`, `aria-labelledby`, `aria-describedby`) rendering `product.name`, `product.id`, `product.category`, and `formatPrice(product.price)`, with close button, `Escape`-key, backdrop click dismissal, focus trapping, and background `inert` handling via `useAdminDialogFocus`.
- **Products List (`src/features/admin/ui/admin-products-list.tsx`)**: Accepts `onViewProduct` callback and renders a **View** button instead of a route `<Link>`.
- **Products View Container (`src/features/admin/ui/admin-products-view.tsx`)**: Thin Client Component holding `selectedProduct` in local state and wiring `AdminProductsList` to `AdminProductDetailModal`.
- **Products Route (`src/app/admin/products/page.tsx`)**: Server Component rendering `AdminPageHeader` and `AdminProductsView` with `mockProducts`.

### Data Flow
`AdminProductsPage` passes `mockProducts` into `AdminProductsView`, which passes them to `AdminProductsList`. Clicking **View** on a product row sets `selectedProduct` in `AdminProductsView`, opening `AdminProductDetailModal`; closing via the close button, backdrop click, or `Escape` clears `selectedProduct`.

## Technology Choices
- **Reuse existing admin dialog utilities (`useAdminDialogFocus`, `handleDemandDialogDismissal`)**: Ensures consistent WAI-ARIA modal semantics and avoids duplicating focus-trap or `inert` logic.
- **Keep `/admin/products/[id]`**: Preserves direct URLs and bookmarks with zero breaking changes.

## Risks and Open Unknowns
- **Existing tests for `AdminProductsList`**: Tests asserting `<a href="/admin/products/...">` for the **View** button will need updating to reflect the new button callback.

## Research List
- **WAI-ARIA dialog semantics and focus management**: Already established in `useAdminDialogFocus` and `AdminDemandDetailModal`.

## Definition of Done
- Clicking **View** on `/admin/products` opens `AdminProductDetailModal` in place with `name`, `id`, `category`, and formatted `price`, and closes via close button, backdrop click, or `Escape`.
- Direct navigation to `/admin/products/[id]` still works.
- Unit tests, ESLint, TypeScript typecheck, and `npm run build` pass.
