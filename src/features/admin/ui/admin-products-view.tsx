"use client";

import { useCallback, useState } from "react";
import type { Product } from "@/features/products/product.types";
import { AdminProductDetailModal } from "@/features/admin/ui/admin-product-detail-modal";
import { AdminProductsList } from "@/features/admin/ui/admin-products-list";

interface AdminProductsViewProps {
  products: readonly Product[];
}

export function AdminProductsView({ products }: AdminProductsViewProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openProductDetail = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const closeProductDetail = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  return (
    <>
      <AdminProductsList
        products={products}
        onViewProduct={openProductDetail}
      />
      <AdminProductDetailModal
        product={selectedProduct}
        onClose={closeProductDetail}
      />
    </>
  );
}
