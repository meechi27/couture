import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AdminProductsList,
  isAdminProductsListEmpty,
} from "@/features/admin/ui/admin-products-list";
import { AdminProductDetail } from "@/features/admin/ui/admin-product-detail";
import type { Product } from "@/features/products/product.types";

const sampleProduct: Product = {
  id: "test-1",
  name: "Tailored Linen Blazer",
  category: "Outerwear",
  price: 249.5,
};

describe("isAdminProductsListEmpty", () => {
  it("evaluates true when the product list is empty", () => {
    expect(isAdminProductsListEmpty([])).toBe(true);
  });

  it("evaluates false when the product list contains items", () => {
    expect(isAdminProductsListEmpty([sampleProduct])).toBe(false);
  });
});

describe("AdminProductsList rendering states", () => {
  it("renders empty state placeholder when no products exist", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductsList, {
        products: [],
        onViewProduct: () => undefined,
      }),
    );

    expect(html).toContain("No products found");
    expect(html).toContain(
      "Products will appear here once they are available.",
    );
    expect(html).not.toContain('aria-label="Product list"');
  });

  it("renders populated product list with headers, cards, and View buttons", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductsList, {
        products: [sampleProduct],
        onViewProduct: () => undefined,
      }),
    );

    expect(html).toContain('aria-label="Product list"');
    expect(html).toContain("Tailored Linen Blazer");
    expect(html).toContain("Outerwear");
    expect(html).toContain("249,50\u00a0DA");
    expect(html).toContain("<button");
    expect(html).toContain(">View</button>");
    expect(html).not.toContain('href="/admin/products/test-1"');
    expect(html).not.toContain("No products found");
  });
});

describe("AdminProductDetail rendering", () => {
  it("renders product name, category, and formatted price", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductDetail, { product: sampleProduct }),
    );

    expect(html).toContain("Tailored Linen Blazer");
    expect(html).toContain("Category");
    expect(html).toContain("Outerwear");
    expect(html).toContain("Price");
    expect(html).toContain("249,50\u00a0DA");
  });
});
