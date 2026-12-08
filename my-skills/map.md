# Project Map

**Scan date:** 2026-12-08  
**Skipped:** `.gitignore` entries (including `node_modules/`, `.next/`, `out/`, `dist/`, `coverage/`, `*.tsbuildinfo`, logs, and env files), `.git/`, lockfiles (`package-lock.json`), Next.js generated types (`next-env.d.ts`), and `my-skills/_backup/` historical skill archives.

## Overview

**couture** is a Next.js 16 (App Router) e-commerce storefront and admin prototype built with React 19, TypeScript, Tailwind CSS v4, Zod validation, and Vitest for testing. It currently uses in-memory mock product data rather than a database or authentication backend.

## Structure

### Root Configuration
- `package.json` — Project metadata, dependencies, and npm scripts (`dev`, `build`, `start`, `lint`, `format`, `format:check`, `test`).
- `next.config.ts` — Next.js framework configuration.
- `tsconfig.json` — Strict TypeScript configuration with the `@/*` path alias mapped to `./src/*`.
- `vitest.config.ts` — Vitest test runner configuration with the `@` alias mapped to `./src`.
- `eslint.config.mjs` — ESLint v9 flat configuration for Next.js and Prettier compatibility.
- `.prettierrc` / `.prettierignore` — Prettier formatting rules and exclusions.
- `.editorconfig` / `.gitattributes` / `.gitignore` — Editor, Git line-ending, and ignore settings.

### Application Source (`src/`)
- `src/app/` — Next.js App Router pages, layouts, not-found handlers, and global Tailwind styles (`globals.css`).
- `src/app/admin/` — Admin dashboard and product management routes.
- `src/app/products/` — Public product catalog and product detail routes.
- `src/features/admin/` — Admin feature: navigation definitions, icons, sidebar providers (desktop and mobile), page header, product list/detail views, and unit tests.
- `src/features/demand/` — Customer demand/order request feature: server action (`submit-demand.ts`), Zod schema, form/action types, value extraction, phone/field/submit UI components, and unit tests.
- `src/features/products/` — Products feature: mock product catalog (`mock-products.ts`), product types, filtering/pagination/lookup/href utilities, search form UI, and unit tests.
- `src/shared/` — Cross-feature utilities (`format-price.ts` for DZD formatting, `log-client-error.ts`) and shared tests.

### Specs, Skills, and Tooling
- `spec/SPEC-front-end-scaffold.md` — Proposed specification for an additive static HTML/CSS/JS prototype under `front-end/` (not yet implemented).
- `.agents/skills/` — Active agent skill definitions (`my-map`, `my-plan`, `my-split`, `my-build`, `my-test`, `my-review`) and their reference pattern docs.
- `.opencode/commands/` — Slash command definitions (`my-build.md`, `my-map.md`, `my-plan.md`, `my-review.md`, `my-split.md`, `my-test.md`).
- `my-skills/` — Packaged `.skill` archives and `to-implement/` workspace files (`plan.md`, `steps.md`, `review.md`).
- `.freebuff/` — `unclear` (contains `project-id` and `.gitignore`, likely local tooling metadata).

## Entry Points

- **App root:** `src/app/layout.tsx` (root HTML/font layout) and `src/app/page.tsx` (redirects immediately to `/products`).
- **Main routes:**
  - `/products` (`src/app/products/page.tsx`) — Public product listing and search.
  - `/products/[id]` (`src/app/products/[id]/page.tsx`) — Product detail and demand submission.
  - `/admin` (`src/app/admin/page.tsx`, wrapped by `src/app/admin/layout.tsx`) — Admin landing view.
  - `/admin/products` (`src/app/admin/products/page.tsx`) — Admin product list.
  - `/admin/products/[id]` (`src/app/admin/products/[id]/page.tsx` and `not-found.tsx`) — Admin product detail.
- **Main commands:** `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run format`, `npm run format:check`, `npm test`.

## Where Things Live

- **Data & Mock Storage:** `src/features/products/mock-products.ts` (no database layer is present).
- **Authentication:** Not present in the repository.
- **Validation & Server Actions:** `src/features/demand/lib/demand-schema.ts` and `src/features/demand/actions/submit-demand.ts`.
- **Shared Formatting & Logging:** `src/shared/lib/format-price.ts` and `src/shared/lib/log-client-error.ts`.
- **Styling:** `src/app/globals.css` (Tailwind CSS v4).
- **Config:** Root configuration files (`next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `eslint.config.mjs`, `.prettierrc`).

## Conventions Found

- **Feature-driven structure:** Code under `src/features/` is organized by domain (`admin`, `demand`, `products`), each containing its own `ui/`, `lib/`, `tests/`, and type files; cross-cutting helpers live in `src/shared/`.
- **Naming:** Kebab-case filenames across features, components, utilities, and routes (e.g., `admin-products-list.tsx`, `filter-products.ts`, `submit-demand.test.ts`).
- **Path aliases:** `@/*` resolves to `src/*` in both TypeScript and Vitest.
- **Testing:** Vitest (`*.test.ts`), primarily located in `tests/` subfolders inside each feature and `src/shared/tests/` (with one co-located test at `src/features/products/lib/find-product.test.ts`).
