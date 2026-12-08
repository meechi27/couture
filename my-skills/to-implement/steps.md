# Steps: Admin Demands UI (`/admin/demands`)

## Step 1
- [x] **Title:** Define the admin demand data contract and status types

**Concept:** Shared TypeScript domain contract for admin-facing demand records.

**How to do it:** Create a types module in the admin feature (`src/features/admin/admin-demand.types.ts`) defining the demand status union (pending, approved, rejected, completed) and the admin demand record interface. Include an identifier, customer name, phone number, requested product identifier and display name, selected size using the existing `DEMAND_SIZES` type, optional measurements and notes, status, and creation timestamp.

**Research:** TypeScript union types and type imports across feature boundaries.

## Step 2
- [x] **Title:** Create static mock demand records

**Concept:** Static fixture data for UI-first development.

**How to do it:** Create a mock data module (`src/features/admin/mock-demands.ts`) exporting a typed array of sample admin demand records covering all status variants (pending, approved, rejected, completed), optional fields both populated and omitted, and product identifiers/names aligned with the existing mock products.

**Research:** none

## Step 3
- [x] **Title:** Register the Demands route and icon in admin navigation

**Concept:** Exhaustive icon mapping and navigation configuration.

**How to do it:** Extend `AdminIconName` and `adminNavigationItems` in `src/features/admin/admin-navigation.ts` to add a "Demands" entry pointing to `/admin/demands` with a new icon key. Add the matching SVG case to `AdminIcon` in `src/features/admin/ui/admin-icons.tsx` so the exhaustive type check passes and the link appears in both desktop and mobile sidebars. Update existing admin navigation tests if they assert the exact item count or labels.

**Research:** TypeScript exhaustive switch checking with `never`.

## Step 4
- [x] **Title:** Build the visual-only demands filter bar component

**Concept:** Presentational UI shell for future search and status filtering.

**How to do it:** Create `src/features/admin/ui/admin-demands-filter-bar.tsx` as a presentational component rendering a search text input and status filter buttons or selector (All, Pending, Approved, Rejected, Completed). Render them as normal enabled-looking controls with no filtering logic or state mutations attached, styled to match the existing neutral Tailwind admin palette.

**Research:** Accessible form labels and visual-only control patterns in Tailwind CSS.

## Step 5
- [x] **Title:** Build the demands list component with unwired action buttons

**Concept:** Responsive list presentation with empty state and visual action triggers.

**How to do it:** Create `src/features/admin/ui/admin-demands-list.tsx` accepting the array of admin demand records and a callback prop for opening a demand's detail modal. Include a helper to detect an empty list and render an empty-state card when no demands exist. For populated lists, render a responsive desktop header and mobile-friendly cards showing customer name, requested product, size, phone, status badge, timestamp, a **View** button wired to the selection callback, and enabled-looking **Approve**, **Reject**, **Complete**, and **Delete** buttons with no-op handlers.

**Research:** Responsive CSS Grid table-to-card layouts in Tailwind CSS.

## Step 6
- [x] **Title:** Build the accessible inline demand detail modal

**Concept:** Accessible modal dialog presentation and keyboard/backdrop dismissal.

**How to do it:** Create `src/features/admin/ui/admin-demand-detail-modal.tsx` accepting the selected demand record (or null) and an on-close callback. When a demand is selected, render a modal dialog with proper ARIA dialog role, labeled title, backdrop click dismissal, `Escape`-key listener, and a close button. Display all demand fields (customer name, phone, product name and ID, size, measurements, notes, status badge, and timestamp) along with enabled-looking **Approve**, **Reject**, **Complete**, and **Delete** buttons wired to no-op handlers.

**Research:** WAI-ARIA dialog pattern, `Escape`-key dismissal, and focus management in React.

## Step 7
- [x] **Title:** Build the client view container for modal state

**Concept:** Minimal Client Component boundary for local modal selection state.

**How to do it:** Create `src/features/admin/ui/admin-demands-view.tsx` as a Client Component accepting the static demands array. Hold only the currently selected demand in local state, render `AdminDemandsFilterBar` above `AdminDemandsList`, and pass the selection/clear handlers between `AdminDemandsList` and `AdminDemandDetailModal`. Perform no filtering, sorting, or status mutation on the demands array.

**Research:** Next.js App Router Server vs. Client Component boundaries.

## Step 8
- [x] **Title:** Create the `/admin/demands` route page

**Concept:** Next.js App Router Server Component route entry.

**How to do it:** Create `src/app/admin/demands/page.tsx` rendering `AdminPageHeader` with the title "Demands" and `AdminDemandsView` populated with the static mock demands array.

**Research:** Next.js App Router page conventions.
