"use client";

import { useRef } from "react";
import type { Product } from "@/features/products/product.types";
import { AdminDetailField } from "@/features/admin/ui/admin-detail-field";
import { AdminDialogCloseButton } from "@/features/admin/ui/admin-dialog-close-button";
import { AdminDialogShell } from "@/features/admin/ui/admin-dialog-shell";
import { formatPrice } from "@/shared/lib/format-price";

interface AdminProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

const PRODUCT_DETAIL_MODAL_TITLE_ID = "admin-product-detail-title";
const PRODUCT_DETAIL_MODAL_DESCRIPTION_ID = "admin-product-detail-description";

export function AdminProductDetailModal({
  product,
  onClose,
}: AdminProductDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <AdminDialogShell
      isOpen={product !== null}
      role="dialog"
      labelledBy={PRODUCT_DETAIL_MODAL_TITLE_ID}
      describedBy={PRODUCT_DETAIL_MODAL_DESCRIPTION_ID}
      onClose={onClose}
      initialFocusRef={closeButtonRef}
      panelClassName="max-h-full max-w-lg overflow-y-auto"
    >
      {product ? (
        <>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2
                id={PRODUCT_DETAIL_MODAL_TITLE_ID}
                className="text-lg font-semibold text-neutral-950"
              >
                Product details
              </h2>
              <p id={PRODUCT_DETAIL_MODAL_DESCRIPTION_ID} className="sr-only">
                Product {product.name} in {product.category}.
              </p>
            </div>
            <AdminDialogCloseButton
              ref={closeButtonRef}
              ariaLabel="Close product details"
              onClick={onClose}
            />
          </div>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <AdminDetailField label="Name">{product.name}</AdminDetailField>
            <AdminDetailField label="ID">{product.id}</AdminDetailField>
            <AdminDetailField label="Category">
              {product.category}
            </AdminDetailField>
            <AdminDetailField label="Price">
              {formatPrice(product.price)}
            </AdminDetailField>
          </dl>
        </>
      ) : null}
    </AdminDialogShell>
  );
}
