import Link from "next/link";

export default function AdminProductNotFound() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-4">
        Product not found
      </h1>
      <p className="text-neutral-600">
        The product you are looking for does not exist.
      </p>
      <Link
        href="/admin/products"
        className="mt-6 inline-flex min-h-11 items-center rounded-md bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
      >
        Back to products
      </Link>
    </div>
  );
}
