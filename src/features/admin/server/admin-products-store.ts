import { desc } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import type { Product } from "@/features/products/product.types";

type ProductRow = typeof products.$inferSelect;

function mapProductRowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
  };
}

export async function listAdminProducts(): Promise<Product[]> {
  const rows = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt), desc(products.id));

  return rows.map(mapProductRowToProduct);
}
