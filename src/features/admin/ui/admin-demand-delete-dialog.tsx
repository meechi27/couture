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

const DELETE_DIALOG_TITLE_ID = "admin-demand-delete-title";
const DELETE_DIALOG_DESCRIPTION_ID = "admin-demand-delete-description";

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
      labelledBy={DELETE_DIALOG_TITLE_ID}
      describedBy={DELETE_DIALOG_DESCRIPTION_ID}
      onClose={onCancel}
      initialFocusRef={cancelButtonRef}
      panelClassName="max-w-md"
    >
      {demand ? (
        <>
          <h2
            id={DELETE_DIALOG_TITLE_ID}
            className="text-lg font-semibold text-neutral-950"
          >
            Delete demand
          </h2>
          <p
            id={DELETE_DIALOG_DESCRIPTION_ID}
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
