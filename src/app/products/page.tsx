import Link from "next/link";
import { mockProducts } from "@/features/products/mock-products";
import { filterProducts } from "@/features/products/lib/filter-products";
import {
  paginateProducts,
  PRODUCTS_PAGE_SIZE,
} from "@/features/products/lib/paginate-products";
import { buildProductsHref } from "@/features/products/lib/build-products-href";
import { SearchForm } from "@/features/products/ui/search-form";
import { formatPrice } from "@/shared/lib/format-price";

export const instant = false;

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string | string[];
    page?: string | string[];
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const rawSearch = Array.isArray(resolvedParams.search)
    ? resolvedParams.search[0]
    : resolvedParams.search;
  const search = rawSearch ? rawSearch.trim().slice(0, 30) : "";

  const pageParam = Array.isArray(resolvedParams.page)
    ? resolvedParams.page[0]
    : resolvedParams.page;

  const rawPage = Number(pageParam);

  const isValidPage =
    Number.isFinite(rawPage) && Number.isInteger(rawPage) && rawPage > 0;
  const page = isValidPage ? rawPage : 1;

  const searchedProducts = filterProducts(mockProducts, search);
  const totalPages = Math.ceil(searchedProducts.length / PRODUCTS_PAGE_SIZE);
  const paginatedProducts = paginateProducts(searchedProducts, page);

  const hasNext = page < totalPages;
  const hasPrev = page > 1;

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Products</h1>

      <SearchForm defaultValue={search} />

      {searchedProducts.length === 0 ? (
        <section className="text-center py-16">
          <h2 className="text-xl font-semibold text-neutral-900">
            No products found
          </h2>
          <p className="mt-2 text-neutral-500">Try a different search term.</p>
        </section>
      ) : paginatedProducts.length === 0 ? (
        <section className="text-center py-16">
          <h2 className="text-xl font-semibold text-neutral-900">
            Page {page} does not exist
          </h2>
          <p className="mt-2 text-neutral-500">
            {totalPages === 1
              ? "There is only 1 page available."
              : `There are only ${totalPages} pages available.`}
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href={buildProductsHref(1, search)}
              className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-neutral-100"
            >
              Go to page 1
            </Link>
            {totalPages > 1 && (
              <Link
                href={buildProductsHref(totalPages, search)}
                className="px-4 py-2 bg-neutral-900 text-white rounded-md text-sm font-medium hover:bg-neutral-800"
              >
                Go to last page (Page {totalPages})
              </Link>
            )}
          </div>
        </section>
      ) : (
        <>
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <article
                key={product.id}
                className="border rounded-lg p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square bg-neutral-200 rounded-md mb-4" />
                  <h2 className="font-semibold text-lg">{product.name}</h2>
                  <p className="text-sm text-neutral-500">{product.category}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-medium text-neutral-900">
                    {formatPrice(product.price)}
                  </p>
                  <Link
                    href={`/products/${product.id}`}
                    className="inline-flex items-center justify-center rounded-md bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </section>

          <nav className="flex justify-center items-center gap-4 mt-10">
            {hasPrev ? (
              <Link
                href={buildProductsHref(page - 1, search)}
                className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-neutral-100"
              >
                ← Previous
              </Link>
            ) : (
              <span className="px-4 py-2 border rounded-md text-sm font-medium text-neutral-300 cursor-not-allowed">
                ← Previous
              </span>
            )}

            <span className="text-sm text-neutral-600">Page {page}</span>

            {hasNext ? (
              <Link
                href={buildProductsHref(page + 1, search)}
                className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-neutral-100"
              >
                Next →
              </Link>
            ) : (
              <span className="px-4 py-2 border rounded-md text-sm font-medium text-neutral-300 cursor-not-allowed">
                Next →
              </span>
            )}
          </nav>
        </>
      )}
    </main>
  );
}
