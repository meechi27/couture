# Technical Plan: Admin Products Detail Modal (`/admin/products`)

## Overview
Replace the `/admin/products` list's **View** navigation link with an accessible inline detail modal (`AdminProductDetailModal`) matching the `/admin/demands` modal experience, while keeping the `/admin/products/[id]` route intact for direct URL access.

The modal experience already exists in the admin demands feature (`AdminDemandDetailModal` and `AdminDemandDeleteDialog`), including backdrop dismissal, focus trapping, background `inert` handling, and `Escape` handling. Rather than creating a third copy of that dialog markup for products, this plan extracts the repeated dialog shell into a single reusable admin dialog component and migrates the two demand dialogs onto it before building the product modal on top of it.

## Goals and Non-Goals

### Goals
- Extract the shared admin dialog shell (overlay, panel, ARIA wiring, focus trap, dismissal) from the existing demand dialogs into one reusable component.
- Migrate `AdminDemandDetailModal` and `AdminDemandDeleteDialog` onto the shared shell with no behavioral or accessibility change.
- Replace the `<Link>` **View** control in `AdminProductsList` with a button callback that opens an inline product detail modal.
- Build `AdminProductDetailModal` on the shared shell, displaying product details (`name`, `id`, `category`, formatted `price`).
- Introduce `AdminProductsView` as the Client Component boundary holding the selected product state for `/admin/products`.
- Keep `/admin/products/[id]` and `AdminProductDetail` working for direct URLs.
- Cover the shell, modal, and updated list/view rendering with unit tests.

### Non-Goals
- No product edit, create, or delete actions.
- No search or category filtering controls on `/admin/products`.
- No visual redesign of the demand dialogs; their current appearance and ARIA contracts must be preserved.
- No migration of `mockProducts` to PostgreSQL in this phase.

## Constraints and Assumptions
- Built on the existing Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Vitest stack.
- Reuses `useAdminDialogFocus`, `handleDemandDialogDismissal`, and `CloseIcon` rather than duplicating modal accessibility logic.
- The shared shell must preserve the existing demand dialog contracts: `role="dialog"` for details, `role="alertdialog"` for the delete confirmation, stable `aria-labelledby`/`aria-describedby` ids, and their current unit-test assertions.
- The two demand dialogs differ in initial focus (close button vs. Cancel button) and panel width/scrolling (`max-w-lg` scrollable vs. `max-w-md` fixed), so the shell needs extension points for these rather than hard-coded values.
- Nested dialogs already work through the topmost-dialog guard in `useAdminDialogFocus`; the shell must not change that behavior.
- `/admin/products` continues to load `mockProducts` from `src/features/products/mock-products.ts`.

## Architecture

### Components & Responsibilities
- **Admin Dialog Shell (`src/features/admin/ui/admin-dialog-shell.tsx`)**: Client Component that owns the fixed backdrop, the dialog panel container, `role`, `aria-modal`, labelling ids, focus trapping, background `inert` handling, `Escape` dismissal, and backdrop-click dismissal. It renders nothing when closed. It accepts the panel role, labelling/description ids, an optional initial-focus target, a panel styling extension point, and a close-control slot so each consumer keeps its own header layout and close-button placement.
- **Product Detail Modal (`src/features/admin/ui/admin-product-detail-modal.tsx`)**: Client Component built on the shared shell, rendering the product title, a screen-reader description, the close control, and `name`, `id`, `category`, and `formatPrice(product.price)`; renders nothing when the product is `null`.
- **Demand Detail Modal (`src/features/admin/ui/admin-demand-detail-modal.tsx`)**: Refactored to render through the shared shell, keeping its current ids, title, fields, and status action buttons.
- **Demand Delete Dialog (`src/features/admin/ui/admin-demand-delete-dialog.tsx`)**: Refactored to render through the shared shell with its `alertdialog` role and Cancel/Confirm actions, keeping initial focus on Cancel.
- **Products List (`src/features/admin/ui/admin-products-list.tsx`)**: Accepts an `onViewProduct` callback and renders a **View** button instead of a route `<Link>`.
- **Products View Container (`src/features/admin/ui/admin-products-view.tsx`)**: Thin Client Component holding `selectedProduct` in local state and wiring `AdminProductsList` to `AdminProductDetailModal`.
- **Products Route (`src/app/admin/products/page.tsx`)**: Server Component rendering `AdminPageHeader` and `AdminProductsView` with `mockProducts`.

