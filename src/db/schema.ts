import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { ADMIN_DEMAND_STATUSES } from "@/features/admin/admin-demand.types";
import { DEMAND_SIZES } from "@/features/demand/lib/demand-sizes";

export const demandStatusEnum = pgEnum("demand_status", ADMIN_DEMAND_STATUSES);

export const demandSizeEnum = pgEnum("demand_size", DEMAND_SIZES);

export const products = pgTable(
  "products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    category: text("category").notNull(),
    price: integer("price").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    check("products_price_non_negative", sql`${table.price} >= 0`),
    index("products_category_idx").on(table.category),
  ],
);
