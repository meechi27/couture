import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ProductsPage from "@/app/products/page";

describe("ProductsPage empty and out-of-range states", () => {
  it("shows an out-of-range message with navigation links when page exceeds total pages", async () => {
    const element = await ProductsPage({
      searchParams: Promise.resolve({ page: "999" }),
    });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Page 999 does not exist");
    expect(html).toContain("There are only 13 pages available.");
    expect(html).toContain('href="/products?page=1"');
    expect(html).toContain('href="/products?page=13"');
    expect(html).not.toContain("No products found");
  });

  it("preserves the search query in recovery links when an out-of-range page is requested", async () => {
    const element = await ProductsPage({
      searchParams: Promise.resolve({ page: "999", search: "Classic" }),
    });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("Page 999 does not exist");
    expect(html).toContain("search=Classic");
    expect(html).not.toContain("No products found");
  });

  it("shows 'No products found' when the search matches zero products", async () => {
    const element = await ProductsPage({
      searchParams: Promise.resolve({ search: "nonexistent-item-xyz" }),
    });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("No products found");
    expect(html).toContain("Try a different search term.");
    expect(html).not.toContain("does not exist");
  });

  it("renders products and pagination when page is within range", async () => {
    const element = await ProductsPage({
      searchParams: Promise.resolve({ page: "1" }),
    });
    const html = renderToStaticMarkup(element);

    expect(html).toContain("View Details");
    expect(html).toContain("Page 1");
    expect(html).not.toContain("No products found");
    expect(html).not.toContain("does not exist");
  });
});
