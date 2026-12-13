import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { demands } from "@/db/schema";
import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";

type DemandRow = typeof demands.$inferSelect;

function mapDemandRowToAdminDemand(row: DemandRow): AdminDemand {
  return {
    id: row.id,
    customerName: row.customerName,
    phone: row.phone,
    productId: row.productId,
    productName: row.productName,
    size: row.size,
    measurements: row.measurements ?? undefined,
    notes: row.notes ?? undefined,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function listAdminDemands(): Promise<AdminDemand[]> {
  const rows = await db
    .select()
    .from(demands)
    .orderBy(desc(demands.createdAt));

  return rows.map(mapDemandRowToAdminDemand);
}

export async function updateAdminDemandStatus(
  demandId: string,
  status: AdminDemandStatus,
): Promise<AdminDemand | null> {
  const [updatedRow] = await db
    .update(demands)
    .set({ status, updatedAt: new Date() })
    .where(eq(demands.id, demandId))
    .returning();

  return updatedRow ? mapDemandRowToAdminDemand(updatedRow) : null;
}

export async function deleteAdminDemand(demandId: string): Promise<boolean> {
  const deletedRows = await db
    .delete(demands)
    .where(eq(demands.id, demandId))
    .returning({ id: demands.id });

  return deletedRows.length > 0;
}
