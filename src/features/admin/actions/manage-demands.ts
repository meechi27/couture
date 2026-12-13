"use server";

import { revalidatePath } from "next/cache";
import type { AdminDemandActionResult } from "@/features/admin/admin-demand-action.types";
import type { AdminDemandStatus } from "@/features/admin/admin-demand.types";
import {
  deleteDemandSchema,
  updateDemandStatusSchema,
} from "@/features/admin/lib/admin-demand-action-schema";
import {
  deleteAdminDemand,
  updateAdminDemandStatus,
} from "@/features/admin/server/admin-demands-store";

const ADMIN_DEMANDS_PATH = "/admin/demands";

export async function updateDemandStatusAction(
  demandId: string,
  status: AdminDemandStatus,
): Promise<AdminDemandActionResult> {
  const parsed = updateDemandStatusSchema.safeParse({ demandId, status });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid demand status update.",
    };
  }

  const updatedDemand = await updateAdminDemandStatus(
    parsed.data.demandId,
    parsed.data.status,
  );

  if (!updatedDemand) {
    return { ok: false, error: "Demand not found." };
  }

  revalidatePath(ADMIN_DEMANDS_PATH);
  return { ok: true, demand: updatedDemand };
}

export async function deleteDemandAction(
  demandId: string,
): Promise<AdminDemandActionResult> {
  const parsed = deleteDemandSchema.safeParse({ demandId });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid demand ID.",
    };
  }

  const deleted = await deleteAdminDemand(parsed.data.demandId);

  if (!deleted) {
    return { ok: false, error: "Demand not found." };
  }

  revalidatePath(ADMIN_DEMANDS_PATH);
  return { ok: true };
}
