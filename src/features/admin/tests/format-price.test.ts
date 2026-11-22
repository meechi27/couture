import { describe, expect, it } from "vitest";
import { formatPrice } from "@/features/admin/lib/format-price";

describe("formatPrice", () => {
  it("formats zero price as USD", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("formats whole-dollar prices as USD", () => {
    expect(formatPrice(57)).toBe("$57.00");
  });

  it("formats fractional prices with two decimal places", () => {
    expect(formatPrice(199.5)).toBe("$199.50");
  });

  it("formats larger prices with thousands separators", () => {
    expect(formatPrice(1234.5)).toBe("$1,234.50");
  });

  it("formats negative prices with standard USD representation", () => {
    expect(formatPrice(-15.5)).toBe("-$15.50");
  });

  it("rounds sub-cent fractions to two decimal places", () => {
    expect(formatPrice(49.999)).toBe("$50.00");
  });
});
