import { relations, sql } from "drizzle-orm";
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

export const demands = pgTable(
  "demands",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    productName: text("product_name").notNull(),
    customerName: text("customer_name").notNull(),
    phone: text("phone").notNull(),
    size: demandSizeEnum("size").notNull(),
    measurements: text("measurements"),
    notes: text("notes"),
    status: demandStatusEnum("status").default("pending").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("demands_status_idx").on(table.status),
    index("demands_created_at_idx").on(table.createdAt),
    index("demands_product_id_idx").on(table.productId),
  ],
);

export const productsRelations = relations(products, ({ many }) => ({
  demands: many(demands),
}));

export const demandsRelations = relations(demands, ({ one }) => ({
  product: one(products, {
    fields: [demands.productId],
    references: [products.id],
  }),
}));
