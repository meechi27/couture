"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { CloseIcon } from "@/features/admin/ui/admin-icons";
import {
  DEMAND_ACTION_NOOP,
  DemandActionButton,
  DemandStatusBadge,
  formatDemandTimestamp,
} from "@/features/admin/ui/admin-demands-list";

interface AdminDemandDetailModalProps {
  demand: AdminDemand | null;
  onClose: () => void;
}

const DEMAND_DETAIL_MODAL_TITLE_ID = "admin-demand-detail-title";
const DEMAND_FIELD_EMPTY_VALUE = "Not provided";

function DemandDetailField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-sm font-medium text-neutral-500">{label}</dt>
      <dd className="mt-1 break-words text-neutral-900">{children}</dd>
    </div>
  );
}

export function AdminDemandDetailModal({
  demand,
  onClose,
}: AdminDemandDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!demand) {
      return;
    }

    previouslyFocusedElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocusedElementRef.current?.focus();
    };
  }, [demand, onClose]);

  if (!demand) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 motion-safe:animate-fade-in"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={DEMAND_DETAIL_MODAL_TITLE_ID}
        className="max-h-full w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2
              id={DEMAND_DETAIL_MODAL_TITLE_ID}
              className="text-lg font-semibold text-neutral-950"
            >
              Demand details
            </h2>
            <p className="mt-1 text-sm text-neutral-500">{demand.id}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close demand details"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
          >
            <CloseIcon />
          </button>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <DemandDetailField label="Customer">
            {demand.customerName}
          </DemandDetailField>
          <DemandDetailField label="Phone">{demand.phone}</DemandDetailField>
          <DemandDetailField label="Product">
            <span className="font-medium text-neutral-950">
              {demand.productName}
            </span>
            <span className="mt-1 block text-xs text-neutral-500">
              Product ID: {demand.productId}
            </span>
          </DemandDetailField>
          <DemandDetailField label="Size">{demand.size}</DemandDetailField>
          <DemandDetailField label="Measurements">
            {demand.measurements ?? DEMAND_FIELD_EMPTY_VALUE}
          </DemandDetailField>
          <DemandDetailField label="Notes">
            {demand.notes ?? DEMAND_FIELD_EMPTY_VALUE}
          </DemandDetailField>
          <DemandDetailField label="Status">
            <DemandStatusBadge status={demand.status} />
          </DemandDetailField>
          <DemandDetailField label="Created">
            {formatDemandTimestamp(demand.createdAt)}
          </DemandDetailField>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200 pt-4">
          <DemandActionButton label="Approve" onClick={DEMAND_ACTION_NOOP} />
          <DemandActionButton label="Reject" onClick={DEMAND_ACTION_NOOP} />
          <DemandActionButton label="Complete" onClick={DEMAND_ACTION_NOOP} />
          <DemandActionButton label="Delete" onClick={DEMAND_ACTION_NOOP} />
        </div>
      </div>
    </div>
  );
}
