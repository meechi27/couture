import { pgEnum } from "drizzle-orm/pg-core";
import { ADMIN_DEMAND_STATUSES } from "@/features/admin/admin-demand.types";
import { DEMAND_SIZES } from "@/features/demand/lib/demand-sizes";

export const demandStatusEnum = pgEnum("demand_status", ADMIN_DEMAND_STATUSES);

export const demandSizeEnum = pgEnum("demand_size", DEMAND_SIZES);
