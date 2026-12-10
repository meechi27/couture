# Project Map

**Scan date:** 2026-12-10
**Skipped:** `.gitignore` entries (including `node_modules/`, `.next/`, `out/`, `dist/`, `coverage/`, `*.tsbuildinfo`, logs, and env files), `.git/`, lockfiles (`package-lock.json`), generated `next-env.d.ts`, binary `.skill` archives, and the historical `my-skills/_backup/` archive tree.

## Overview

**couture** is a Next.js 16 (App Router) e-commerce storefront and admin panel prototype built with React 19, TypeScript (strict), Tailwind CSS v4, Zod validation, and Vitest. Data is in-memory mock data: no database, authentication, or authorization layer exists. The public flow lets a visitor browse products, search/paginate the catalog, open a product, and submit a custom demand through a server action. The admin flow lists products and customer demands, with a UI-only demands screen rendered from mock records: visual-only search, status filters that track one active option, a responsive list, and an accessible inline detail modal (focus trap, inert background, Escape/backdrop dismissal). Action buttons stay unwired.

## Structure

### Root Configuration
- `package.json` — Project metadata, dependencies, and npm scripts (`dev`, `build`, `start`, `lint`, `format`, `format:check`, `test`).
- `next.config.ts` — Next.js config enabling cache components, partial prefetching, an experimental agent-upgrade flag, and the Tailwind Turbopack CSS rule.
- `tsconfig.json` — Strict TypeScript config with the `@/*` path alias mapped to `./src/*`.
- `vitest.config.ts` — Vitest config: `@` alias, React dedupe, and a Vite root pinned to the canonical working directory to prevent duplicate React loads on case-insensitive drives.
- `eslint.config.mjs` — ESLint v9 flat config layering Next.js core-web-vitals, Next.js TypeScript, and Prettier compatibility.
- `.prettierrc` / `.prettierignore` — Prettier rules (double quotes, semicolons, 2-space, LF) and exclusions.
- `.editorconfig` / `.gitattributes` / `.gitignore` — Editor, Git line-ending, and ignore settings.

### Specs
- `spec/SPEC-front-end-scaffold.md` — Proposed, unapproved spec for an additive dependency-free static prototype under `front-end/`; nothing from it exists in the repo yet.

### Application Source (`src/`)
- `src/app/` — Next.js App Router pages, layouts, and global Tailwind stylesheet (`globals.css`, which also defines the fade-in animation).
- `src/app/admin/` — Admin shell layout and routes for the overview, product management, and demand management screens.
- `src/app/products/` — Public product catalog listing and product detail routes.
- `src/features/admin/` — Admin feature: navigation definitions, SVG icon set, sidebar shell (desktop, mobile drawer, provider), page header, product list/detail views, the demands contract and mock records, pure selection transitions under `lib/`, shared demand presentation helpers, demands UI (filter bar, list, detail modal, view container), and unit tests.
- `src/features/demand/` — Customer demand feature: Zod schema, size definitions, form value extraction, server action, action/form types, form field/phone/submit UI, and unit tests.
- `src/features/products/` — Products feature: product type, mock catalog, filtering/pagination/lookup/href utilities, search form UI, and unit tests.
- `src/shared/` — Cross-feature helpers (DZD price formatting, client error logging) and their tests.

### Skills and Tooling
- `.agents/skills/` — Active agent skills: `my-map`, `my-plan`, `my-split`, `my-build`, `my-test`, `my-review`; `my-build`, `my-test`, and `my-review` also carry reference pattern docs under `references/`.
- `.opencode/commands/` — Slash-command wrappers for each skill (`my-build`, `my-map`, `my-plan`, `my-review`, `my-split`, `my-test`).
- `my-skills/` — Packaged skill archives, the generated `map.md`, and the `to-implement/` workspace files (`plan.md`, `steps.md`, `review.md`).
- `.freebuff/` — Freebuff Desktop local metadata: a project identifier used to locate chat history; marked internal by its own ignore file.

