import { describe, expect, it } from "vitest";
import { ADMIN_DEMAND_STATUSES } from "@/features/admin/admin-demand.types";
import {
  deleteDemandSchema,
  updateDemandStatusSchema,
} from "@/features/admin/lib/admin-demand-action-schema";

describe("deleteDemandSchema", () => {
  it("accepts and trims a non-empty demandId", () => {
    const parsed = deleteDemandSchema.safeParse({ demandId: "  d-101  " });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.demandId).toBe("d-101");
    }
  });

  it("rejects empty or whitespace-only demandId", () => {
    expect(deleteDemandSchema.safeParse({ demandId: "" }).success).toBe(false);
    expect(deleteDemandSchema.safeParse({ demandId: "   " }).success).toBe(
      false,
    );
  });

  it("rejects missing or non-string demandId", () => {
    expect(deleteDemandSchema.safeParse({}).success).toBe(false);
    expect(deleteDemandSchema.safeParse({ demandId: 123 }).success).toBe(false);
  });
});

describe("updateDemandStatusSchema", () => {
  it("accepts every valid admin demand status", () => {
    for (const status of ADMIN_DEMAND_STATUSES) {
      const parsed = updateDemandStatusSchema.safeParse({
        demandId: "d-101",
        status,
      });

      expect(parsed.success).toBe(true);
    }
  });

  it("rejects an invalid status", () => {
    const parsed = updateDemandStatusSchema.safeParse({
      demandId: "d-101",
      status: "archived",
    });

    expect(parsed.success).toBe(false);
  });

  it("rejects an empty demandId even with a valid status", () => {
    const parsed = updateDemandStatusSchema.safeParse({
      demandId: "  ",
      status: "approved",
    });

    expect(parsed.success).toBe(false);
  });
});
