import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { products } from "@/db/schema";
import type { Product } from "@/features/products/product.types";

type ProductRow = typeof products.$inferSelect;

const productIdSchema = z.uuid();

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

export async function findAdminProductById(
  id: string,
): Promise<Product | null> {
  const parsedId = productIdSchema.safeParse(id);

  if (!parsedId.success) {
    return null;
  }

  const [row] = await db
    .select()
    .from(products)
    .where(eq(products.id, parsedId.data));

  return row ? mapProductRowToProduct(row) : null;
}
