import { beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/db";
import {
  findAdminProductById,
  listAdminProducts,
} from "@/features/admin/server/admin-products-store";

vi.mock("@/db", () => ({
  db: {
    select: vi.fn(),
  },
}));

const PRODUCT_ID = "11111111-1111-4111-8111-111111111111";
const SECOND_PRODUCT_ID = "22222222-2222-4222-8222-222222222222";
const CREATED_AT = new Date("2026-12-10T10:00:00.000Z");

const sampleProductRow = {
  id: PRODUCT_ID,
  name: "Tailored Linen Blazer",
  category: "Outerwear",
  price: 250,
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
};

describe("admin-products-store", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("listAdminProducts", () => {
    it("queries products ordered newest first and maps rows to Product", async () => {
      const orderBy = vi.fn().mockResolvedValueOnce([
        sampleProductRow,
        {
          ...sampleProductRow,
          id: SECOND_PRODUCT_ID,
          name: "Silk Evening Dress",
          category: "Dresses",
          price: 189,
        },
      ]);
      const from = vi.fn().mockReturnValueOnce({ orderBy });
      vi.mocked(db.select).mockReturnValueOnce({ from } as never);

      const products = await listAdminProducts();

      expect(products).toEqual([
        {
          id: PRODUCT_ID,
          name: "Tailored Linen Blazer",
          category: "Outerwear",
          price: 250,
        },
        {
          id: SECOND_PRODUCT_ID,
          name: "Silk Evening Dress",
          category: "Dresses",
          price: 189,
        },
      ]);
      expect(orderBy).toHaveBeenCalledTimes(1);
    });

    it("returns an empty array when the products table has no rows", async () => {
      const orderBy = vi.fn().mockResolvedValueOnce([]);
      const from = vi.fn().mockReturnValueOnce({ orderBy });
      vi.mocked(db.select).mockReturnValueOnce({ from } as never);

      const products = await listAdminProducts();

      expect(products).toEqual([]);
    });
  });

  describe("findAdminProductById", () => {
    it("returns null without querying the database for invalid UUIDs", async () => {
      expect(await findAdminProductById("not-a-uuid")).toBeNull();
      expect(await findAdminProductById("")).toBeNull();
      expect(await findAdminProductById("1")).toBeNull();
      expect(db.select).not.toHaveBeenCalled();
    });

    it("returns the mapped product when a valid UUID matches a row", async () => {
      const where = vi.fn().mockResolvedValueOnce([sampleProductRow]);
      const from = vi.fn().mockReturnValueOnce({ where });
      vi.mocked(db.select).mockReturnValueOnce({ from } as never);

      const product = await findAdminProductById(PRODUCT_ID);

      expect(product).toEqual({
        id: PRODUCT_ID,
        name: "Tailored Linen Blazer",
        category: "Outerwear",
        price: 250,
      });
      expect(db.select).toHaveBeenCalledTimes(1);
    });

    it("returns null when a valid UUID matches no row", async () => {
      const where = vi.fn().mockResolvedValueOnce([]);
      const from = vi.fn().mockReturnValueOnce({ where });
      vi.mocked(db.select).mockReturnValueOnce({ from } as never);

      const product = await findAdminProductById(SECOND_PRODUCT_ID);

      expect(product).toBeNull();
      expect(db.select).toHaveBeenCalledTimes(1);
    });
  });
});
