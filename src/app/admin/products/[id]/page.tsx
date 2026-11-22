import { notFound } from "next/navigation";
import { AdminProductDetail } from "@/features/admin/ui/admin-product-detail";
import { mockProducts } from "@/features/products/mock-products";

interface AdminProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return mockProducts.map((product) => ({ id: product.id }));
}

export default async function AdminProductDetailPage({
  params,
}: AdminProductDetailPageProps) {
  const { id } = await params;
  const product = mockProducts.find((product) => product.id === id);

  if (!product) {
    notFound();
  }

  return <AdminProductDetail product={product} />;
}
