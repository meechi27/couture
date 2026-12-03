import type { Product } from "@/features/products/product.types";

export const PRODUCTS_PAGE_SIZE = 8;

export function paginateProducts(products: Product[], page: number): Product[] {
  const offset = (page - 1) * PRODUCTS_PAGE_SIZE;

  return products.slice(offset, offset + PRODUCTS_PAGE_SIZE);
}
