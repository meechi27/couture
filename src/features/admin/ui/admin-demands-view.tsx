"use client";

import { useState } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { AdminDemandDetailModal } from "@/features/admin/ui/admin-demand-detail-modal";
import { AdminDemandsFilterBar } from "@/features/admin/ui/admin-demands-filter-bar";
import { AdminDemandsList } from "@/features/admin/ui/admin-demands-list";

interface AdminDemandsViewProps {
  demands: readonly AdminDemand[];
}

export function AdminDemandsView({ demands }: AdminDemandsViewProps) {
  const [selectedDemand, setSelectedDemand] = useState<AdminDemand | null>(
    null,
  );

  function openDemandDetail(demand: AdminDemand) {
    setSelectedDemand(demand);
  }

  function closeDemandDetail() {
    setSelectedDemand(null);
  }

  return (
    <div className="space-y-6">
      <AdminDemandsFilterBar />
      <AdminDemandsList demands={demands} onViewDemand={openDemandDetail} />
      <AdminDemandDetailModal
        demand={selectedDemand}
        onClose={closeDemandDetail}
      />
    </div>
  );
}
