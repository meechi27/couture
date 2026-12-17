"use client";

import { useCallback, useState } from "react";
import type { Product } from "@/features/products/product.types";
import { AdminDetailModal } from "@/features/admin/ui/admin-detail-modal";
import { AdminProductsList } from "@/features/admin/ui/admin-products-list";
import { formatPrice } from "@/shared/lib/format-price";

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
      <AdminDetailModal
        isOpen={selectedProduct !== null}
        title="Product details"
        description={
          selectedProduct
            ? `Product ${selectedProduct.name} in ${selectedProduct.category}.`
            : ""
        }
        closeLabel="Close product details"
        onClose={closeProductDetail}
        fields={
          selectedProduct
            ? [
                { label: "Name", value: selectedProduct.name },
                { label: "ID", value: selectedProduct.id },
                { label: "Category", value: selectedProduct.category },
                { label: "Price", value: formatPrice(selectedProduct.price) },
              ]
            : []
        }
      />
    </>
  );
}
