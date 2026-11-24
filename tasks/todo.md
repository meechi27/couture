# Task List: Code Slop Audit — V1

> Resuming? Read `spec/SPEC-slop-audit.md` and `tasks/plan.md` first.
> Then pick any unchecked task in Phase 2. Check off as you go.

Source spec: `spec/SPEC-slop-audit.md`
Source plan: `tasks/plan.md`

**How to use this list:** do one task per session and check it off. Tasks 3–12 are independent of each other and can be done in any order — pick whichever area you feel like. Only the numbered checkpoints must wait for the tasks above them.

**Rule that applies to every task:** the only file you may write is `docs/audit/slop-audit.md`. Nothing under `src/` changes. If a task tempts you to "just fix it," that is V2 work — write it down and move on.

---

## Phase 1: Foundation

### Task 1: Baseline and report skeleton

**Description:** Prove the starting state and lay out the report so every later task fills a known slot.

**Acceptance criteria:**
- [ ] `npm test -- --run` has been run, and the exact pass/fail count is written at the top of the report
- [ ] `git status --porcelain` is empty at the start, and that is noted
- [ ] `docs/audit/slop-audit.md` exists with these sections: Baseline, Verdict Table, Findings, Risk, Testability Map, Summary
- [ ] The Verdict Table lists all 43 files under `src/` with empty verdict cells
- [ ] File count and line count (43 files, 2,582 lines) match the spec

**Verification:**
- [ ] File count in the table equals `find src -type f | wc -l`
- [ ] `git status --porcelain src/` is empty

**Dependencies:** None
**Files written:** `docs/audit/slop-audit.md`
**Estimated scope:** S

---

### Task 2: Fix the catalog and calibration examples

**Description:** Write the judging rules before judging anything, so verdicts stay consistent across areas.

**Acceptance criteria:**
- [ ] All 8 patterns are written with a one-line definition each
- [ ] The `fine` example (`format-price.ts`) and `slop` example (`filter-products.ts`) are quoted side by side
- [ ] The "formatting alone is never a finding" rule is stated in the report
- [ ] The severity definitions (`blocker` / `should-fix` / `note`) and the testability definitions (`covered` / `partial` / `uncovered`) are written down
- [ ] The safest-fix ladder (delete → inline → move → platform → extract → rewrite) is written down

**Verification:**
- [ ] All five items above exist as headings in the report, not just in the spec

**Dependencies:** Task 1
**Files written:** `docs/audit/slop-audit.md`
**Estimated scope:** S

---

## Checkpoint: Foundation

- [ ] Baseline test count recorded
- [ ] `git status --porcelain` empty
- [ ] All 43 files present in the table, none judged
- [ ] Catalog, severity, testability, and fix ladder all written
- [ ] Stop and review before judging any file

---

## Phase 2: Judgment passes

### Task 3: Demand — logic and input

**Description:** Judge the demand schema, size list, server action, phone input, and type files.

**Acceptance criteria:**
- [ ] Verdict for each of: `demand-schema.ts`, `demand-sizes.ts`, `submit-demand.ts`, `phone-input.tsx`, `demand-form.types.ts`, `demand-action.types.ts`
- [ ] The phone-digit rule (stripped in both `phone-input.tsx` and `demand-schema.ts`) is recorded as a duplicated-rule finding
- [ ] Any slop finding carries: pattern, `file:line`, why it matters, cost of leaving it, severity, testability, safest fix, test-first, blast radius
- [ ] Behavior risk goes in the Risk section, not the slop list

**Verification:**
- [ ] Row count for this task's files equals 6
- [ ] Every row has a verdict and a one-line reason
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/features/demand/lib/demand-schema.ts`
- `src/features/demand/lib/demand-sizes.ts`
- `src/features/demand/actions/submit-demand.ts`
- `src/features/demand/ui/phone-input.tsx`
- `src/features/demand/demand-form.types.ts`
- `src/features/demand/demand-action.types.ts`

**Estimated scope:** S

---

### Task 4: Demand — the form

**Description:** Judge `demand-form.tsx` (273 lines): hand-built modal, focus trap, scroll lock, error focus management — and the button it owns.

**Acceptance criteria:**
- [ ] `demand-form.tsx` has a verdict
- [ ] `submit-demand-button.tsx` has a verdict, judged as a single-use wrapper (it is used only by the form)
- [ ] The hand-rolled modal/focus-trap is named as a catalog pattern with line ranges
- [ ] The file's zero-test status is stated, and its testability answer is `uncovered`
- [ ] The safest fix is the smallest option that preserves behavior, and `test first` is `yes`
- [ ] Any behavior risk (e.g. focus restoration, Escape handling, scroll restore) is in the Risk section

**Verification:**
- [ ] All four sub-behaviors above are addressed or explicitly cleared
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 3
**Files judged:**
- `src/features/demand/ui/demand-form.tsx`
- `src/features/demand/ui/submit-demand-button.tsx`

**Estimated scope:** S

---

### Task 5: Admin — navigation and shell

**Description:** Judge the admin navigation data, nav component, sidebar provider, and both sidebars.

**Acceptance criteria:**
- [ ] Verdict for each of: `admin-navigation.ts`, `admin-navigation.tsx`, `admin-sidebar-provider.tsx`, `desktop-admin-sidebar.tsx`, `mobile-admin-sidebar.tsx`
- [ ] `handleDrawerKeyDown` is judged on its own merits (exported pure helper vs. test-only export)
- [ ] The duplicated focus-trap/scroll-lock against `demand-form.tsx` is recorded once, with a cross-reference
- [ ] Risk items go to the Risk section

**Verification:**
- [ ] Row count for this task's files equals 5
- [ ] Every row has a verdict and a one-line reason
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/features/admin/admin-navigation.ts`
- `src/features/admin/ui/admin-navigation.tsx`
- `src/features/admin/ui/admin-sidebar-provider.tsx`
- `src/features/admin/ui/desktop-admin-sidebar.tsx`
- `src/features/admin/ui/mobile-admin-sidebar.tsx`

