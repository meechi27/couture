import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";
import { AdminProductsList } from "@/features/admin/ui/admin-products-list";
import { mockProducts } from "@/features/products/mock-products";

export default function AdminProductsPage() {
  return (
    <>
      <AdminPageHeader title="Products" />
      <AdminProductsList products={mockProducts} />
    </>
  );
}
