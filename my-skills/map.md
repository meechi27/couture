# Project Map

**Scanned:** 2026-12-11
**Skipped:** `.gitignore` entries, `.git`, `node_modules`, `.next`, `dist`, `build`, `coverage`, `.turbo`, `package-lock.json`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, and binary/archive files (`.skill`).

## Overview

`couture` is a Next.js App Router web application built with React 19, TypeScript, and Tailwind CSS v4. It uses Zod for schema validation and Vitest for unit/render testing, with ESLint and Prettier for linting and formatting.

## Structure

- `.agents/skills/` — Local agent skill definitions (`my-build`, `my-map`, `my-plan`, `my-review`, `my-split`, `my-test`) and their pattern references.
- `.opencode/commands/` — Command definitions mirroring the local skills.
- `.freebuff/` — Freebuff project metadata (`project-id`, `.gitignore`).
- `my-skills/` — Skill workspace containing `map.md`, `to-implement/` (`plan.md`, `steps.md`, `review.md`), and `_backup/` archives.
- `spec/` — Project specification (`SPEC-front-end-scaffold.md`).
- `src/app/` — Next.js App Router pages, layouts, and global styles.
  - `src/app/admin/` — Admin section layout, dashboard index, `/admin/demands`, and `/admin/products` (including `[id]` detail and not-found).
  - `src/app/products/` — Public products listing and `/products/[id]` detail pages.
- `src/features/admin/` — Admin feature: demand types, navigation config, mock demands, `lib/` (demand filtering, mutations, selection), `ui/` (sidebars, header, products list/detail, demands list/filter/modal/delete-dialog/view, shared dialog focus & dismissal helpers), and `tests/`.
- `src/features/demand/` — Customer demand submission feature: form/action types, server action (`actions/submit-demand.ts`), Zod schema and form helpers (`lib/`), form UI components (`ui/`), and `tests/`.
- `src/features/products/` — Products catalog feature: product types, mock products, filtering/pagination/search helpers (`lib/`), search form (`ui/`), and `tests/`.
- `src/shared/` — Cross-feature utilities (`lib/format-price.ts`, `lib/log-client-error.ts`) and `tests/`.
- Root config files — `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `.editorconfig`, `.gitattributes`, `.gitignore`.

## Entry Points

- **App root:** `src/app/layout.tsx` and `src/app/page.tsx`
- **Main routes:**
  - `/` — Home page (`src/app/page.tsx`)
  - `/products` and `/products/[id]` — Public product catalog and detail (`src/app/products/`)
  - `/admin` — Admin home (`src/app/admin/page.tsx`)
  - `/admin/demands` — Admin demands management (`src/app/admin/demands/page.tsx`)
  - `/admin/products` and `/admin/products/[id]` — Admin products management (`src/app/admin/products/`)
- **Main commands (`package.json`):**
  - `npm run dev` — Start Next.js dev server
  - `npm run build` / `npm run start` — Production build and server
  - `npm run lint` — Run ESLint
  - `npm run format` / `npm run format:check` — Run Prettier
  - `npm run test` — Run Vitest

## Where Things Live

- **Routing & layouts:** `src/app/`
- **Admin UI, mock demands, & client-side demand state:** `src/features/admin/`
- **Demand form, validation schema, & server action:** `src/features/demand/`
- **Product catalog, mock products, & filtering:** `src/features/products/`
- **Shared helpers:** `src/shared/lib/`
- **Specifications & implementation plans:** `spec/` and `my-skills/to-implement/`

## Conventions Found

- **Feature-driven organization:** Code is grouped under `src/features/<feature>/` with `ui/`, `lib/`, `actions/`, and `tests/` subdirectories.
- **File naming:** Kebab-case for files (e.g., `admin-demands-list.tsx`, `demand-schema.ts`).
- **Testing:** Vitest (`*.test.ts`), mostly placed in `src/features/<feature>/tests/` and `src/shared/tests/` (with `find-product.test.ts` co-located in `src/features/products/lib/`).
- **Formatting & linting:** Prettier and ESLint (`eslint-config-next`, `eslint-config-prettier`).
