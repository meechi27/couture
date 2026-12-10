import { describe, expect, it } from "vitest";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  removeDemand,
  updateDemandStatus,
} from "@/features/admin/lib/admin-demand-mutations";

const sampleDemands: AdminDemand[] = [
  {
    id: "d-1",
    customerName: "Amira Benali",
    phone: "0551234567",
    productId: "1",
    productName: "Classic Shirt",
    size: "M",
    status: "pending",
    createdAt: "2026-12-07T14:20:00Z",
  },
  {
    id: "d-2",
    customerName: "Yacine Kaci",
    phone: "0669876543",
    productId: "2",
    productName: "Evening Gown",
    size: "L",
    status: "approved",
    createdAt: "2026-12-08T10:00:00Z",
  },
];

describe("updateDemandStatus", () => {
  it("updates the matching demand status without mutating other demands", () => {
    const updated = updateDemandStatus(sampleDemands, "d-1", "approved");

    expect(updated).not.toBe(sampleDemands);
    expect(updated[0].status).toBe("approved");
    expect(updated[1]).toBe(sampleDemands[1]);
    expect(sampleDemands[0].status).toBe("pending");
  });

  it("leaves all demands unchanged when the id does not match", () => {
    const updated = updateDemandStatus(sampleDemands, "missing-id", "rejected");

    expect(updated).toEqual(sampleDemands);
  });
});

describe("removeDemand", () => {
  it("removes the matching demand and keeps the rest", () => {
    const remaining = removeDemand(sampleDemands, "d-1");

    expect(remaining).not.toBe(sampleDemands);
    expect(remaining).toEqual([sampleDemands[1]]);
    expect(sampleDemands).toHaveLength(2);
  });

  it("keeps all demands when the id does not match", () => {
    const remaining = removeDemand(sampleDemands, "missing-id");

    expect(remaining).toEqual(sampleDemands);
  });
});
