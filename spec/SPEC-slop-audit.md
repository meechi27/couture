# Spec: Code Slop Audit — V1

> Status: approved by owner on 2026-11-24. Report-only V1.

## Objective

Produce a **read-only audit** of `src/` that answers one question per file: *is this fine, or is it AI slop?*

The audit is a decision aid. It does not clean anything up. It tells the owner which files are fine, which are slop, how bad each one is, and whether the tests would catch a change if they tried to fix it.

- **User:** the repository owner, who does not trust AI-shaped code by default.
- **Why now:** more work is about to be built on top of `src/`; finding bad structure now is cheaper than finding it later.
- **Success:** the owner can point at any file and say "this is fine" or "this is slop, here's why" — with line numbers, a severity, whether tests protect it, and the smallest safe fix if they choose to act.

**V1 changes zero lines of production code.** The report is the only output.

## What "slop" means here

A file is **predictable** if you can tell what it does from its name and contents, without chasing its callers. Slop is code that fails that test *structurally* — not code that is merely unfamiliar, and not code that is merely ugly.

Formatting alone is never a finding. Inconsistent spacing can be mentioned only as supporting evidence for a structural problem.

## Tech Stack

- Next.js 16.4.6 (App Router), React 19.3.0, TypeScript 5
- Tailwind CSS 4, Zod 4.6.7
- Vitest 5, ESLint 9 (`eslint-config-next`)
- Path alias: `@/*` → `src/*`

## Commands

```bash
Build:    npm run build
Test:     npm test -- --run
Lint:     npm run lint
Dev:      npm run dev
Baseline: npm test -- --run        # record the pass count first; it must not change
```

No coverage tool is installed. Coverage is worked out by reading the tests, not measured. The report must say that plainly instead of pretending otherwise.

## Project Structure

```
src/app/                          Routes (server components by default)
src/features/<feature>/lib/       Pure logic and helpers
src/features/<feature>/ui/        React components ("use client" where needed)
src/features/<feature>/actions/   Server actions ("use server")
src/features/<feature>/tests/     Vitest specs
src/features/products/mock-products.ts   Mock product data (604 lines)
spec/                             This spec
docs/audit/                       The finished report
tasks/                            Plan and task list (later phases only)
```

## Code Style

Two examples set the bar. Everything is judged against these, not against a style guide.

**Fine** — `src/features/admin/lib/format-price.ts`:

```ts
const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(price: number): string {
  return usdFormatter.format(price);
}
```

One job, named export, typed, the expensive object created once.

**Slop** — `src/features/products/lib/filter-products.ts`:

```ts
export function filterProducts(mockProducts : Product[],search : string):Product[]{
    return mockProducts.filter((product)=>product.name.toLowerCase().trim().includes(search.toLowerCase().trim()));
}
```

A whole file for one expression, the parameter named after the data it filters, the same `.trim().toLowerCase()` written twice.

### Pattern catalog

Verdicts must name one of these patterns, or explain why the finding is not on the list:

| Pattern | What it looks like |
|---|---|
| Single-use wrapper | A component or file used exactly once that adds a hop without adding meaning |
| One-expression file | A whole module that exists to hold a single line |
| Test-only export | A helper exported only so a test can reach it |
| Hand-rolled platform behavior | Focus traps, scroll locks, and modals rebuilt by hand |
| Duplicated rule | The same rule living in two places, free to drift apart |
| Mixed responsibilities | One file doing parsing, data work, and layout at once |
| Redundant computation | The same work done twice to answer one question |
| Direct DOM mutation in React | Writing to an input's value instead of using state |

## Safest fix (advice only)

Every slop finding ends with one line: **safest fix** — the smallest change that removes the slop without changing behavior. It is advice. V1 never applies it.

"Safest" is decided in this order. Stop at the first option that works:

1. **Delete** — if the code adds nothing, remove it.
2. **Inline** — fold a single-use wrapper or one-expression file back into its one caller.
3. **Move** — put a rule or helper in the one place that already owns it.
4. **Use the platform** — replace hand-rolled behavior with the native equivalent.
5. **Extract** — only when two real callers exist today, not imagined ones.
6. **Rewrite** — last resort, and only after tests cover the current behavior.

