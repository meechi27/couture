import type { Ref } from "react";
import type { AdminDemandStatus } from "@/features/admin/admin-demand.types";

export const DEMAND_STATUS_LABELS: Record<AdminDemandStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  completed: "Completed",
};

const DEMAND_STATUS_BADGE_CLASSES: Record<AdminDemandStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rejected: "border-rose-200 bg-rose-50 text-rose-700",
  completed: "border-neutral-200 bg-neutral-100 text-neutral-700",
};

const DEMAND_TIMESTAMP_LOCALE = "en-GB";
const DEMAND_TIMESTAMP_TIME_ZONE = "UTC";

// The fixed locale and UTC time zone keep timestamp text identical for every
// admin. This is deliberate.
const DEMAND_TIMESTAMP_FORMATTER = new Intl.DateTimeFormat(
  DEMAND_TIMESTAMP_LOCALE,
  {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: DEMAND_TIMESTAMP_TIME_ZONE,
  },
);

export const DEMAND_ACTION_NOOP = () => undefined;

const DEMAND_FIELD_EMPTY_VALUE = "Not provided";
const DEMAND_TIMESTAMP_FALLBACK_VALUE = "Invalid date";

export function formatOptionalDemandFieldValue(
  value: string | undefined,
): string {
  if (value && value.trim().length > 0) {
    return value;
  }

  return DEMAND_FIELD_EMPTY_VALUE;
}

export function formatDemandTimestamp(createdAt: string): string {
  const parsedDate = new Date(createdAt);

  if (Number.isNaN(parsedDate.getTime())) {
    return DEMAND_TIMESTAMP_FALLBACK_VALUE;
  }

  return DEMAND_TIMESTAMP_FORMATTER.format(parsedDate);
}

export function DemandStatusBadge({ status }: { status: AdminDemandStatus }) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-medium ${DEMAND_STATUS_BADGE_CLASSES[status]}`}
    >
      {DEMAND_STATUS_LABELS[status]}
    </span>
  );
}

export function DemandActionButton({
  label,
  onClick,
  disabled = false,
  ref,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  ref?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex min-h-9 items-center justify-center rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {label}
    </button>
  );
}
