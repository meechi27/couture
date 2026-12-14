import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AdminProductDetailModal } from "@/features/admin/ui/admin-product-detail-modal";
import type { Product } from "@/features/products/product.types";

const sampleProduct: Product = {
  id: "test-1",
  name: "Tailored Linen Blazer",
  category: "Outerwear",
  price: 249.5,
};

const SAMPLE_PRICE_TEXT = "249,50\u00a0DA";

function renderProductDetailModal(product: Product | null): string {
  return renderToStaticMarkup(
    createElement(AdminProductDetailModal, {
      product,
      onClose: () => undefined,
    }),
  );
}

describe("AdminProductDetailModal rendering", () => {
  it("renders a dialog with a labelled title and description", () => {
    const html = renderProductDetailModal(sampleProduct);

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('aria-labelledby="admin-product-detail-title"');
    expect(html).toContain(
      'aria-describedby="admin-product-detail-description"',
    );
    expect(html).toContain('id="admin-product-detail-title"');
    expect(html).toContain(">Product details<");
    expect(html).toContain("Product Tailored Linen Blazer in Outerwear.");
  });

  it("renders name, ID, category, formatted price, and the close control", () => {
    const html = renderProductDetailModal(sampleProduct);

    expect(html).toContain(">Name<");
    expect(html).toContain(">Tailored Linen Blazer<");
    expect(html).toContain(">ID<");
    expect(html).toContain(">test-1<");
    expect(html).toContain(">Category<");
    expect(html).toContain(">Outerwear<");
    expect(html).toContain(">Price<");
    expect(html).toContain(SAMPLE_PRICE_TEXT);
    expect(html).toContain('aria-label="Close product details"');
  });

  it("renders nothing when no product is selected", () => {
    expect(renderProductDetailModal(null)).toBe("");
  });
});
