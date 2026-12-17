import { connection } from "next/server";
import { listAdminProducts } from "@/features/admin/server/admin-products-store";
import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";
import { AdminProductsView } from "@/features/admin/ui/admin-products-view";

export const instant = false;

export default async function AdminProductsPage() {
  await connection();
  const products = await listAdminProducts();

  return (
    <>
      <AdminPageHeader title="Products" />
      <AdminProductsView products={products} />
    </>
  );
}
