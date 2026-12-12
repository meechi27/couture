import { listAdminDemands } from "@/features/admin/server/admin-demands-store";
import { AdminDemandsView } from "@/features/admin/ui/admin-demands-view";
import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";

export const dynamic = "force-dynamic";

export default function AdminDemandsPage() {
  const demands = listAdminDemands();

  return (
    <>
      <AdminPageHeader title="Demands" />
      <AdminDemandsView demands={demands} />
    </>
  );
}
