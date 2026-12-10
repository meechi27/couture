import { describe, expect, it } from "vitest";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  closeDemandSelection,
  openDemandSelection,
} from "@/features/admin/lib/admin-demand-selection";

const selectedDemand: AdminDemand = {
  id: "d-selection-1",
  customerName: "Amira Benali",
  phone: "0551234567",
  productId: "1",
  productName: "Classic Shirt 1",
  size: "M",
  status: "pending",
  createdAt: "2026-12-07T14:20:00Z",
};

describe("openDemandSelection", () => {
  it("returns the demand that was opened", () => {
    expect(openDemandSelection(selectedDemand)).toBe(selectedDemand);
  });
});

describe("closeDemandSelection", () => {
  it("clears the selection", () => {
    expect(closeDemandSelection()).toBeNull();
  });
});
