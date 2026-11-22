import { describe, expect, it } from "vitest";
import { isAdminNavigationItemActive } from "@/features/admin/admin-navigation";

const overviewHref = "/admin";
const productsHref = "/admin/products";
const storeHref = "/products";

describe("isAdminNavigationItemActive", () => {
  it("activates only Overview on /admin", () => {
    expect(isAdminNavigationItemActive("/admin", overviewHref)).toBe(true);
    expect(isAdminNavigationItemActive("/admin", productsHref)).toBe(false);
    expect(isAdminNavigationItemActive("/admin", storeHref)).toBe(false);
  });

  it("activates Products on /admin/products", () => {
    expect(isAdminNavigationItemActive("/admin/products", overviewHref)).toBe(
      false,
    );
    expect(isAdminNavigationItemActive("/admin/products", productsHref)).toBe(
      true,
    );
    expect(isAdminNavigationItemActive("/admin/products", storeHref)).toBe(
      false,
    );
  });

  it("activates Products on nested admin product routes", () => {
    expect(
      isAdminNavigationItemActive("/admin/products/42", productsHref),
    ).toBe(true);
  });

  it("activates View store on /products", () => {
    expect(isAdminNavigationItemActive("/products", overviewHref)).toBe(false);
    expect(isAdminNavigationItemActive("/products", productsHref)).toBe(false);
    expect(isAdminNavigationItemActive("/products", storeHref)).toBe(true);
  });

  it("activates no item on unrelated paths", () => {
    expect(isAdminNavigationItemActive("/orders", overviewHref)).toBe(false);
    expect(isAdminNavigationItemActive("/orders", productsHref)).toBe(false);
    expect(isAdminNavigationItemActive("/orders", storeHref)).toBe(false);
  });
});
