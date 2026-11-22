import { notFound } from "next/navigation";
import { AdminProductDetail } from "@/features/admin/ui/admin-product-detail";
import { findProduct } from "@/features/products/lib/find-product";
import { mockProducts } from "@/features/products/mock-products";

export function generateStaticParams() {
  return mockProducts.map((product) => ({ id: product.id }));
}

export default async function AdminProductDetailPage({
  params,
}: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const product = findProduct(id);

  if (!product) {
    notFound();
  }

  return <AdminProductDetail product={product} />;
}
