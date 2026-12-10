import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";

export function updateDemandStatus(
  demands: AdminDemand[],
  demandId: string,
  status: AdminDemandStatus,
): AdminDemand[] {
  return demands.map((demand) =>
    demand.id === demandId ? { ...demand, status } : demand,
  );
}

export function removeDemand(
  demands: AdminDemand[],
  demandId: string,
): AdminDemand[] {
  return demands.filter((demand) => demand.id !== demandId);
}
