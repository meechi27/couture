import { beforeEach, describe, expect, it } from "vitest";
import { mockDemands } from "@/features/admin/mock-demands";
import {
  deleteAdminDemand,
  listAdminDemands,
  updateAdminDemandStatus,
} from "@/features/admin/server/admin-demands-store";

const globalForAdminDemands = globalThis as typeof globalThis & {
  __adminDemandsStore?: unknown;
};

describe("admin-demands-store", () => {
  beforeEach(() => {
    delete globalForAdminDemands.__adminDemandsStore;
  });

  describe("listAdminDemands", () => {
    it("seeds from mockDemands and returns shallow copies", () => {
      const firstRead = listAdminDemands();

      expect(firstRead).toEqual(mockDemands);

      firstRead[0].customerName = "Mutated Name";
      const secondRead = listAdminDemands();

      expect(secondRead[0].customerName).toBe(mockDemands[0].customerName);
    });
  });

  describe("updateAdminDemandStatus", () => {
    it("updates the matching demand status and persists it in the store", () => {
      const targetId = mockDemands[0].id;
      const updated = updateAdminDemandStatus(targetId, "approved");

      expect(updated?.id).toBe(targetId);
      expect(updated?.status).toBe("approved");
      expect(
        listAdminDemands().find((demand) => demand.id === targetId)?.status,
      ).toBe("approved");
    });

    it("returns null when the demand id does not exist", () => {
      expect(updateAdminDemandStatus("missing-id", "approved")).toBeNull();
    });
  });

  describe("deleteAdminDemand", () => {
    it("removes the matching demand from the store and returns true", () => {
      const targetId = mockDemands[0].id;

      expect(deleteAdminDemand(targetId)).toBe(true);
      expect(
        listAdminDemands().some((demand) => demand.id === targetId),
      ).toBe(false);
    });

    it("returns false when the demand id does not exist", () => {
      expect(deleteAdminDemand("missing-id")).toBe(false);
      expect(listAdminDemands()).toHaveLength(mockDemands.length);
    });
  });
});
