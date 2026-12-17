import { notFound } from "next/navigation";
import { connection } from "next/server";
import {
  findAdminProductById,
  listAdminProducts,
} from "@/features/admin/server/admin-products-store";
import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";
import { AdminProductsView } from "@/features/admin/ui/admin-products-view";

export const instant = false;

export default async function AdminProductDetailPage({
  params,
}: PageProps<"/admin/products/[id]">) {
  await connection();
  const { id } = await params;
  const selectedProduct = await findAdminProductById(id);

  if (!selectedProduct) {
    notFound();
  }

  const products = await listAdminProducts();

  return (
    <>
      <AdminPageHeader title="Products" />
      <AdminProductsView
        products={products}
        initialSelectedProduct={selectedProduct}
      />
    </>
  );
}
