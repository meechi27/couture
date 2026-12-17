import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AdminProductsView } from "@/features/admin/ui/admin-products-view";
import type { Product } from "@/features/products/product.types";

const sampleProduct: Product = {
  id: "test-1",
  name: "Tailored Linen Blazer",
  category: "Outerwear",
  price: 249.5,
};

const secondProduct: Product = {
  id: "test-2",
  name: "Silk Evening Dress",
  category: "Dresses",
  price: 189,
};

describe("AdminProductsView rendering", () => {
  it("renders the product list with the detail modal initially closed", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductsView, { products: [sampleProduct] }),
    );

    expect(html).toContain("Tailored Linen Blazer");
    expect(html).toContain("Outerwear");
    expect(html).toContain(">View</button>");
    expect(html).not.toContain('role="dialog"');
    expect(html).not.toContain("Product details");
  });

  it("renders the empty state without a dialog for an empty product list", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductsView, { products: [] }),
    );

    expect(html).toContain("No products found");
    expect(html).not.toContain(">View</button>");
    expect(html).not.toContain('role="dialog"');
  });

  it("renders one View button per product with the modal still closed", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductsView, {
        products: [sampleProduct, secondProduct],
      }),
    );

    expect(html).toContain("Tailored Linen Blazer");
    expect(html).toContain("Silk Evening Dress");
    expect(html.match(/>View<\/button>/g)).toHaveLength(2);
    expect(html).not.toContain('role="dialog"');
  });

  it("renders the detail modal open when initialSelectedProduct is provided", () => {
    const html = renderToStaticMarkup(
      createElement(AdminProductsView, {
        products: [sampleProduct, secondProduct],
        initialSelectedProduct: secondProduct,
      }),
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain("Product details");
    expect(html).toContain("Product Silk Evening Dress in Dresses.");
    expect(html).toContain("test-2");
    expect(html).toContain("Close product details");
  });
});
