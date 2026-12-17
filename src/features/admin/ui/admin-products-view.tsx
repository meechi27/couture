"use client";

import { useCallback, useEffect, useState } from "react";
import type { Product } from "@/features/products/product.types";
import { AdminDetailModal } from "@/features/admin/ui/admin-detail-modal";
import { AdminProductsList } from "@/features/admin/ui/admin-products-list";
import { formatPrice } from "@/shared/lib/format-price";

interface AdminProductsViewProps {
  products: readonly Product[];
  initialSelectedProduct?: Product | null;
}

const ADMIN_PRODUCTS_PATH = "/admin/products";

export function AdminProductsView({
  products,
  initialSelectedProduct = null,
}: AdminProductsViewProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    initialSelectedProduct,
  );

  const openProductDetail = useCallback((product: Product) => {
    setSelectedProduct(product);
    const nextPath = `${ADMIN_PRODUCTS_PATH}/${encodeURIComponent(product.id)}`;
    if (
      typeof window !== "undefined" &&
      window.location.pathname !== nextPath
    ) {
      window.history.pushState(null, "", nextPath);
    }
  }, []);

  const closeProductDetail = useCallback(() => {
    setSelectedProduct(null);
    if (
      typeof window !== "undefined" &&
      window.location.pathname !== ADMIN_PRODUCTS_PATH
    ) {
      window.history.pushState(null, "", ADMIN_PRODUCTS_PATH);
    }
  }, []);

  useEffect(() => {
    function syncSelectionFromUrl() {
      const match = /^\/admin\/products\/([^/]+)$/.exec(
        window.location.pathname,
      );
      let productId: string | null = null;
      if (match) {
        try {
          productId = decodeURIComponent(match[1]);
        } catch {
          productId = null;
        }
      }

      setSelectedProduct(
        productId
          ? (products.find((product) => product.id === productId) ?? null)
          : null,
      );
    }

    window.addEventListener("popstate", syncSelectionFromUrl);
    return () => {
      window.removeEventListener("popstate", syncSelectionFromUrl);
    };
  }, [products]);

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
