"use client";

import { useRef } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { handleDemandDialogDismissal } from "@/features/admin/ui/admin-dialog-dismissal";
import { DemandActionButton } from "@/features/admin/ui/admin-demand-ui";
import { useAdminDialogFocus } from "@/features/admin/ui/use-admin-dialog-focus";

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
  const dialogRef = useRef<HTMLDivElement>(null);

  useAdminDialogFocus({
    isOpen: demand !== null,
    dialogRef,
    initialFocusRef: cancelButtonRef,
    onClose: onCancel,
  });

  if (!demand) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 motion-safe:animate-fade-in"
      onMouseDown={(event) => {
        handleDemandDialogDismissal(
          "backdropMouseDown",
          event,
          dialogRef.current,
          document.activeElement,
          onCancel,
        );
      }}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={DELETE_DIALOG_TITLE_ID}
        aria-describedby={DELETE_DIALOG_DESCRIPTION_ID}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
      >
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
      </div>
    </div>
  );
}
