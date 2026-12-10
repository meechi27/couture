"use client";

import { useCallback, useState } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  removeDemand,
  updateDemandStatus,
} from "@/features/admin/lib/admin-demand-mutations";
import {
  filterDemands,
  type AdminDemandStatusFilter,
} from "@/features/admin/lib/filter-demands";
import { AdminDemandDeleteDialog } from "@/features/admin/ui/admin-demand-delete-dialog";
import { AdminDemandDetailModal } from "@/features/admin/ui/admin-demand-detail-modal";
import { AdminDemandsFilterBar } from "@/features/admin/ui/admin-demands-filter-bar";
import { AdminDemandsList } from "@/features/admin/ui/admin-demands-list";

interface AdminDemandsViewProps {
  demands: readonly AdminDemand[];
}

const DEFAULT_DEMAND_STATUS_FILTER: AdminDemandStatusFilter = "all";

export function AdminDemandsView({
  demands: initialDemands,
}: AdminDemandsViewProps) {
  const [demands, setDemands] = useState<AdminDemand[]>(() => [
    ...initialDemands,
  ]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatusFilter, setActiveStatusFilter] =
    useState<AdminDemandStatusFilter>(DEFAULT_DEMAND_STATUS_FILTER);
  const [selectedDemandId, setSelectedDemandId] = useState<string | null>(null);
  const [pendingDeleteDemand, setPendingDeleteDemand] =
    useState<AdminDemand | null>(null);

  const filteredDemands = filterDemands(
    demands,
    searchQuery,
    activeStatusFilter,
  );
  const selectedDemand =
    demands.find((demand) => demand.id === selectedDemandId) ?? null;

  const openDemandDetail = useCallback((demand: AdminDemand) => {
    setSelectedDemandId(demand.id);
  }, []);

  const closeDemandDetail = useCallback(() => {
    setSelectedDemandId(null);
  }, []);

  const approveDemand = useCallback((demand: AdminDemand) => {
    setDemands((currentDemands) =>
      updateDemandStatus(currentDemands, demand.id, "approved"),
    );
  }, []);

  const rejectDemand = useCallback((demand: AdminDemand) => {
    setDemands((currentDemands) =>
      updateDemandStatus(currentDemands, demand.id, "rejected"),
    );
  }, []);

  const completeDemand = useCallback((demand: AdminDemand) => {
    setDemands((currentDemands) =>
      updateDemandStatus(currentDemands, demand.id, "completed"),
    );
  }, []);

  const cancelDemandDeletion = useCallback(() => {
    setPendingDeleteDemand(null);
  }, []);

  const confirmDemandDeletion = useCallback((demand: AdminDemand) => {
    setDemands((currentDemands) => removeDemand(currentDemands, demand.id));
    setPendingDeleteDemand(null);
    setSelectedDemandId((currentDemandId) =>
      currentDemandId === demand.id ? null : currentDemandId,
    );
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
        demands={filteredDemands}
        onViewDemand={openDemandDetail}
        onApproveDemand={approveDemand}
        onRejectDemand={rejectDemand}
        onCompleteDemand={completeDemand}
        onDeleteDemand={setPendingDeleteDemand}
      />
      <AdminDemandDetailModal
        demand={selectedDemand}
        onClose={closeDemandDetail}
        onApproveDemand={approveDemand}
        onRejectDemand={rejectDemand}
        onCompleteDemand={completeDemand}
        onDeleteDemand={setPendingDeleteDemand}
      />
      <AdminDemandDeleteDialog
        demand={pendingDeleteDemand}
        onConfirm={confirmDemandDeletion}
        onCancel={cancelDemandDeletion}
      />
    </div>
  );
}
