import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";
import { AdminProductsView } from "@/features/admin/ui/admin-products-view";
import { mockProducts } from "@/features/products/mock-products";

export default function AdminProductsPage() {
  return (
    <>
      <AdminPageHeader title="Products" />
      <AdminProductsView products={mockProducts} />
    </>
  );
}