### Data Flow
`AdminProductsPage` passes `mockProducts` into `AdminProductsView`, which passes them to `AdminProductsList`. Clicking **View** on a product row sets `selectedProduct` in `AdminProductsView`, opening `AdminProductDetailModal`; closing via the close control, backdrop click, or `Escape` clears `selectedProduct`.

The demands flow is unchanged from the user's perspective: `AdminDemandsView` continues to own selection and deletion state, while its two dialogs now delegate overlay, focus, and dismissal behavior to the shared shell.

## Technology Choices
- **Extract one shared admin dialog shell instead of adding a product-specific copy**: A single source of truth for overlay, focus trap, background `inert`, and dismissal keeps WAI-ARIA behavior consistent and prevents the modal markup from drifting across features. Tradeoff: the shell needs extension points (role, panel styling, initial focus, close slot) to fit all three dialogs without forcing a redesign.
- **Keep feature-specific content components (`AdminProductDetailModal`, demand dialogs)**: Content, ids, and actions stay close to their domain instead of a single generic modal with growing conditional props. Tradeoff: one extra thin component per dialog.
- **Reuse `useAdminDialogFocus` and `handleDemandDialogDismissal` unchanged**: Their stacking and focus-restoration logic is already tested. Tradeoff: the helper names remain demand-flavored, but renaming them is out of scope and would add churn.
- **Keep `/admin/products/[id]`**: Preserves direct URLs and bookmarks with zero breaking changes.

## Risks and Open Unknowns
- **Demand dialog regressions**: Existing tests assert exact ids, roles, labels, and rendered text. The migration must preserve them; any intentional markup change should be reflected in those tests rather than silently accepted.
- **Shell API pressure**: Over-generalizing (for example one modal with many conditional props) risks a harder-to-read component than the duplication it removes. The shell should stay limited to dialog mechanics, not content.
- **Initial-focus differences**: Details focuses its close control; the delete confirmation focuses Cancel. The shell must support both without a required close button.
- **Panel layout differences**: Scrolling and max width differ between dialogs; the shell must allow per-consumer panel classes.
- **Existing tests for `AdminProductsList`**: Tests asserting `<a href="/admin/products/...">` for **View** will need updating to the new button callback.

## Research List
- **WAI-ARIA `dialog` vs. `alertdialog` roles**: The shared shell must support both; the delete confirmation is an interruptive alert dialog while the detail views are regular dialogs.
- **Focus management with consumer-owned initial focus**: Creating a stable initial-focus target when the focusable control lives in consumer markup (close button vs. Cancel button).
- **Composition patterns for shared dialog shells**: Children plus optional slots/render props versus compound components, and their effect on layout ownership.
- **Accessible modal markup and `inert` backgrounds**: Confirm the extracted shell preserves the current background-hiding behavior for nested dialogs.
- **Testing Client Components with `renderToStaticMarkup`**: The project's established test approach; confirm how the shell's closed state and ARIA attributes are asserted.

## Definition of Done
- One shared admin dialog shell is used by the demand detail modal, the demand delete dialog, and the new product detail modal.
- Demand dialog behavior, markup contracts, and existing tests remain green after the migration.
- Clicking **View** on `/admin/products` opens `AdminProductDetailModal` in place with `name`, `id`, `category`, and formatted `price`, and closes via the close control, backdrop click, or `Escape`.
- Direct navigation to `/admin/products/[id]` still works.
- Unit tests, ESLint, TypeScript typecheck, and `npm run build` pass.
