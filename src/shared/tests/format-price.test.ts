import { describe, expect, it } from "vitest";
import { formatPrice } from "@/shared/lib/format-price";

describe("formatPrice", () => {
  it("formats zero price as DZD (fr-DZ)", () => {
    expect(formatPrice(0)).toBe("0,00\u00a0DA");
  });

  it("formats whole-dinar prices as DZD (fr-DZ)", () => {
    expect(formatPrice(57)).toBe("57,00\u00a0DA");
  });

  it("formats fractional prices with two decimal places", () => {
    expect(formatPrice(199.5)).toBe("199,50\u00a0DA");
  });

  it("formats larger prices with narrow non-breaking space thousands separator", () => {
    expect(formatPrice(1234.5)).toBe("1\u202f234,50\u00a0DA");
  });

  it("formats negative prices with standard DZD representation", () => {
    expect(formatPrice(-15.5)).toBe("-15,50\u00a0DA");
  });

  it("rounds sub-centime fractions to two decimal places", () => {
    expect(formatPrice(49.999)).toBe("50,00\u00a0DA");
  });
});
