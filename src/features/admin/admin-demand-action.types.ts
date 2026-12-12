import type { AdminDemand } from "@/features/admin/admin-demand.types";

export type AdminDemandActionResult =
  | { ok: true; demand?: AdminDemand }
  | { ok: false; error: string };
