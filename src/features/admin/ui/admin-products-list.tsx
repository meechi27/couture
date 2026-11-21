import Link from "next/link";
import { formatPrice } from "@/features/admin/lib/format-price";
import type { Product } from "@/features/products/product.types";

interface AdminProductsListProps {
  products: Product[];
}

export function AdminProductsList({ products }: AdminProductsListProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200">
      <table className="w-full table-fixed text-left text-sm md:table-auto">
        <thead className="bg-neutral-50">
          <tr>
            <th
              scope="col"
              className="w-[45%] px-2 py-3 font-semibold text-neutral-900 sm:px-4 md:w-auto"
            >
              Name
            </th>
            <th
              scope="col"
              className="w-[35%] px-2 py-3 font-semibold text-neutral-900 sm:px-4 md:w-auto"
            >
              Category
            </th>
            <th
              scope="col"
              className="w-[20%] px-2 py-3 font-semibold text-neutral-900 sm:px-4 md:w-auto"
            >
              Price
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 bg-white">
          {products.map((product) => (
            <tr key={product.id}>
              <td className="break-words px-2 py-3 sm:px-4">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="font-medium text-neutral-950 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                >
                  {product.name}
                </Link>
              </td>
              <td className="break-words px-2 py-3 text-neutral-600 sm:px-4">
                {product.category}
              </td>
              <td className="whitespace-nowrap px-2 py-3 text-neutral-900 sm:px-4">
                {formatPrice(product.price)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
