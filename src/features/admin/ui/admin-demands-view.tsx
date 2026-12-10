"use client";

import { useCallback, useState } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  closeDemandSelection,
  openDemandSelection,
} from "@/features/admin/lib/admin-demand-selection";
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

  const openDemandDetail = useCallback((demand: AdminDemand) => {
    setSelectedDemand(openDemandSelection(demand));
  }, []);

  const closeDemandDetail = useCallback(() => {
    setSelectedDemand(closeDemandSelection());
  }, []);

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
