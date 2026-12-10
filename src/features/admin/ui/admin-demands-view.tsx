"use client";

import { useCallback, useState } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  closeDemandSelection,
  openDemandSelection,
} from "@/features/admin/lib/admin-demand-selection";
import type { AdminDemandStatusFilter } from "@/features/admin/lib/filter-demands";
import { AdminDemandDetailModal } from "@/features/admin/ui/admin-demand-detail-modal";
import { DEMAND_ACTION_NOOP } from "@/features/admin/ui/admin-demand-ui";
import { AdminDemandsFilterBar } from "@/features/admin/ui/admin-demands-filter-bar";
import { AdminDemandsList } from "@/features/admin/ui/admin-demands-list";

interface AdminDemandsViewProps {
  demands: readonly AdminDemand[];
}

const DEFAULT_DEMAND_STATUS_FILTER: AdminDemandStatusFilter = "all";

export function AdminDemandsView({ demands }: AdminDemandsViewProps) {
  const [selectedDemand, setSelectedDemand] = useState<AdminDemand | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatusFilter, setActiveStatusFilter] =
    useState<AdminDemandStatusFilter>(DEFAULT_DEMAND_STATUS_FILTER);

  const openDemandDetail = useCallback((demand: AdminDemand) => {
    setSelectedDemand(openDemandSelection(demand));
  }, []);

  const closeDemandDetail = useCallback(() => {
    setSelectedDemand(closeDemandSelection());
  }, []);

  return (
    <div className="space-y-6">
      <AdminDemandsFilterBar
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        activeStatusFilter={activeStatusFilter}
        onActiveStatusFilterChange={setActiveStatusFilter}
      />
      <AdminDemandsList
        demands={demands}
        onViewDemand={openDemandDetail}
        onApproveDemand={DEMAND_ACTION_NOOP}
        onRejectDemand={DEMAND_ACTION_NOOP}
        onCompleteDemand={DEMAND_ACTION_NOOP}
        onDeleteDemand={DEMAND_ACTION_NOOP}
      />
      <AdminDemandDetailModal
        demand={selectedDemand}
        onClose={closeDemandDetail}
        onApproveDemand={DEMAND_ACTION_NOOP}
        onRejectDemand={DEMAND_ACTION_NOOP}
        onCompleteDemand={DEMAND_ACTION_NOOP}
        onDeleteDemand={DEMAND_ACTION_NOOP}
      />
    </div>
  );
}
