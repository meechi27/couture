import { describe, expect, it } from "vitest";
import { formatPrice } from "@/features/admin/lib/format-price";

describe("formatPrice", () => {
  it("formats whole-dollar prices as USD", () => {
    expect(formatPrice(57)).toBe("$57.00");
  });

  it("formats fractional prices with two decimal places", () => {
    expect(formatPrice(199.5)).toBe("$199.50");
  });

  it("formats larger prices with thousands separators", () => {
    expect(formatPrice(1234.5)).toBe("$1,234.50");
  });
});
