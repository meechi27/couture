# Review: Admin Demands UI (`/admin/demands`)

**Scope:** all eight ticked steps (1–8).
**Sources:** `plan.md`, `steps.md`, `.agents/skills/my-review/references/patterns.md`, `my-skills/map.md`, and the code in `src/features/admin/`, `src/app/admin/demands/`, `src/features/demand/lib/`, and the admin tests.

## Blocker

### 1. Required unit tests for the modal and view container do not exist

**Where:** `src/features/admin/tests/` (only `admin-demands-list.test.ts` and `admin-navigation.test.ts` exist), `src/features/admin/ui/admin-demand-detail-modal.tsx`, `src/features/admin/ui/admin-demands-view.tsx`, `src/features/admin/ui/admin-demands-filter-bar.tsx`; Step 6, Step 7, and Definition of Done.

**What is wrong:** The Definition of Done requires component rendering and modal open/close behavior to be covered by unit tests. Only list rendering, the empty state, the timestamp formatter, and the navigation entry are tested. Nothing renders the filter bar or the view container, and nothing asserts that close button, backdrop, or `Escape` dismisses the dialog, that focus moves to and returns from the dialog, or that the page scroll lock is applied and released. The dismissal logic sits inline in a client `useEffect` with direct `document` and `window`-style access, so it cannot be exercised by the project's server-render test approach, and the project has no DOM test environment or testing library; the plan did not authorize adding dependencies. This is also the one part of the feature with real behavior, so it is the part most exposed to regressions.

**Pattern:** 1 Missing; 22 Testability.

**Research:** Vitest DOM environments (`jsdom`, `happy-dom`), React Testing Library event simulation, extracting keyboard/dismissal logic into a pure handler the way `handleDrawerKeyDown` is extracted in the mobile sidebar.

## Important

### 2. The dialog is marked modal but does not contain focus or hide the background

**Where:** `src/features/admin/ui/admin-demand-detail-modal.tsx` (dialog markup and its `useEffect`).

**What is wrong:** The dialog declares itself modal and moves focus to the close button once, but Tab and Shift+Tab can walk out of the dialog into the obscured demand list, the background is never made inert or hidden from assistive technology, and the dialog has no description reference. The `aria-modal` promise is therefore false: keyboard and screen-reader users can leave a dialog that is supposed to trap them, which is exactly the focus management the plan and Step 6 research call out. The mobile drawer in the same feature already implements a trap, so the behavior is inconsistent across the admin feature.

**Pattern:** 13 Correctness; 21 Consistency of interfaces.

**Research:** WAI-ARIA Authoring Practices dialog pattern, focus trap algorithms, the `inert` attribute, `aria-describedby`, `aria-modal` semantics.

### 3. The detail modal depends on the list screen for shared presentation pieces

**Where:** imports in `src/features/admin/ui/admin-demand-detail-modal.tsx` from `src/features/admin/ui/admin-demands-list.tsx`; ownership of `DemandActionButton`, `DemandStatusBadge`, `formatDemandTimestamp`, `DEMAND_ACTION_NOOP`.

**What is wrong:** Reusable demand presentation primitives are defined inside the list component file, and the modal reaches into that sibling screen module for them. The plan positions the list and the modal as peer components; instead the list is now a de facto shared module with an unclear owner. Any change to the list file for list-layout reasons can ripple into the modal, and the module name no longer describes what it exports.

**Pattern:** 16 Coupling and cohesion; 11 File and class size / mixed responsibilities.

**Research:** Dependency direction between sibling UI modules, feature-internal shared primitives modules, module ownership and public surface.

### 4. The modal effect re-runs on every parent render because the close callback is not stable

**Where:** `useEffect` dependency list in `src/features/admin/ui/admin-demand-detail-modal.tsx`; `closeDemandDetail` created inline in `src/features/admin/ui/admin-demands-view.tsx`.

