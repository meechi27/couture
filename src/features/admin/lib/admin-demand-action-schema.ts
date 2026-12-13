import { z } from "zod";
import { ADMIN_DEMAND_STATUSES } from "@/features/admin/admin-demand.types";

const demandIdSchema = z
  .string({ message: "Demand ID is required." })
  .trim()
  .min(1, "Demand ID cannot be empty.")
  .uuid("Invalid demand ID format.");

export const deleteDemandSchema = z.object({
  demandId: demandIdSchema,
});

export const updateDemandStatusSchema = z.object({
  demandId: demandIdSchema,
  status: z.enum(ADMIN_DEMAND_STATUSES, {
    message: "Invalid demand status.",
  }),
});