## Entry Points

- **App root:** `src/app/layout.tsx` (root HTML, fonts, metadata) and `src/app/page.tsx` (redirects to `/products`).
- **Public routes:**
  - `/products` (`src/app/products/page.tsx`) — Searchable, paginated product listing.
  - `/products/[id]` (`src/app/products/[id]/page.tsx`) — Product detail with the demand submission form and static params per mock product.
- **Admin routes:**
  - `/admin` (`src/app/admin/page.tsx`, with shell in `src/app/admin/layout.tsx`) — Admin landing view.
  - `/admin/products` (`src/app/admin/products/page.tsx`) — Admin product list.
  - `/admin/products/[id]` (`src/app/admin/products/[id]/page.tsx` plus `not-found.tsx`) — Admin product detail.
  - `/admin/demands` (`src/app/admin/demands/page.tsx`) — Admin demands screen fed by mock demands.
- **Main commands:** `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run format`, `npm run format:check`, `npm test`.

## Where Things Live

- **Mock data:** `src/features/products/mock-products.ts` (shared product catalog) and `src/features/admin/mock-demands.ts` (admin demand records).
- **Validation and server actions:** `src/features/demand/lib/demand-schema.ts` and `src/features/demand/actions/submit-demand.ts`.
- **Domain definitions:** demand sizes and size type in `src/features/demand/lib/demand-sizes.ts`; admin demand statuses and record contract in `src/features/admin/admin-demand.types.ts`.
- **Navigation and icons:** `src/features/admin/admin-navigation.ts` and the icon set in `src/features/admin/ui/admin-icons.tsx`.
- **Demand presentation:** shared labels, badge, action button, timestamp and optional-value formatting in `src/features/admin/ui/admin-demand-ui.tsx`; selection open/close transitions in `src/features/admin/lib/admin-demand-selection.ts`; dialog dismissal handler and focus/inert logic in `src/features/admin/ui/admin-demand-detail-modal.tsx`.
- **Formatting and logging:** `src/shared/lib/format-price.ts` and `src/shared/lib/log-client-error.ts`.
- **Styling:** `src/app/globals.css` (Tailwind v4 theme and tokens); component styling is inline Tailwind utility classes.
- **Database / persistence:** none; all data is static mock data at module scope.
- **Authentication / authorization:** none.
- **Configuration:** root `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `eslint.config.mjs`, `.prettierrc`.
- **Skill workspace:** planning and review artifacts live in `my-skills/to-implement/`; the project map lives at `my-skills/map.md`.

## Conventions Found

- **Feature-driven structure:** code under `src/features/` is grouped by domain (`admin`, `demand`, `products`), each with its own `ui/`, `lib/`, optional `actions/`, type files, and `tests/`; cross-cutting code lives in `src/shared/`.
- **Naming:** kebab-case filenames everywhere (components, utilities, routes); components are PascalCase exports; functions and variables camelCase; module constants are SCREAMING_SNAKE_CASE; types/interfaces PascalCase.
- **Path aliases:** `@/*` resolves to `src/*` in both TypeScript and Vitest.
- **Server/client boundary:** route pages and most components are Server Components; `"use client"` appears only where state, effects, or event handlers are required.
- **Testing:** Vitest (`*.test.ts`), mostly in per-feature `tests/` folders, with one co-located test beside its module in the products lib; the environment is Node with static rendering through `react-dom/server` (no DOM environment or testing library installed). Behavior-heavy logic (drawer keys, dialog dismissal, selection transitions) is extracted into plain handlers/helpers for direct testing. `vitest.config.ts` pins the canonical project root to avoid duplicate React instances on case-insensitive drives.
- **Styling:** Tailwind utility classes inline; the admin uses a neutral gray palette with white cards and rounded borders; public pages use similar but independently written utility styles.
- **Locale conventions:** UI copy is English; prices format as Algerian Dinar via `fr-DZ`; the demand form validates Algerian phone formats.
