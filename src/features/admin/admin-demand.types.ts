import type { DemandSize } from "@/features/demand/lib/demand-sizes";

export const ADMIN_DEMAND_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "completed",
] as const;

export type AdminDemandStatus = (typeof ADMIN_DEMAND_STATUSES)[number];

export interface AdminDemand {
  id: string;
  customerName: string;
  phone: string;
  productId: string | null;
  productName: string;
  size: DemandSize;
  measurements?: string;
  notes?: string;
  status: AdminDemandStatus;
  createdAt: string;
}
