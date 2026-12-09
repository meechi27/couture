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

# AFTER REVIEW

**Round 1**

## Step 9
- [x] **Title:** Move shared demand presentation pieces into a dedicated module

**Concept:** Shared demand UI primitives with one clear owner.

**How to do it:** Create a module in the admin feature UI layer for the status badge, the action button, the timestamp formatter, and the no-op action constant. Move these implementations out of the demands list component. Update the demands list and the demand detail modal to import from the new module. Keep the list component responsible only for list layout, the empty state, and the View trigger.

**Research:** Module ownership and dependency direction, direct imports versus barrel files.

## Step 10
- [ ] **Title:** Unify the demand status display labels

**Concept:** One source of truth for demand status labels.

**How to do it:** Define one mapping from each admin demand status to its display label inside the shared demand UI module. Use that mapping in the filter bar and in the status badge. Remove the local label map in the filter bar and the capitalization helper in the list. Keep the All option label local to the filter bar.

**Research:** Enum display metadata, single source of truth for labels.

## Step 11
- [ ] **Title:** Name and document the timestamp locale and time zone

**Concept:** Explicit formatting configuration for demand timestamps.

**How to do it:** Replace the inline locale and time zone values in the timestamp formatter with named constants in the shared module. Add a short comment that states the choice is deliberate. Keep the formatted output unchanged, and confirm the existing timestamp test still expects the same text.

**Research:** Intl locale resolution, deterministic tests for formatted dates.

## Step 12
- [ ] **Title:** Add an invalid-date fallback to the timestamp formatter

**Concept:** A failure path for unparseable demand timestamps.

**How to do it:** Validate the parsed date before you format it. Return a named placeholder when the input cannot be parsed. Add test cases for malformed input and empty input to the existing formatter tests.

**Research:** Date parsing failure modes, detecting an invalid timestamp value.

## Step 13
- [ ] **Title:** Treat empty optional demand values as not provided

**Concept:** Display normalization for optional demand strings.

**How to do it:** In the modal detail fields, treat an absent value, an empty string, and a whitespace-only string as the not-provided placeholder. Use the same placeholder for measurements and notes. Add a test case that covers an empty string.

**Research:** Nullish versus falsy checks, normalizing optional strings at the display boundary.

## Step 14
- [ ] **Title:** Stabilize the modal close callback

**Concept:** Stable effect dependencies for the detail modal.

**How to do it:** In the demands view container, wrap the open and close callbacks so their identity stays stable across renders. Pass the stable close callback to the modal, and use it in the modal effect dependency list. Confirm that the effect does not tear down when the view re-renders while the modal is open.

**Research:** Callback identity, effect cleanup semantics, React effect re-run rules.

## Step 15
- [ ] **Title:** Contain focus inside the modal and hide the background

**Concept:** Complete modal dialog semantics.

**How to do it:** Extend the dialog so Tab and Shift+Tab cycle through its own focusable elements, following the mobile drawer approach. Make the rest of the page unavailable to assistive technology while the dialog is open, and restore it on close. Add a description reference for the dialog, or a labeled summary that the dialog already shows. Keep the existing close button, Escape, and backdrop dismissal paths.

**Research:** WAI-ARIA dialog pattern, focus trap algorithms, the inert attribute, aria-describedby, focus restoration.

## Step 16
- [ ] **Title:** Extract the modal dismissal logic into a plain handler

**Concept:** Testable modal keyboard and dismissal behavior.

**How to do it:** Move the Escape key decision, the backdrop target check, and the Tab trap decision into a plain handler outside the component, following the mobile drawer pattern. The modal keeps the DOM event wiring and calls the handler. Keep the handler independent of React state.

**Research:** Pure event handlers, event target checks, testable keyboard handling.

## Step 17
- [ ] **Title:** Extract the demand selection transitions into a plain helper

**Concept:** Testable open and close selection state.

**How to do it:** Move the selected-demand open and close transitions into a small helper that the view container calls. Keep the helper free of React so it runs in the Node test environment. The view container keeps the state hook and passes the results to the list and the modal.

**Research:** Pure state transitions, separating state logic from React components.

## Step 18
- [ ] **Title:** Add selection state to the status filter controls

**Concept:** Readable filter semantics for the visual-only controls.

**How to do it:** Give the status filters a single active option, with All active by default. Expose the active state to assistive technology and show it with a distinct style. Do not add filtering behavior. Keep the search input unchanged.

**Research:** Pressed-state semantics versus single-select group semantics, segmented control accessibility, accessible names for filter controls.

## Step 19
- [ ] **Title:** Add rendering tests for the demands components

**Concept:** Render coverage for the new demands UI.

**How to do it:** Add server-render tests for the filter bar and the demands view with mock demands. Render the modal directly in its open state with a selected demand, and cover every detail field plus the empty-value placeholders. Cover the closed state of the modal. Keep assertions on visible text and accessibility attributes.

**Research:** Static rendering limits for client components, non-snapshot assertions.

## Step 20
- [ ] **Title:** Add behavior tests for modal dismissal and selection

**Concept:** Covered open and close behavior for the demands UI.

**How to do it:** Test the dismissal handler for Escape, a backdrop target match, a backdrop target mismatch, a forward Tab at the last element, a reverse Tab at the first element, and a Tab on an inner element. Test the selection helper for the open and close transitions. Test the invalid-date fallback and the empty-value normalization. Keep the assertions on returned values, not on the DOM.

**Research:** Handler test matrices, event-shaped test doubles.

## Step 21
- [ ] **Title:** Verify the demands feature against the definition of done

**Concept:** Final static checks for the completed feature.

**How to do it:** Run the test suite, lint, and typecheck for the whole project. Confirm the demands tests pass, the navigation entry still appears, and the timestamps keep their expected format. Fix any failure before you mark the steps complete. Do not change behavior to satisfy a test unless the test matches the plan.

**Research:** none
