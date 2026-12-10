"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { CloseIcon } from "@/features/admin/ui/admin-icons";
import {
  DemandActionButton,
  DemandStatusBadge,
  formatDemandTimestamp,
  formatOptionalDemandFieldValue,
} from "@/features/admin/ui/admin-demand-ui";

interface AdminDemandDetailModalProps {
  demand: AdminDemand | null;
  onClose: () => void;
  onApproveDemand: (demand: AdminDemand) => void;
  onRejectDemand: (demand: AdminDemand) => void;
  onCompleteDemand: (demand: AdminDemand) => void;
  onDeleteDemand: (demand: AdminDemand) => void;
}

const DEMAND_DETAIL_MODAL_TITLE_ID = "admin-demand-detail-title";
const DEMAND_DETAIL_MODAL_DESCRIPTION_ID = "admin-demand-detail-description";
const DEMAND_DETAIL_MODAL_FOCUSABLE_SELECTOR =
  "a[href], button:not([disabled])";

type DemandDialogDismissalEventType = "keydown" | "backdropMouseDown";

interface DemandDialogDismissalEvent {
  key?: string;
  shiftKey?: boolean;
  target: EventTarget | null;
  currentTarget: EventTarget | null;
  preventDefault: () => void;
}

export function handleDemandDialogDismissal(
  eventType: DemandDialogDismissalEventType,
  dismissalEvent: DemandDialogDismissalEvent,
  dialogElement: HTMLElement | null,
  activeElement: Element | null,
  onClose: () => void,
): void {
  if (eventType === "backdropMouseDown") {
    if (dismissalEvent.target === dismissalEvent.currentTarget) {
      onClose();
    }
    return;
  }

  if (dismissalEvent.key === "Escape") {
    onClose();
    return;
  }

  if (dismissalEvent.key === "Tab") {
    keepFocusInsideDialog(dismissalEvent, dialogElement, activeElement);
  }
}

interface InertBackgroundElement {
  element: HTMLElement;
  wasInert: boolean;
}

function hideBackgroundFromAssistiveTechnology(
  dialogElement: HTMLElement | null,
): InertBackgroundElement[] {
  const inertBackgroundElements: InertBackgroundElement[] = [];

  let currentElement = dialogElement;
  while (currentElement && currentElement !== document.body) {
    const parentElement = currentElement.parentElement;
    if (!parentElement) {
      break;
    }

    for (const sibling of Array.from(parentElement.children)) {
      if (sibling !== currentElement && sibling instanceof HTMLElement) {
        inertBackgroundElements.push({
          element: sibling,
          wasInert: sibling.inert,
        });
        sibling.inert = true;
      }
    }

    currentElement = parentElement;
  }

  return inertBackgroundElements;
}

function restoreBackgroundAvailability(
  inertBackgroundElements: InertBackgroundElement[],
): void {
  for (const { element, wasInert } of inertBackgroundElements) {
    element.inert = wasInert;
  }
}

function keepFocusInsideDialog(
  dismissalEvent: Pick<
    DemandDialogDismissalEvent,
    "shiftKey" | "preventDefault"
  >,
  dialogElement: HTMLElement | null,
  activeElement: Element | null,
): void {
  const focusableElements = Array.from(
    dialogElement?.querySelectorAll<HTMLElement>(
      DEMAND_DETAIL_MODAL_FOCUSABLE_SELECTOR,
    ) ?? [],
  );

  if (focusableElements.length === 0) {
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!dialogElement?.contains(activeElement)) {
    dismissalEvent.preventDefault();
    if (dismissalEvent.shiftKey) {
      lastElement.focus();
    } else {
      firstElement.focus();
    }
    return;
  }

  if (dismissalEvent.shiftKey && activeElement === firstElement) {
    dismissalEvent.preventDefault();
    lastElement.focus();
  } else if (!dismissalEvent.shiftKey && activeElement === lastElement) {
    dismissalEvent.preventDefault();
    firstElement.focus();
  }
}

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
  onApproveDemand,
  onRejectDemand,
  onCompleteDemand,
  onDeleteDemand,
}: AdminDemandDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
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

    const inertBackgroundElements = hideBackgroundFromAssistiveTechnology(
      dialogRef.current,
    );

    function handleKeyDown(event: KeyboardEvent) {
      handleDemandDialogDismissal(
        "keydown",
        event,
        dialogRef.current,
        document.activeElement,
        onClose,
      );
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreBackgroundAvailability(inertBackgroundElements);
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
        handleDemandDialogDismissal(
          "backdropMouseDown",
          event,
          dialogRef.current,
          document.activeElement,
          onClose,
        );
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={DEMAND_DETAIL_MODAL_TITLE_ID}
        aria-describedby={DEMAND_DETAIL_MODAL_DESCRIPTION_ID}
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
            <p id={DEMAND_DETAIL_MODAL_DESCRIPTION_ID} className="sr-only">
              Demand {demand.id} from {demand.customerName} for{" "}
              {demand.productName}.
            </p>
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
            {formatOptionalDemandFieldValue(demand.measurements)}
          </DemandDetailField>
          <DemandDetailField label="Notes">
            {formatOptionalDemandFieldValue(demand.notes)}
          </DemandDetailField>
          <DemandDetailField label="Status">
            <DemandStatusBadge status={demand.status} />
          </DemandDetailField>
          <DemandDetailField label="Created">
            {formatDemandTimestamp(demand.createdAt)}
          </DemandDetailField>
        </dl>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-200 pt-4">
          <DemandActionButton
            label="Approve"
            onClick={() => onApproveDemand(demand)}
          />
          <DemandActionButton
            label="Reject"
            onClick={() => onRejectDemand(demand)}
          />
          <DemandActionButton
            label="Complete"
            onClick={() => onCompleteDemand(demand)}
          />
          <DemandActionButton
            label="Delete"
            onClick={() => onDeleteDemand(demand)}
          />
        </div>
      </div>
    </div>
  );
}
