import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";
import { AdminDemandsView } from "@/features/admin/ui/admin-demands-view";
import { mockDemands } from "@/features/admin/mock-demands";

export default function AdminDemandsPage() {
  return (
    <>
      <AdminPageHeader title="Demands" />
      <AdminDemandsView demands={mockDemands} />
    </>
  );
}
