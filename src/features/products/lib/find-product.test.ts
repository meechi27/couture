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

  it("returns undefined for an unknown ID", () => {
    expect(findProduct("unknown-id")).toBeUndefined();
  });
});
