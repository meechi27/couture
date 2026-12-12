import { beforeEach, describe, expect, it, vi } from "vitest";
import { revalidatePath } from "next/cache";
import {
  deleteDemandAction,
  updateDemandStatusAction,
} from "@/features/admin/actions/manage-demands";
import { mockDemands } from "@/features/admin/mock-demands";
import { listAdminDemands } from "@/features/admin/server/admin-demands-store";

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

const globalForAdminDemands = globalThis as typeof globalThis & {
  __adminDemandsStore?: unknown;
};

describe("manage-demands Server Actions", () => {
  beforeEach(() => {
    delete globalForAdminDemands.__adminDemandsStore;
    vi.clearAllMocks();
  });

  describe("updateDemandStatusAction", () => {
    it("returns a validation error when demandId is empty", async () => {
      const result = await updateDemandStatusAction("   ", "approved");

      expect(result).toEqual({
        ok: false,
        error: "Demand ID cannot be empty.",
      });
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns a validation error when status is invalid", async () => {
      const result = await updateDemandStatusAction(
        mockDemands[0].id,
        "archived" as never,
      );

      expect(result).toEqual({
        ok: false,
        error: "Invalid demand status.",
      });
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns not found when the demand does not exist", async () => {
      const result = await updateDemandStatusAction("missing-id", "rejected");

      expect(result).toEqual({
        ok: false,
        error: "Demand not found.",
      });
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("updates the store, revalidates the demands route, and returns the updated demand", async () => {
      const targetId = mockDemands[0].id;
      const result = await updateDemandStatusAction(targetId, "completed");

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.demand?.status).toBe("completed");
      }
      expect(
        listAdminDemands().find((demand) => demand.id === targetId)?.status,
      ).toBe("completed");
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
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("returns not found when the demand does not exist", async () => {
      const result = await deleteDemandAction("missing-id");

      expect(result).toEqual({
        ok: false,
        error: "Demand not found.",
      });
      expect(revalidatePath).not.toHaveBeenCalled();
    });

    it("deletes from the store, revalidates the demands route, and returns ok", async () => {
      const targetId = mockDemands[0].id;
      const result = await deleteDemandAction(targetId);

      expect(result).toEqual({ ok: true });
      expect(
        listAdminDemands().some((demand) => demand.id === targetId),
      ).toBe(false);
      expect(revalidatePath).toHaveBeenCalledWith("/admin/demands");
    });
  });
});
