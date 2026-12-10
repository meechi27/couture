import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";

export type AdminDemandStatusFilter = "all" | AdminDemandStatus;

export function filterDemands(
  demands: AdminDemand[],
  searchQuery: string,
  statusFilter: AdminDemandStatusFilter,
): AdminDemand[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return demands.filter((demand) => {
    const matchesStatus =
      statusFilter === "all" || demand.status === statusFilter;

    if (!matchesStatus) {
      return false;
    }

    if (normalizedQuery === "") {
      return true;
    }

    const searchableValues = [
      demand.customerName,
      demand.productName,
      demand.phone,
    ];

    return searchableValues.some((value) =>
      value.toLowerCase().includes(normalizedQuery),
    );
  });
}
