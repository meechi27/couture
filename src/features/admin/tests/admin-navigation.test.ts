import { describe, expect, it } from "vitest";
import {
  adminNavigationItems,
  isAdminNavigationItemActive,
} from "@/features/admin/admin-navigation";

const overviewHref = "/admin";
const productsHref = "/admin/products";
const storeHref = "/products";

describe("adminNavigationItems", () => {
  it("registers the Demands route with its label and icon", () => {
    expect(adminNavigationItems).toContainEqual({
      label: "Demands",
      href: "/admin/demands",
      icon: "clipboard",
    });
  });
});

describe("isAdminNavigationItemActive", () => {
  it("activates only Overview on exact /admin", () => {
    expect(isAdminNavigationItemActive("/admin", overviewHref)).toBe(true);
    expect(isAdminNavigationItemActive("/admin", productsHref)).toBe(false);
    expect(isAdminNavigationItemActive("/admin", storeHref)).toBe(false);
  });

  it("does not activate Overview on sub-routes of /admin", () => {
    expect(isAdminNavigationItemActive("/admin/settings", overviewHref)).toBe(
      false,
    );
    expect(isAdminNavigationItemActive("/admin/users", overviewHref)).toBe(
      false,
    );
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

  it("activates View store on /products and nested store routes", () => {
    expect(isAdminNavigationItemActive("/products", overviewHref)).toBe(false);
    expect(isAdminNavigationItemActive("/products", productsHref)).toBe(false);
    expect(isAdminNavigationItemActive("/products", storeHref)).toBe(true);
    expect(isAdminNavigationItemActive("/products/shoes", storeHref)).toBe(
      true,
    );
  });

  it("does not activate on prefix-matching paths that lack segment boundaries", () => {
    expect(isAdminNavigationItemActive("/admin-dashboard", overviewHref)).toBe(
      false,
    );
    expect(isAdminNavigationItemActive("/products-all", storeHref)).toBe(false);
  });

  it("activates no item on unrelated paths", () => {
    expect(isAdminNavigationItemActive("/orders", overviewHref)).toBe(false);
    expect(isAdminNavigationItemActive("/orders", productsHref)).toBe(false);
    expect(isAdminNavigationItemActive("/orders", storeHref)).toBe(false);
  });
});
