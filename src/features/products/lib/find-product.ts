import { mockProducts } from "@/features/products/mock-products";
import type { Product } from "@/features/products/product.types";

export function findProduct(id: string): Product | undefined {
  return mockProducts.find((product) => product.id === id);
}
