import { AdminProductsList } from "@/features/admin/ui/admin-products-list";
import { mockProducts } from "@/features/products/mock-products";

export default function AdminProductsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-8">Products</h1>
      <AdminProductsList products={mockProducts} />
    </div>
  );
}
