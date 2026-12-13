import { connection } from "next/server";
import { listAdminDemands } from "@/features/admin/server/admin-demands-store";
import { AdminDemandsView } from "@/features/admin/ui/admin-demands-view";
import { AdminPageHeader } from "@/features/admin/ui/admin-page-header";

export const instant = false;

export default async function AdminDemandsPage() {
  await connection();
  const demands = await listAdminDemands();

  return (
    <>
      <AdminPageHeader title="Demands" />
      <AdminDemandsView demands={demands} />
    </>
  );
}
