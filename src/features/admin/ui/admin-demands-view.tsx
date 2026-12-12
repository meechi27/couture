"use client";

import { useCallback, useState, useTransition } from "react";
import {
  deleteDemandAction,
  updateDemandStatusAction,
} from "@/features/admin/actions/manage-demands";
import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";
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
const UNEXPECTED_ACTION_ERROR =
  "Unable to complete the action. Please try again.";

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
  const [actionError, setActionError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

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

  const runStatusUpdate = useCallback(
    (demand: AdminDemand, status: AdminDemandStatus) => {
      setActionError(null);
      startTransition(async () => {
        try {
          const result = await updateDemandStatusAction(demand.id, status);

          if (!result.ok) {
            setActionError(result.error);
            return;
          }

          setDemands((currentDemands) =>
            updateDemandStatus(currentDemands, demand.id, status),
          );
        } catch {
          setActionError(UNEXPECTED_ACTION_ERROR);
        }
      });
    },
    [],
  );

  const approveDemand = useCallback(
    (demand: AdminDemand) => {
      runStatusUpdate(demand, "approved");
    },
    [runStatusUpdate],
  );

  const rejectDemand = useCallback(
    (demand: AdminDemand) => {
      runStatusUpdate(demand, "rejected");
    },
    [runStatusUpdate],
  );

  const completeDemand = useCallback(
    (demand: AdminDemand) => {
      runStatusUpdate(demand, "completed");
    },
    [runStatusUpdate],
  );

  const cancelDemandDeletion = useCallback(() => {
    setPendingDeleteDemand(null);
  }, []);

  const confirmDemandDeletion = useCallback((demand: AdminDemand) => {
    setActionError(null);
    startTransition(async () => {
      try {
        const result = await deleteDemandAction(demand.id);

        if (!result.ok) {
          setPendingDeleteDemand(null);
          setActionError(result.error);
          return;
        }

        setDemands((currentDemands) => removeDemand(currentDemands, demand.id));
        setPendingDeleteDemand(null);
        setSelectedDemandId((currentDemandId) =>
          currentDemandId === demand.id ? null : currentDemandId,
        );
      } catch {
        setPendingDeleteDemand(null);
        setActionError(UNEXPECTED_ACTION_ERROR);
      }
    });
  }, []);

  return (
    <div className="space-y-6">
      <AdminDemandsFilterBar
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        activeStatusFilter={activeStatusFilter}
        onActiveStatusFilterChange={setActiveStatusFilter}
      />
      {actionError ? (
        <div
          role="alert"
          className="flex items-center justify-between gap-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <span>{actionError}</span>
          <button
            type="button"
            onClick={() => setActionError(null)}
            aria-label="Dismiss error"
            className="rounded-md px-2 py-1 text-xs font-medium text-rose-900 hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-950"
          >
            Dismiss
          </button>
        </div>
      ) : null}
      <AdminDemandsList
        demands={filteredDemands}
        isPending={isPending}
        onViewDemand={openDemandDetail}
        onApproveDemand={approveDemand}
        onRejectDemand={rejectDemand}
        onCompleteDemand={completeDemand}
        onDeleteDemand={setPendingDeleteDemand}
      />
      <AdminDemandDetailModal
        demand={selectedDemand}
        isPending={isPending}
        onClose={closeDemandDetail}
        onApproveDemand={approveDemand}
        onRejectDemand={rejectDemand}
        onCompleteDemand={completeDemand}
        onDeleteDemand={setPendingDeleteDemand}
      />
      <AdminDemandDeleteDialog
        demand={pendingDeleteDemand}
        isPending={isPending}
        onConfirm={confirmDemandDeletion}
        onCancel={cancelDemandDeletion}
      />
    </div>
  );
}
