"use client";

import { useRef } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { AdminDetailField } from "@/features/admin/ui/admin-detail-field";
import { AdminDialogCloseButton } from "@/features/admin/ui/admin-dialog-close-button";
import { AdminDialogShell } from "@/features/admin/ui/admin-dialog-shell";
import {
  DemandActionButton,
  DemandStatusBadge,
  formatDemandTimestamp,
  formatOptionalDemandFieldValue,
} from "@/features/admin/ui/admin-demand-ui";

interface AdminDemandDetailModalProps {
  demand: AdminDemand | null;
  isPending?: boolean;
  onClose: () => void;
  onApproveDemand: (demand: AdminDemand) => void;
  onRejectDemand: (demand: AdminDemand) => void;
  onCompleteDemand: (demand: AdminDemand) => void;
  onDeleteDemand: (demand: AdminDemand) => void;
}

const DEMAND_DETAIL_MODAL_TITLE_ID = "admin-demand-detail-title";
const DEMAND_DETAIL_MODAL_DESCRIPTION_ID = "admin-demand-detail-description";

export function AdminDemandDetailModal({
  demand,
  isPending = false,
  onClose,
  onApproveDemand,
  onRejectDemand,
  onCompleteDemand,
  onDeleteDemand,
}: AdminDemandDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <AdminDialogShell
      isOpen={demand !== null}
      role="dialog"
      labelledBy={DEMAND_DETAIL_MODAL_TITLE_ID}
      describedBy={DEMAND_DETAIL_MODAL_DESCRIPTION_ID}
      onClose={onClose}
      initialFocusRef={closeButtonRef}
      panelClassName="max-h-full max-w-lg overflow-y-auto"
    >
      {demand ? (
        <>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2
                id={DEMAND_DETAIL_MODAL_TITLE_ID}
                className="text-lg font-semibold text-neutral-950"
              >
                Demand details
              </h2>
              <p id={DEMAND_DETAIL_MODAL_DESCRIPTION_ID} className="sr-only">
                Demand {demand.id} from {demand.customerName} for{" "}
                {demand.productName}.
              </p>
              <p className="mt-1 text-sm text-neutral-500">{demand.id}</p>
            </div>
            <AdminDialogCloseButton
              ref={closeButtonRef}
              ariaLabel="Close demand details"
              onClick={onClose}
            />
          </div>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <AdminDetailField label="Customer">
              {demand.customerName}
            </AdminDetailField>
            <AdminDetailField label="Phone">{demand.phone}</AdminDetailField>
            <AdminDetailField label="Product">
              <span className="font-medium text-neutral-950">
                {demand.productName}
              </span>
              <span className="mt-1 block text-xs text-neutral-500">
                {demand.productId
                  ? `Product ID: ${demand.productId}`
                  : "Product removed"}
              </span>
            </AdminDetailField>
            <AdminDetailField label="Size">{demand.size}</AdminDetailField>
            <AdminDetailField label="Measurements">
              {formatOptionalDemandFieldValue(demand.measurements)}
            </AdminDetailField>
            <AdminDetailField label="Notes">
              {formatOptionalDemandFieldValue(demand.notes)}
            </AdminDetailField>
            <AdminDetailField label="Status">
              <DemandStatusBadge status={demand.status} />
            </AdminDetailField>
            <AdminDetailField label="Created">
              {formatDemandTimestamp(demand.createdAt)}
            </AdminDetailField>
          </dl>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200 pt-4">
            <DemandActionButton
              label="Approve"
              disabled={isPending}
              onClick={() => onApproveDemand(demand)}
            />
            <DemandActionButton
              label="Reject"
              disabled={isPending}
              onClick={() => onRejectDemand(demand)}
            />
            <DemandActionButton
              label="Complete"
              disabled={isPending}
              onClick={() => onCompleteDemand(demand)}
            />
            <DemandActionButton
              label="Delete"
              disabled={isPending}
              onClick={() => onDeleteDemand(demand)}
            />
          </div>
        </>
      ) : null}
    </AdminDialogShell>
  );
}