**Estimated scope:** S

---

### Task 6: Admin — display components

**Description:** Judge the icon set, page header, product detail, product list, and price formatter.

**Acceptance criteria:**
- [ ] Verdict for each of: `admin-icons.tsx`, `admin-page-header.tsx`, `admin-product-detail.tsx`, `admin-products-list.tsx`, `format-price.ts`
- [ ] `isAdminProductsListEmpty` is judged as a test-only export (confirmed by its test)
- [ ] `format-price.ts` is recorded as a `fine` example (it is the calibration pole)
- [ ] Single-use wrapper findings are named only when they add a hop without meaning

**Verification:**
- [ ] Row count for this task's files equals 5
- [ ] At least one `fine` verdict exists by the end of this task
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/features/admin/ui/admin-icons.tsx`
- `src/features/admin/ui/admin-page-header.tsx`
- `src/features/admin/ui/admin-product-detail.tsx`
- `src/features/admin/ui/admin-products-list.tsx`
- `src/features/admin/lib/format-price.ts`

**Estimated scope:** S

---

## Checkpoint: Demand + Admin

- [ ] Tasks 3–6 complete, 18 files judged
- [ ] No formatting-only findings
- [ ] Risk section started and kept separate from slop
- [ ] Pattern names are consistent with the catalog
- [ ] Stop and review before starting Products

---

### Task 7: Products — logic

**Description:** Judge the filtering, pagination, lookup, and href-building helpers.

**Acceptance criteria:**
- [ ] Verdict for each of: `filter-products.ts`, `paginate-products.ts`, `find-product.ts`, `build-products-href.ts`, `product.types.ts`
- [ ] `filter-products.ts` and `paginate-products.ts` are judged as one-expression files where applicable
- [ ] The double `paginateProducts` call in `app/products/page.tsx` is recorded as a redundant-computation finding (cross-referenced here or in Task 9)
- [ ] `find-product.ts` is compared against `format-price.ts` — small is not automatically slop

**Verification:**
- [ ] Row count for this task's files equals 5
- [ ] Findings cite `file:line`
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/features/products/lib/filter-products.ts`
- `src/features/products/lib/paginate-products.ts`
- `src/features/products/lib/find-product.ts`
- `src/features/products/lib/build-products-href.ts`
- `src/features/products/product.types.ts`

**Estimated scope:** S

---

### Task 8: Products — data and search

**Description:** Judge the mock data placement and the search form.

**Acceptance criteria:**
- [ ] `mock-products.ts` is treated as data: no length-based verdict, only a `note` that product data lives inside a feature folder
- [ ] `search-form.tsx` has a verdict
- [ ] `search-form.tsx`'s hidden `page=1` reset is checked against the pagination behavior in Task 9 and noted if it conflicts
- [ ] The mock-data verdict is not `slop`

**Verification:**
- [ ] Mock data finding severity is `note`, not `should-fix` or `blocker`
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 7
**Files judged:**
- `src/features/products/mock-products.ts`
- `src/features/products/ui/search-form.tsx`

**Estimated scope:** XS

---

### Task 9: Storefront routes and app shell

**Description:** Judge the home redirect, root layout, global stylesheet, product list page, and product detail page.

**Acceptance criteria:**
- [ ] Verdict for each of: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/products/page.tsx`, `app/products/[id]/page.tsx`
- [ ] `app/products/page.tsx` is judged for mixed responsibilities (param coercion + filtering + pagination + layout)
- [ ] The double `paginateProducts` call is scored once, not twice across tasks
- [ ] `app/page.tsx`'s 5-line redirect is judged on purpose, not on length
- [ ] `globals.css` is judged as a stylesheet (duplicated or unused tokens), not as code

**Verification:**
- [ ] Row count for this task's files equals 5
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 7
**Files judged:**
- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/app/products/page.tsx`
- `src/app/products/[id]/page.tsx`

**Estimated scope:** S

---

### Task 10: Admin routes

**Description:** Judge the admin layout, admin pages, and not-found page.

