"use client";

import { useRef } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { AdminDialogShell } from "@/features/admin/ui/admin-dialog-shell";
import { DemandActionButton } from "@/features/admin/ui/admin-demand-ui";

interface AdminDemandDeleteDialogProps {
  demand: AdminDemand | null;
  isPending?: boolean;
  onConfirm: (demand: AdminDemand) => void;
  onCancel: () => void;
}

export function AdminDemandDeleteDialog({
  demand,
  isPending = false,
  onConfirm,
  onCancel,
}: AdminDemandDeleteDialogProps) {
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <AdminDialogShell
      isOpen={demand !== null}
      role="alertdialog"
      labelledBy="admin-demand-delete-title"
      describedBy="admin-demand-delete-description"
      onClose={onCancel}
      initialFocusRef={cancelButtonRef}
      panelClassName="max-w-md"
    >
      {demand ? (
        <>
          <h2
            id="admin-demand-delete-title"
            className="text-lg font-semibold text-neutral-950"
          >
            Delete demand
          </h2>
          <p
            id="admin-demand-delete-description"
            className="mt-2 text-sm text-neutral-600"
          >
            Delete demand {demand.id} from {demand.customerName}? This action
            cannot be undone.
          </p>

          <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-neutral-200 pt-4">
            <DemandActionButton
              ref={cancelButtonRef}
              label="Cancel"
              disabled={isPending}
              onClick={onCancel}
            />
            <DemandActionButton
              label="Confirm Delete"
              disabled={isPending}
              onClick={() => onConfirm(demand)}
            />
          </div>
        </>
      ) : null}
    </AdminDialogShell>
  );
}
