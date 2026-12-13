import { beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/db";
import {
  deleteAdminDemand,
  listAdminDemands,
  updateAdminDemandStatus,
} from "@/features/admin/server/admin-demands-store";

vi.mock("@/db", () => ({
  db: {
    select: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

const DEMAND_ID = "11111111-1111-4111-8111-111111111111";
const PRODUCT_ID = "22222222-2222-4222-8222-222222222222";
const CREATED_AT = new Date("2026-12-07T14:20:00.000Z");

const sampleDbRow = {
  id: DEMAND_ID,
  productId: PRODUCT_ID,
  productName: "Classic Shirt 1",
  customerName: "Amira Benali",
  phone: "0551234567",
  size: "M" as const,
  measurements: null,
  notes: "Prefer breathable cotton lining.",
  status: "pending" as const,
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

describe("admin-demands-store", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("listAdminDemands", () => {
    it("queries demands ordered by createdAt descending and maps rows to AdminDemand", async () => {
      const orderBy = vi.fn().mockResolvedValueOnce([
        sampleDbRow,
        { ...sampleDbRow, id: "33333333-3333-4333-8333-333333333333", productId: null },
      ]);
      const from = vi.fn().mockReturnValueOnce({ orderBy });
      vi.mocked(db.select).mockReturnValueOnce({ from } as never);

      const result = await listAdminDemands();

      expect(result).toEqual([
        {
          id: DEMAND_ID,
          customerName: "Amira Benali",
          phone: "0551234567",
          productId: PRODUCT_ID,
          productName: "Classic Shirt 1",
          size: "M",
          measurements: undefined,
          notes: "Prefer breathable cotton lining.",
          status: "pending",
          createdAt: "2026-12-07T14:20:00.000Z",
        },
        {
          id: "33333333-3333-4333-8333-333333333333",
          customerName: "Amira Benali",
          phone: "0551234567",
          productId: null,
          productName: "Classic Shirt 1",
          size: "M",
          measurements: undefined,
          notes: "Prefer breathable cotton lining.",
          status: "pending",
          createdAt: "2026-12-07T14:20:00.000Z",
        },
      ]);
      expect(orderBy).toHaveBeenCalledTimes(1);
    });
  });

  describe("updateAdminDemandStatus", () => {
    it("returns the mapped updated demand when found", async () => {
      const returning = vi
        .fn()
        .mockResolvedValueOnce([{ ...sampleDbRow, status: "approved" }]);
      const where = vi.fn().mockReturnValueOnce({ returning });
      const set = vi.fn().mockReturnValueOnce({ where });
      vi.mocked(db.update).mockReturnValueOnce({ set } as never);

      const updated = await updateAdminDemandStatus(DEMAND_ID, "approved");

      expect(updated?.id).toBe(DEMAND_ID);
      expect(updated?.status).toBe("approved");
    });

    it("returns null when no matching demand is updated", async () => {
      const returning = vi.fn().mockResolvedValueOnce([]);
      const where = vi.fn().mockReturnValueOnce({ returning });
      const set = vi.fn().mockReturnValueOnce({ where });
      vi.mocked(db.update).mockReturnValueOnce({ set } as never);

      const updated = await updateAdminDemandStatus(DEMAND_ID, "approved");

      expect(updated).toBeNull();
    });
  });

  describe("deleteAdminDemand", () => {
    it("returns true when a demand row is deleted", async () => {
      const returning = vi.fn().mockResolvedValueOnce([{ id: DEMAND_ID }]);
      const where = vi.fn().mockReturnValueOnce({ returning });
      vi.mocked(db.delete).mockReturnValueOnce({ where } as never);

      expect(await deleteAdminDemand(DEMAND_ID)).toBe(true);
    });

    it("returns false when no matching demand row exists", async () => {
      const returning = vi.fn().mockResolvedValueOnce([]);
      const where = vi.fn().mockReturnValueOnce({ returning });
      vi.mocked(db.delete).mockReturnValueOnce({ where } as never);

      expect(await deleteAdminDemand(DEMAND_ID)).toBe(false);
    });
  });
});
