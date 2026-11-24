# Implementation Plan: Code Slop Audit — V1

> Status: approved by owner on 2026-11-24. Report-only V1.

Source spec: `spec/SPEC-slop-audit.md`

## Overview

Produce one read-only report at `docs/audit/slop-audit.md` that gives every file under `src/` a verdict (`fine` / `borderline` / `slop`), ranked by severity, with a testability answer and the safest fix for each finding. No file under `src/` is modified.

The work is an **analysis pipeline**, not a build: baseline → catalog → judgment passes by area → consolidation → self-check. Each judgment pass is a session-sized unit, so the audit can be paused and resumed at any boundary.

## Architecture Decisions

1. **Audit by area, not by file size.** Grouping files by feature keeps the judgment context stable — you compare `admin` UI against other `admin` UI, not a 5-line page against a 273-line form. Verdicts stay consistent.
2. **Catalog before verdicts.** The eight patterns are fixed before any file is judged, so each finding names a known pattern instead of inventing a new label mid-audit.
3. **Burden of proof on the accusation.** Each file is defended before it is convicted. A `slop` verdict requires an argument that survives the defense. This is the guard against confirmation bias, since the prior is "AI wrote it, so it's probably bad."
4. **Testability is the bridge between slop and risk.** "Slop, uncovered" is a different and more useful finding than "slop." Test status decides whether a fix is safe now or needs a test first.
5. **One reading pass per area, consolidation at the end.** Re-reading files to reconcile verdicts is wasted work; the consolidation pass only re-checks cross-area consistency, not the code.
6. **One self-contained report file.** The owner copies it into a draft; split sections must not depend on each other.

## Task List

### Phase 1: Foundation

- [ ] **Task 1 — Baseline and report skeleton.** Run `npm test -- --run`, record the exact pass count, confirm `git status --porcelain` is empty, and create `docs/audit/slop-audit.md` with its section structure and a verdict table covering all 43 files.
- [ ] **Task 2 — Fix the catalog and calibration examples.** Write the eight-pattern catalog and the fine/slop calibration pair into the report, so every later verdict references the same definitions.

### Checkpoint: Foundation

- [ ] Baseline test count recorded in the report
- [ ] `git status --porcelain` empty before judgment begins
- [ ] Verdict table lists all 43 files, none judged yet
- [ ] Catalog and calibration examples present

### Phase 2: Judgment passes

Ordered so the riskiest area fails first. Each task produces complete verdict rows and findings for its area.

- [ ] **Task 3 — Demand feature.** `demand-schema.ts`, `demand-sizes.ts`, `submit-demand.ts`, `phone-input.tsx`, `demand-form.tsx`, `demand-form.types.ts`, `demand-action.types.ts`. Highest complexity, zero tests — judged first.
- [ ] **Task 4 — Admin UI.** `admin-navigation.ts`, `admin-icons.tsx`, `admin-navigation.tsx`, `admin-sidebar-provider.tsx`, `desktop-admin-sidebar.tsx`, `mobile-admin-sidebar.tsx`, `admin-page-header.tsx`, `admin-product-detail.tsx`, `admin-products-list.tsx`, `format-price.ts`.
- [ ] **Task 5 — Products logic and data.** `filter-products.ts`, `paginate-products.ts`, `find-product.ts`, `build-products-href.ts`, `product.types.ts`, `search-form.tsx`, `mock-products.ts` (placement note only).
- [ ] **Task 6 — Routes.** `app/page.tsx`, `app/layout.tsx`, `app/products/page.tsx`, `app/products/[id]/page.tsx`, `app/admin/page.tsx`, `app/admin/layout.tsx`, `app/admin/products/page.tsx`, `app/admin/products/[id]/page.tsx`, `app/admin/products/[id]/not-found.tsx`.
- [ ] **Task 7 — Tests as code.** The eight test files, judged for duplicated setup, test-only exports, and over-testing.

### Checkpoint: Judgment

- [ ] Every file has a verdict row with a one-line reason
- [ ] Every slop finding names a catalog pattern and a `file:line`
- [ ] No formatting-only findings
- [ ] Risk items are held separately, not mixed into slop findings
- [ ] At least one earned `fine` verdict exists

### Phase 3: Consolidation

- [ ] **Task 8 — Rank and separate.** Sort all findings into `blocker` / `should-fix` / `note`; write the Risk section and the testability map; write the verdict summary.
- [ ] **Task 9 — Self-check.** Walk the 11 success criteria, re-run the suite to confirm the pass count is unchanged, confirm `git status --porcelain src/` is empty, and read the report end to end as if receiving it cold.

### Checkpoint: Complete

- [ ] All 11 success criteria checked
- [ ] Baseline pass count unchanged
- [ ] No file under `src/` modified
- [ ] Report is copy-ready at `docs/audit/slop-audit.md`

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Confirmation bias manufactures findings | High | Burden-of-proof rule; mandatory earned `fine` verdicts; cite counter-evidence |
| False positive on unfamiliar-but-valid framework API | High | Check against official Next/React docs before calling it slop; if unverifiable, verdict is `borderline`, not `slop` |
| Verdicts drift between areas | Med | One fixed catalog; consolidation pass re-checks consistency only |
| Report grows into an unreadable list | Med | Severity filter; `note` findings capped and grouped |
| Test count changes during a read-only audit | Low | Baseline recorded before and after; any drift is reported, not hidden |
| Mock data judged as code | Low | Spec rule: length is not judged; placement note only |

## Parallelization

- **Must be sequential:** Foundation (Tasks 1–2) first; Consolidation (Tasks 8–9) last.
- **Safe to reorder or split:** Tasks 3–7 are independent once the catalog is fixed. One area per session is a clean stopping point — the user can work through them at their own pace in any order.
- **Needs coordination:** The verdict table is the shared state; each task fills its own rows and must not renumber them.

## Open Questions

None.
