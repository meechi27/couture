import { describe, expect, it } from "vitest";
import { ADMIN_DEMAND_STATUSES } from "@/features/admin/admin-demand.types";
import {
  deleteDemandSchema,
  updateDemandStatusSchema,
} from "@/features/admin/lib/admin-demand-action-schema";

const VALID_DEMAND_ID = "11111111-1111-4111-8111-111111111111";

describe("deleteDemandSchema", () => {
  it("accepts and trims a valid UUID demandId", () => {
    const parsed = deleteDemandSchema.safeParse({
      demandId: `  ${VALID_DEMAND_ID}  `,
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.demandId).toBe(VALID_DEMAND_ID);
    }
  });

  it("rejects empty or whitespace-only demandId", () => {
    expect(deleteDemandSchema.safeParse({ demandId: "" }).success).toBe(false);
    expect(deleteDemandSchema.safeParse({ demandId: "   " }).success).toBe(
      false,
    );
  });

  it("rejects non-UUID or non-string demandId", () => {
    expect(deleteDemandSchema.safeParse({ demandId: "d-101" }).success).toBe(
      false,
    );
    expect(deleteDemandSchema.safeParse({}).success).toBe(false);
    expect(deleteDemandSchema.safeParse({ demandId: 123 }).success).toBe(false);
  });
});

describe("updateDemandStatusSchema", () => {
  it("accepts every valid admin demand status with a valid UUID", () => {
    for (const status of ADMIN_DEMAND_STATUSES) {
      const parsed = updateDemandStatusSchema.safeParse({
        demandId: VALID_DEMAND_ID,
        status,
      });

      expect(parsed.success).toBe(true);
    }
  });

  it("rejects an invalid status", () => {
    const parsed = updateDemandStatusSchema.safeParse({
      demandId: VALID_DEMAND_ID,
      status: "archived",
    });

    expect(parsed.success).toBe(false);
  });

  it("rejects an empty or non-UUID demandId even with a valid status", () => {
    expect(
      updateDemandStatusSchema.safeParse({
        demandId: "  ",
        status: "approved",
      }).success,
    ).toBe(false);
    expect(
      updateDemandStatusSchema.safeParse({
        demandId: "d-101",
        status: "approved",
      }).success,
    ).toBe(false);
  });
});
