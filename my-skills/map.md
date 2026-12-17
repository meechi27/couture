# Project Map

## Header

- Scanned: 2026-12-17
- Skipped: `.gitignore` entries (including `.env`), `.git`, `node_modules`, `.next`, `dist`, `build`, `coverage`, `.turbo`, `package-lock.json`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, `.skill` archives

## Overview

- Project type: Couture web application with public catalog, demand form, and admin panel
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL, Zod, Vitest, ESLint, Prettier

## Where things live

| To work on | Go to |
| --- | --- |
| App root layout and global styles | `src/app/layout.tsx` and `src/app/globals.css` |
| Database client and connection pool | `src/db/index.ts` |
| Database tables, enums, and relations | `src/db/schema.ts` |
| Database seed script | `src/db/seed.ts` |
| Drizzle Kit config and SQL migrations | `drizzle.config.ts` and `drizzle/` |
| Environment variable template | `.env.example` |
| Admin layout, sidebar, and navigation | `src/app/admin/layout.tsx` and `src/features/admin/admin-navigation.ts` |
| Admin demand types and action contracts | `src/features/admin/admin-demand.types.ts` and `src/features/admin/admin-demand-action.types.ts` |
| Admin demand PostgreSQL store | `src/features/admin/server/admin-demands-store.ts` |
| Admin demand Server Actions | `src/features/admin/actions/manage-demands.ts` |
| Admin demand filtering, mutations, and schemas | `src/features/admin/lib/` |
| Admin demand UI, filter bar, list, view, and delete dialog | `src/features/admin/ui/admin-demands-view.tsx`, `src/features/admin/ui/admin-demands-list.tsx`, `src/features/admin/ui/admin-demands-filter-bar.tsx`, and `src/features/admin/ui/admin-demand-delete-dialog.tsx` |
| Shared admin detail modal, dialog shell, focus, and dismissal helpers | `src/features/admin/ui/admin-detail-modal.tsx`, `src/features/admin/ui/admin-dialog-shell.tsx`, `src/features/admin/ui/use-admin-dialog-focus.ts`, and `src/features/admin/ui/admin-dialog-dismissal.ts` |
| Admin products list, view, and detail page UI | `src/features/admin/ui/admin-products-list.tsx`, `src/features/admin/ui/admin-products-view.tsx`, and `src/features/admin/ui/admin-product-detail.tsx` |
| Customer demand form and validation | `src/features/demand/ui/` and `src/features/demand/lib/demand-schema.ts` |
| Customer demand submission Server Action | `src/features/demand/actions/submit-demand.ts` |
| Product catalog data, filtering, and pagination | `src/features/products/mock-products.ts` and `src/features/products/lib/` |
| Shared formatting and client error logging | `src/shared/lib/` |
| Project specification | `spec/SPEC-front-end-scaffold.md` |
| Implementation plan, steps, and review files | `my-skills/to-implement/` |

## Entry points

- Route `/` -> `src/app/page.tsx`
- Route `/products` -> `src/app/products/page.tsx`
- Route `/products/[id]` -> `src/app/products/[id]/page.tsx`
- Route `/admin` -> `src/app/admin/page.tsx`
- Route `/admin/demands` -> `src/app/admin/demands/page.tsx`
- Route `/admin/products` -> `src/app/admin/products/page.tsx`
- Route `/admin/products/[id]` -> `src/app/admin/products/[id]/page.tsx`
- Command `npm run dev` -> Next.js development server
- Command `npm run build` -> Next.js production build
- Command `npm run start` -> Next.js production server
- Command `npm run lint` -> ESLint check
- Command `npm run format` -> Prettier write
- Command `npm run format:check` -> Prettier check
- Command `npm run test` -> Vitest runner
- Command `npm run db:generate` -> Drizzle SQL migration generator
- Command `npm run db:migrate` -> Apply Drizzle migrations to PostgreSQL
- Command `npm run db:seed` -> Idempotent database seed script

## Conventions found

- Feature-driven modules under `src/features/` with `ui/`, `lib/`, `actions/`, `server/`, `tests/`
- Kebab-case file names across source and test files
- Vitest tests (`*.test.ts` / `*.test.tsx`) live in feature `tests/` folders
- Exception: `src/features/products/lib/find-product.test.ts` is co-located beside its module
- Node-only Vitest environment using `renderToStaticMarkup` for component render tests
- Validation enforced with Zod schemas at Server Action boundaries
- Next.js `cacheComponents: true` uses `connection()` and `instant = false` for dynamic routes

## Structure

- `.agents/skills/` — Local agent skill definitions and pattern references
- `.opencode/commands/` — Command wrappers mirroring local agent skills
- `.freebuff/` — Freebuff project identifier and ignore rules
- `drizzle/` — Generated PostgreSQL migration files and metadata
- `my-skills/` — Skill workspace, project map, and `_backup/` archives
- `spec/` — Front-end scaffold specification document
- `src/app/` — Next.js App Router layouts and route segments
- `src/db/` — PostgreSQL connection, Drizzle schema, and seed
- `src/features/admin/` — Admin panel domain, store, actions, UI, tests
- `src/features/demand/` — Customer demand submission form, schema, action, tests
- `src/features/products/` — Product catalog types, mock data, helpers, tests
- `src/shared/` — Cross-feature helper utilities and unit tests
