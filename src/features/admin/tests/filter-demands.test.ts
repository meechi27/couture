import { describe, expect, it } from "vitest";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { filterDemands } from "@/features/admin/lib/filter-demands";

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
  {
    id: "d-3",
    customerName: "Lina Haddad",
    phone: "0771122334",
    productId: "3",
    productName: "Classic Blazer",
    size: "S",
    status: "pending",
    createdAt: "2026-12-09T09:15:00Z",
  },
];

describe("filterDemands", () => {
  it("returns all demands when the query is empty or whitespace and status is all", () => {
    expect(filterDemands(sampleDemands, "", "all")).toEqual(sampleDemands);
    expect(filterDemands(sampleDemands, "   ", "all")).toEqual(sampleDemands);
  });

  it("matches customer name case-insensitively", () => {
    const filtered = filterDemands(sampleDemands, "  AMIRA ", "all");

    expect(filtered.map((demand) => demand.id)).toEqual(["d-1"]);
  });

  it("matches product name case-insensitively", () => {
    const filtered = filterDemands(sampleDemands, "classic", "all");

    expect(filtered.map((demand) => demand.id)).toEqual(["d-1", "d-3"]);
  });

  it("matches phone number", () => {
    const filtered = filterDemands(sampleDemands, "066987", "all");

    expect(filtered.map((demand) => demand.id)).toEqual(["d-2"]);
  });

  it("filters by status", () => {
    const filtered = filterDemands(sampleDemands, "", "approved");

    expect(filtered.map((demand) => demand.id)).toEqual(["d-2"]);
  });

  it("combines search query and status filter", () => {
    const filtered = filterDemands(sampleDemands, "classic", "pending");

    expect(filtered.map((demand) => demand.id)).toEqual(["d-1", "d-3"]);

    const noMatch = filterDemands(sampleDemands, "evening", "pending");
    expect(noMatch).toEqual([]);
  });
});