**Acceptance criteria:**
- [ ] Verdict for each of: `app/admin/page.tsx`, `app/admin/layout.tsx`, `app/admin/products/page.tsx`, `app/admin/products/[id]/page.tsx`, `app/admin/products/[id]/not-found.tsx`
- [ ] `app/admin/page.tsx` (5 lines wrapping a header) is judged as a single-use wrapper only if it truly adds no meaning
- [ ] Route files are judged for missing loading/error boundaries only if that is a behavior risk, not a style note

**Verification:**
- [ ] Row count for this task's files equals 5
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/app/admin/page.tsx`
- `src/app/admin/layout.tsx`
- `src/app/admin/products/page.tsx`
- `src/app/admin/products/[id]/page.tsx`
- `src/app/admin/products/[id]/not-found.tsx`

**Estimated scope:** S

---

### Task 11: Tests — admin

**Description:** Judge the admin test files as code, not as proof.

**Acceptance criteria:**
- [ ] Verdict for each of: `admin-navigation.test.ts`, `admin-products-list.test.ts`, `admin-sidebar.test.ts`, `format-price.test.ts`
- [ ] `admin-sidebar.test.ts` (291 lines) is checked for over-testing and implementation-detail coupling
- [ ] Any test that exists only to justify a production export is cross-referenced to that export
- [ ] Tests are never marked for deletion — verdicts are structural only

**Verification:**
- [ ] Row count for this task's files equals 4
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/features/admin/tests/admin-navigation.test.ts`
- `src/features/admin/tests/admin-products-list.test.ts`
- `src/features/admin/tests/admin-sidebar.test.ts`
- `src/features/admin/tests/format-price.test.ts`

**Estimated scope:** S

---

### Task 12: Tests — products

**Description:** Judge the products test files, including the misplaced one.

**Acceptance criteria:**
- [ ] Verdict for each of: `find-product.test.ts`, `build-products-href.test.ts`, `filter-products.test.ts`, `paginate-products.test.ts`
- [ ] The placement inconsistency (`lib/find-product.test.ts` vs. `tests/`) is recorded as a `note`
- [ ] Coverage claims are derived by reading the tests, and the report says coverage is not instrumented

**Verification:**
- [ ] Row count for this task's files equals 4
- [ ] "Not instrumented" statement appears in the report
- [ ] `git status --porcelain src/` is empty

**Dependencies:** Task 2
**Files judged:**
- `src/features/products/lib/find-product.test.ts`
- `src/features/products/tests/build-products-href.test.ts`
- `src/features/products/tests/filter-products.test.ts`
- `src/features/products/tests/paginate-products.test.ts`

**Estimated scope:** S

---

## Checkpoint: Judgment Complete

- [ ] All 43 files across Tasks 3–12 have verdict rows
- [ ] Every slop finding has pattern, line, cost, severity, testability, safest fix, test-first, blast radius
- [ ] Risk section complete and separate
- [ ] At least one earned `fine` verdict
- [ ] No file under `src/` modified
- [ ] Stop and review before consolidation

---

## Phase 3: Consolidation

### Task 13: Rank, separate, and map

**Description:** Turn the per-area judgments into one coherent report: ranked findings, a risk section, and a testability map.

**Acceptance criteria:**
- [ ] Every finding appears exactly once, sorted `blocker` → `should-fix` → `note`
- [ ] `blocker` findings are only ones you would refuse to build on
- [ ] Risk section lists each hidden behavior risk and the path by which it surfaces
- [ ] Testability map covers all slop findings as `covered` / `partial` / `uncovered`
- [ ] Summary states how many files are `fine`, `borderline`, `slop`, and whether the distrust was justified
- [ ] No duplicates from cross-referenced tasks (focus trap, double paginate)

**Verification:**
- [ ] Count of findings in the Findings section equals the sum of per-area findings
- [ ] No finding lacks a severity or a testability answer

**Dependencies:** Tasks 3–12
**Files written:** `docs/audit/slop-audit.md`
**Estimated scope:** M

---

### Task 14: Self-check and handoff

**Description:** Verify the report against the spec and confirm the codebase is untouched.

**Acceptance criteria:**
- [ ] All 11 success criteria from the spec are checked off in the report or in this task
- [ ] Baseline test count re-run and unchanged
- [ ] `git status --porcelain src/` is empty
- [ ] The report reads correctly when opened cold — no "see Task 7" references left inside it
- [ ] Report path is `docs/audit/slop-audit.md`

**Verification:**
- [ ] `npm test -- --run` pass count equals the Task 1 baseline
- [ ] `git status --porcelain` shows only `spec/`, `tasks/`, and `docs/audit/slop-audit.md`
- [ ] Every success criterion has an explicit yes/no

**Dependencies:** Task 13
**Files written:** `docs/audit/slop-audit.md`
**Estimated scope:** S

---

## Checkpoint: Complete

- [ ] All 14 tasks checked
- [ ] All 11 success criteria pass
- [ ] Baseline unchanged, `src/` untouched
- [ ] Report is copy-ready
- [ ] Review with the owner before any V2 work

---

## Deliberately not in this list

- Fixing anything
- Writing `SLOP.md`
- Adding lint rules or coverage tooling
- Performance, security, or accessibility review
- Reformatting
