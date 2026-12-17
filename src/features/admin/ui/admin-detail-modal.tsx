"use client";

import { useRef, type ReactNode } from "react";
import { AdminDialogShell } from "@/features/admin/ui/admin-dialog-shell";
import { CloseIcon } from "@/features/admin/ui/admin-icons";

export interface AdminDetailModalField {
  label: string;
  value: ReactNode;
}

interface AdminDetailModalProps {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  description: string;
  closeLabel: string;
  fields: readonly AdminDetailModalField[];
  footer?: ReactNode;
  onClose: () => void;
}

export function AdminDetailModal({
  isOpen,
  title,
  subtitle,
  description,
  closeLabel,
  fields,
  footer,
  onClose,
}: AdminDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <AdminDialogShell
      isOpen={isOpen}
      role="dialog"
      labelledBy="admin-detail-modal-title"
      describedBy="admin-detail-modal-description"
      onClose={onClose}
      initialFocusRef={closeButtonRef}
      panelClassName="max-h-full max-w-lg overflow-y-auto"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2
            id="admin-detail-modal-title"
            className="text-lg font-semibold text-neutral-950"
          >
            {title}
          </h2>
          <p id="admin-detail-modal-description" className="sr-only">
            {description}
          </p>
          {subtitle ? (
            <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>
          ) : null}
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
        >
          <CloseIcon />
        </button>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label} className="min-w-0">
            <dt className="text-sm font-medium text-neutral-500">
              {field.label}
            </dt>
            <dd className="mt-1 break-words text-neutral-900">{field.value}</dd>
          </div>
        ))}
      </dl>

      {footer ? (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200 pt-4">
          {footer}
        </div>
      ) : null}
    </AdminDialogShell>
  );
}
