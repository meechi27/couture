import { describe, expect, it } from "vitest";
import { findProduct } from "@/features/products/lib/find-product";

describe("findProduct", () => {
  it("returns the product matching a valid ID", () => {
    const product = findProduct("1");

    expect(product).toEqual({
      id: "1",
      name: "Classic Shirt 1",
      category: "Clothing",
      price: 57,
    });
  });

  it("returns boundary products across the mock dataset", () => {
    const lastProduct = findProduct("100");

    expect(lastProduct).toEqual({
      id: "100",
      name: "Cashmere Bag 100",
      category: "Outerwear",
      price: 300,
    });
  });

  it("returns undefined for an unknown ID", () => {
    expect(findProduct("unknown-id")).toBeUndefined();
  });

  it("returns undefined for empty, whitespace, or out-of-range IDs", () => {
    expect(findProduct("")).toBeUndefined();
    expect(findProduct("   ")).toBeUndefined();
    expect(findProduct("0")).toBeUndefined();
    expect(findProduct("9999")).toBeUndefined();
  });
});
