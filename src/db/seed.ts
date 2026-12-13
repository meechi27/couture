import { createHash } from "node:crypto";
import { count } from "drizzle-orm";
import { db, pool } from "@/db";
import { demands, products } from "@/db/schema";
import { mockDemands } from "@/features/admin/mock-demands";
import { mockProducts } from "@/features/products/mock-products";

function toDeterministicUuid(namespace: string, key: string): string {
  const bytes = createHash("sha256")
    .update(`${namespace}:${key}`)
    .digest()
    .subarray(0, 16);

  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = bytes.toString("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

async function seedDatabase(): Promise<void> {
  const productRows = mockProducts.map((product) => ({
    id: toDeterministicUuid("product", product.id),
    name: product.name,
    category: product.category,
    price: product.price,
  }));

  const demandRows = mockDemands.map((demand) => ({
    id: toDeterministicUuid("demand", demand.id),
    productId: demand.productId
      ? toDeterministicUuid("product", demand.productId)
      : null,
    productName: demand.productName,
    customerName: demand.customerName,
    phone: demand.phone,
    size: demand.size,
    measurements: demand.measurements ?? null,
    notes: demand.notes ?? null,
    status: demand.status,
    createdAt: new Date(demand.createdAt),
    updatedAt: new Date(demand.createdAt),
  }));

  await db.insert(products).values(productRows).onConflictDoNothing();
  await db.insert(demands).values(demandRows).onConflictDoNothing();

  const [{ value: productCount }] = await db
    .select({ value: count() })
    .from(products);
  const [{ value: demandCount }] = await db
    .select({ value: count() })
    .from(demands);

  console.info(
    JSON.stringify({
      event: "db.seed.complete",
      products: productCount,
      demands: demandCount,
    }),
  );
}

seedDatabase()
  .catch((error: unknown) => {
    console.error("Failed to seed database:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
