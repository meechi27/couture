# Technical Plan: PostgreSQL & Drizzle Database Schema (`products` & `demands`)

## Overview
Introduce PostgreSQL persistence with Drizzle ORM for the `couture` application. Define the relational schema for `products` and `demands`, configure Drizzle migrations and environment-based database connectivity, seed initial catalog and demand data, and replace the in-memory admin demands store with Drizzle-backed database queries.

## Goals and Non-Goals

### Goals
- Add Drizzle ORM, Drizzle Kit, and a PostgreSQL driver configured via `DATABASE_URL` environment variable.
- Define PostgreSQL `pgEnum` types for `demand_status` (`pending`, `approved`, `rejected`, `completed`) and `demand_size` (aligned with `DEMAND_SIZES`).
- Define the `products` table (`uuid` primary key, `name`, `category`, integer `price` with non-negative check, `created_at`, `updated_at`) and index on `category`.
- Define the `demands` table (`uuid` primary key, nullable `product_id` foreign key referencing `products.id` with `onDelete: "set null"`, non-null `product_name` snapshot, `customer_name`, `phone`, `size`, optional `measurements` and `notes`, `status` defaulting to `"pending"`, `created_at`, `updated_at`) with indexes on `status`, `created_at`, and `product_id`.
- Configure Drizzle Kit migrations and an idempotent seed script populating `products` and `demands` from the existing mock data.
- Replace the `globalThis` in-memory implementation in `src/features/admin/server/admin-demands-store.ts` with async Drizzle queries against PostgreSQL, updating `src/app/admin/demands/page.tsx` and `src/features/admin/actions/manage-demands.ts` accordingly.

### Non-Goals
- No authentication, authorization, or user/admin accounts table in this phase.
- No soft-delete (`deleted_at`) columns on `products` or `demands`.
- No migration of public `/products` or `submitDemand` to PostgreSQL in this phase (though the `products` and `demands` tables are ready for them).

## Constraints and Assumptions
- PostgreSQL instance is available locally or hosted and reachable via `DATABASE_URL` in `.env` (never committed to git).
- Adding `drizzle-orm`, `drizzle-kit`, and a PostgreSQL driver (`pg` or `postgres`) requires explicit user approval before installation during implementation.
- `AdminDemand` and `Product` domain contracts remain the canonical TypeScript interfaces; database rows map cleanly to them (with `productId` nullable on `AdminDemand` when a referenced product has been deleted, or handled via fallback).
- Existing Zod validation schemas (`deleteDemandSchema`, `updateDemandStatusSchema`) should validate UUID format for `demandId` once IDs are UUIDs.

## Architecture

### Schema & Database Layer (`src/db/`)
- **Database Client (`src/db/index.ts`)**: Creates and exports the singleton Drizzle client (`globalThis`-cached in development to avoid exhausting connection pools across Next.js HMR reloads) using `DATABASE_URL`.
- **Schema Definitions (`src/db/schema.ts`)**: Defines `demandStatusEnum`, `demandSizeEnum`, `products`, `demands`, and Drizzle `relations` between `products` and `demands`.
- **Migrations & Config (`drizzle.config.ts`, `drizzle/`)**: Configures Drizzle Kit to read `src/db/schema.ts` and output SQL migration files into `drizzle/`.
- **Seed Script (`src/db/seed.ts`)**: Idempotent script that inserts initial products and demands with deterministic or generated UUIDs so local and staging environments start with realistic data.

### Feature Integration
- **Admin Demands Store (`src/features/admin/server/admin-demands-store.ts`)**: Exposes async functions (`listAdminDemands`, `updateAdminDemandStatus`, `deleteAdminDemand`) backed by Drizzle queries (`select`, `update ... returning`, `delete ... returning`) instead of `globalThis` arrays.
- **Server Actions & Page (`manage-demands.ts`, `src/app/admin/demands/page.tsx`)**: Await the async store functions and return the same `AdminDemandActionResult` contract to `AdminDemandsView`.

### Data Flow
On `/admin/demands` request, the Server Component awaits `listAdminDemands()`, which queries `demands` ordered by `created_at` descending and maps rows to `AdminDemand`. When an admin approves, rejects, completes, or deletes a demand, the Server Action validates the UUID payload with Zod, executes the corresponding Drizzle `update` or `delete` with `.returning()`, revalidates `/admin/demands`, and returns the typed result to `AdminDemandsView`.

## Technology Choices
- **PostgreSQL + Drizzle ORM**: Provides type-safe SQL queries, native `pgEnum` enforcement, and lightweight serverless-friendly execution without heavy runtime overhead.
- **`uuid` Primary Keys (`defaultRandom()`)**: Prevents exposing sequential record counts in URLs and supports distributed ID generation.
- **`onDelete: "set null"` with `product_name` Snapshot**: Allows hard-deleting products without breaking historical demand records or losing what the customer requested.
- **Integer `price`**: Stores prices as whole integers (matching existing `mockProducts`) with a non-negative `CHECK` constraint, avoiding floating-point precision issues.

## Risks and Open Unknowns
- **Connection pool exhaustion in dev/serverless**: Mitigated by caching the `pg` Pool / `postgres` client on `globalThis` in development; serverless production deployments should use a pooled connection string.
- **Nullable `productId` in UI**: Since `demands.product_id` becomes `NULL` when a product is deleted, `AdminDemand` and `AdminDemandDetailModal` must gracefully handle a missing `productId` while still displaying the snapshotted `productName`.

## Research List
- **Drizzle ORM `pgTable`, `pgEnum`, and `drizzle-kit` migrations**: Matters for defining PostgreSQL constraints, foreign keys, and generating/applying SQL migrations.
- **PostgreSQL connection pooling with `globalThis` in Next.js**: Matters for preventing "too many clients" errors during Next.js dev hot reloads.
- **Referential integrity (`onDelete: "set null"`) and historical snapshots**: Matters for keeping demand records intact when catalog products change or are deleted.

## Definition of Done
- Drizzle config, `src/db/index.ts`, and `src/db/schema.ts` define `products`, `demands`, `demand_status`, `demand_size`, and indexes.
- Initial migration generates and applies cleanly against PostgreSQL, and the seed script populates `products` and `demands` idempotently.
- `/admin/demands` reads, updates, and deletes demands from PostgreSQL via Drizzle, surviving server restarts.
- Unit tests, ESLint, TypeScript typecheck, and `npm run build` pass.