Each safest-fix line must also state:

- **Test first?** — yes or no. Yes when no existing test would catch a behavior change.
- **Blast radius** — which other files could be affected.

Hard rules for any recommended fix: no new dependencies, no behavior change, no formatting churn, reversible in one commit.

## Testing Strategy

- **Framework:** Vitest 5, config at `vitest.config.ts`, alias `@` → `src`.
- **Where tests live:** per feature, but inconsistently — mostly `features/<name>/tests/`, with `features/products/lib/find-product.test.ts` sitting beside its source.
- **What is tested today:** pure logic (`format-price`, `find-product`, `filter-products`, `paginate-products`, `build-products-href`, `admin-navigation`, `admin-products-list`, `admin-sidebar`).
- **What is not:** `demand-form.tsx` (273 lines, hand-built modal, focus trap, scroll lock), `phone-input.tsx`, `submit-demand.ts`, and both route-level pages.
- **What the audit must report:** for every slop finding, a testability answer — **covered** (a test would catch a behavior change), **partial**, or **uncovered** (no safety net). Test files are judged as code too.

## Boundaries

**Always**
- Read-only on `src/`. No edits, renames, moves, or deletions.
- Give `file:line` for every finding.
- Run the baseline tests first and report the exact pass count.
- Give every file a verdict: `fine`, `borderline`, or `slop`, with one line of reasoning.
- Include at least one `fine` verdict where it is earned — evidence that not everything is bad.
- Keep the risk section separate from the slop section.

**Ask first**
- Creating any file other than the report.
- Running `npm run build` (it writes `.next/`).
- Installing tools (coverage provider, custom lint rules).

**Never**
- Change anything under `src/`, including "obvious" fixes.
- Apply a fix, even the safest one. Fixes are recommended, never performed.
- Propose a redesign or reformatting.
- Mix performance, security, or accessibility review into this audit.
- Report formatting-only issues.
- Edit or delete tests.

## Success Criteria

1. All 43 files under `src/` (2,582 lines) appear in exactly one verdict row, or are left out with a stated reason.
2. Every verdict is `fine`, `borderline`, or `slop`, with a one-line reason.
3. Every slop finding names a pattern from the catalog, a `file:line`, why it matters, and what it costs if left alone.
4. Every slop finding ends with a **safest fix** line: the smallest change, chosen in the preference order above, plus `test first` (yes/no) and `blast radius`.
5. Findings are ranked `blocker`, `should-fix`, or `note`. `blocker` means: do not build on this until it is fixed.
6. A separate **Risk** section lists each hidden behavior risk and the path by which it would show up.
7. Every slop finding has a testability answer: `covered`, `partial`, or `uncovered`.
8. `git status --porcelain src/` is empty when the audit is done.
9. The report is one self-contained markdown file at `docs/audit/slop-audit.md`, ready to copy into a draft.
10. The report states the baseline test count and confirms it did not change.
11. `mock-products.ts` is treated as data: its length is not judged, only the fact that product data lives inside a feature folder is noted, at `note` level.

## Out of Scope (Deferred)

- **Fixing anything** — V2, after the owner picks what to touch.
- **`SLOP.md` rules file** — V2; the lasting guard against the next agent repeating the patterns.
- **Custom lint rules or a slop score** — V2; only if this report proves useful.
- **Performance, security, accessibility audits** — separate jobs.
- **Formatting and prettier cleanup** — excluded on purpose.
- **Rewrite proposals** — the audit judges; it does not redesign.

## Open Questions

None. The earlier questions are settled:

1. Audit contains verdict + testability + severity.
2. Report lives at `docs/audit/slop-audit.md`.
3. Findings are ranked `blocker` / `should-fix` / `note`.
4. `mock-products.ts` is data, not slop.
5. Every finding gets a safest-fix line, chosen in this order: delete → inline → move → platform → extract → rewrite.
