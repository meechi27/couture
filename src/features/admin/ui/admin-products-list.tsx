import { formatPrice } from "@/shared/lib/format-price";
import type { Product } from "@/features/products/product.types";

interface AdminProductsListProps {
  products: readonly Product[];
  onViewProduct: (product: Product) => void;
}

export function isAdminProductsListEmpty(
  products: readonly Product[],
): boolean {
  return products.length === 0;
}

export function AdminProductsList({
  products,
  onViewProduct,
}: AdminProductsListProps) {
  if (isAdminProductsListEmpty(products)) {
    return (
      <section className="rounded-lg border border-neutral-200 bg-white px-6 py-12 text-center">
        <h2 className="font-semibold text-neutral-950">No products found</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Products will appear here once they are available.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Product list" className="space-y-3">
      <div
        aria-hidden="true"
        className="hidden grid-cols-[minmax(14rem,2fr)_minmax(8rem,1fr)_8rem_7rem] items-center gap-4 px-4 py-2 text-xs font-medium text-neutral-500 md:grid"
      >
        <span>Product</span>
        <span>Category</span>
        <span>Price</span>
        <span className="text-right">Action</span>
      </div>

      <div className="grid gap-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="grid gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm md:grid-cols-[minmax(14rem,2fr)_minmax(8rem,1fr)_8rem_7rem] md:items-center"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-neutral-50 text-sm font-semibold text-neutral-500"
              >
                {product.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h2 className="break-words font-semibold text-neutral-950">
                  {product.name}
                </h2>
                <p className="mt-1 text-xs text-neutral-500 md:hidden">
                  {product.category}
                </p>
              </div>
            </div>

            <p className="hidden text-sm text-neutral-600 md:block">
              {product.category}
            </p>

            <p className="text-sm font-semibold text-neutral-950">
              {formatPrice(product.price)}
            </p>

            <button
              type="button"
              onClick={() => onViewProduct(product)}
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-neutral-300 px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 md:justify-self-end"
            >
              View
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
