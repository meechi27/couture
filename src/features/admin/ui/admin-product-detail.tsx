import { formatPrice } from "@/features/admin/lib/format-price";
import type { Product } from "@/features/products/product.types";

interface AdminProductDetailProps {
  product: Product;
}

export function AdminProductDetail({ product }: AdminProductDetailProps) {
  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-4 sm:p-6">
      <h1 className="break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
        {product.name}
      </h1>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-medium text-neutral-500">Category</dt>
          <dd className="mt-1 break-words text-neutral-900">
            {product.category}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-neutral-500">Price</dt>
          <dd className="mt-1 font-medium text-neutral-900">
            {formatPrice(product.price)}
          </dd>
        </div>
      </dl>
    </article>
  );
}
