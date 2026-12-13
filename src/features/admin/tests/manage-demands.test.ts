import { beforeEach, describe, expect, it, vi } from "vitest";
import { revalidatePath } from "next/cache";
import {
  deleteDemandAction,
  updateDemandStatusAction,
} from "@/features/admin/actions/manage-demands";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  deleteAdminDemand,
  updateAdminDemandStatus,
} from "@/features/admin/server/admin-demands-store";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

vi.mock("@/features/admin/server/admin-demands-store", () => ({
  updateAdminDemandStatus: vi.fn(),
  deleteAdminDemand: vi.fn(),
}));

const VALID_DEMAND_ID = "11111111-1111-4111-8111-111111111111";
const MISSING_DEMAND_ID = "22222222-2222-4222-8222-222222222222";

const sampleDemand: AdminDemand = {
  id: VALID_DEMAND_ID,
  customerName: "Amira Benali",
  phone: "0551234567",
  productId: "33333333-3333-4333-8333-333333333333",
  productName: "Classic Shirt 1",
  size: "M",
  status: "completed",
  createdAt: "2026-12-07T14:20:00.000Z",
};

describe("manage-demands Server Actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("updateDemandStatusAction", () => {
    it("returns a validation error when demandId is empty", async () => {
      const result = await updateDemandStatusAction("   ", "approved");

      expect(result).toEqual({
        ok: false,
        error: "Demand ID cannot be empty.",
      });
      expect(updateAdminDemandStatus).not.toHaveBeenCalled();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns a validation error when demandId is not a UUID", async () => {
      const result = await updateDemandStatusAction("not-a-uuid", "approved");

      expect(result).toEqual({
        ok: false,
        error: "Invalid demand ID format.",
      });
      expect(updateAdminDemandStatus).not.toHaveBeenCalled();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns a validation error when status is invalid", async () => {
      const result = await updateDemandStatusAction(
        VALID_DEMAND_ID,
        "archived" as never,
      );

      expect(result).toEqual({
        ok: false,
        error: "Invalid demand status.",
      });
      expect(updateAdminDemandStatus).not.toHaveBeenCalled();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns not found when the demand does not exist", async () => {
      vi.mocked(updateAdminDemandStatus).mockResolvedValueOnce(null);

      const result = await updateDemandStatusAction(
        MISSING_DEMAND_ID,
        "rejected",
      );

      expect(result).toEqual({
        ok: false,
        error: "Demand not found.",
      });
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("updates the store, revalidates the demands route, and returns the updated demand", async () => {
      vi.mocked(updateAdminDemandStatus).mockResolvedValueOnce(sampleDemand);

      const result = await updateDemandStatusAction(
        VALID_DEMAND_ID,
        "completed",
      );

      expect(result).toEqual({ ok: true, demand: sampleDemand });
      expect(updateAdminDemandStatus).toHaveBeenCalledWith(
        VALID_DEMAND_ID,
        "completed",
      );
      expect(revalidatePath).toHaveBeenCalledWith("/admin/demands");
    });
  });

  describe("deleteDemandAction", () => {
    it("returns a validation error when demandId is empty", async () => {
      const result = await deleteDemandAction("");

      expect(result).toEqual({
        ok: false,
        error: "Demand ID cannot be empty.",
      });
      expect(deleteAdminDemand).not.toHaveBeenCalled();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns a validation error when demandId is not a UUID", async () => {
      const result = await deleteDemandAction("d-101");

      expect(result).toEqual({
        ok: false,
        error: "Invalid demand ID format.",
      });
      expect(deleteAdminDemand).not.toHaveBeenCalled();
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns not found when the demand does not exist", async () => {
      vi.mocked(deleteAdminDemand).mockResolvedValueOnce(false);

      const result = await deleteDemandAction(MISSING_DEMAND_ID);

      expect(result).toEqual({
        ok: false,
        error: "Demand not found.",
      });
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("deletes from the store, revalidates the demands route, and returns ok", async () => {
      vi.mocked(deleteAdminDemand).mockResolvedValueOnce(true);

      const result = await deleteDemandAction(VALID_DEMAND_ID);

      expect(result).toEqual({ ok: true });
      expect(deleteAdminDemand).toHaveBeenCalledWith(VALID_DEMAND_ID);
      expect(revalidatePath).toHaveBeenCalledWith("/admin/demands");
    });
  });
});