**What is wrong:** The close callback is recreated on each view render, so the effect's teardown and setup run again whenever the view re-renders while the dialog is open. Teardown restores the page scroll and focuses the original trigger behind the overlay, then setup immediately refocuses the close button and re-locks the page. Today this is masked because the view re-renders only on selection changes; the moment the visual-only filter controls gain state, a re-render while the dialog is open will produce a visible focus jump and repeated lock/unlock of page scrolling, and the document key listener is needlessly resubscribed.

**Pattern:** 13 Correctness (unhandled edge cases); 16 Coupling and cohesion.

**Research:** Effect dependency identity, callback stabilization (`useCallback`, `useEffectEvent`), React effect cleanup and double-invocation semantics.

## Minor

### 5. Status display labels have two sources of truth

**Where:** `DEMAND_STATUS_FILTER_LABELS` in `src/features/admin/ui/admin-demands-filter-bar.tsx`; `formatDemandStatusLabel` in `src/features/admin/ui/admin-demands-list.tsx`.

**What is wrong:** The filter bar hardcodes the human-readable label for each status, while the list derives it by capitalizing the status value. Adding or renaming a status requires editing two unrelated places, and the two label sources can drift.

**Pattern:** 6 Duplication; 7 Hardcoded values.

**Research:** Single source of truth for enum display metadata, deriving labels from a shared constant.

### 6. Empty-string measurements and notes render as blank fields

**Where:** `src/features/admin/ui/admin-demand-detail-modal.tsx` (fallback handling for optional fields); contract in `src/features/demand/lib/demand-schema.ts`.

**What is wrong:** The fallback only covers absent values, but the underlying demand contract accepts an empty string for measurements and notes. Real submitted demands can therefore show an empty cell instead of the intended "Not provided" placeholder, so the same field reads differently depending on whether it is undefined or blank.

**Pattern:** 13 Correctness (unhandled edge cases); 10 Defensive code.

**Research:** Nullish versus falsy checks, normalizing optional string fields at the data boundary.

### 7. Timestamp formatting has no invalid-input path

**Where:** `formatDemandTimestamp` in `src/features/admin/ui/admin-demands-list.tsx`.

**What is wrong:** Any value that is not a parseable date is formatted into the literal "Invalid Date" with no guard or fallback, and nothing in the demand contract guarantees a valid ISO timestamp. The current mocks are safe, but the formatter is exported as a general utility and will be reused by real data.

**Pattern:** 10 Defensive code (no protection where something can fail); 13 Correctness.

**Research:** Date parsing failure modes, validating ISO timestamps at the boundary, display fallbacks for unparseable dates.

### 8. Locale and time zone are hardcoded and undocumented

**Where:** `DEMAND_TIMESTAMP_FORMATTER` in `src/features/admin/ui/admin-demands-list.tsx`; the fixed expected string in `src/features/admin/tests/admin-demands-list.test.ts`.

**What is wrong:** The formatter fixes an English locale and UTC, which conflicts with the Algerian/dinar context the rest of the app is built around and is not named or explained as a deliberate choice. The unit test pins the exact output to that configuration, so changing the display locale later requires touching the test.

**Pattern:** 7 Hardcoded values; 24 Documentation.

**Research:** `Intl.DateTimeFormat` locale resolution, application-level locale and time-zone configuration, deterministic formatting in tests.

### 9. Status filter controls expose no selection state

**Where:** `AdminDemandsFilterBar` in `src/features/admin/ui/admin-demands-filter-bar.tsx`.

**What is wrong:** The status filters are rendered as a group of toggle-like buttons inside a form fieldset, but none of them carries a pressed/selected state and none is visually distinguished. Because the control set reads as a radio/toggle group, assistive technology and sighted users get no indication of which filter is intended to be active, and no model for how the "All" option relates to the others. Wiring this later will require reworking the semantics, not just adding handlers.

**Pattern:** 8 Style (accessibility conventions); 21 Consistency of interfaces.

**Research:** Toggle button `aria-pressed` versus radio group semantics, segmented-control accessibility, accessible naming of filter groups.
