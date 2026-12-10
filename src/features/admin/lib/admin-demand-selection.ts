import type { AdminDemand } from "@/features/admin/admin-demand.types";

export function openDemandSelection(demand: AdminDemand): AdminDemand {
  return demand;
}

export function closeDemandSelection(): null {
  return null;
}
