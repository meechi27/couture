import type { ReactNode } from "react";
import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";

interface AdminDemandsListProps {
  demands: readonly AdminDemand[];
  onViewDemand: (demand: AdminDemand) => void;
}

const DEMAND_LIST_GRID_CLASSES =
  "xl:grid-cols-[minmax(11rem,1.4fr)_minmax(11rem,1.4fr)_7rem_10rem_minmax(13rem,auto)]";

const DEMAND_STATUS_BADGE_CLASSES: Record<AdminDemandStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  rejected: "border-rose-200 bg-rose-50 text-rose-700",
  completed: "border-neutral-200 bg-neutral-100 text-neutral-700",
};

const DEMAND_TIMESTAMP_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export const DEMAND_ACTION_NOOP = () => undefined;

export function isAdminDemandsListEmpty(
  demands: readonly AdminDemand[],
): boolean {
  return demands.length === 0;
}

function formatDemandStatusLabel(status: AdminDemandStatus): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function formatDemandTimestamp(createdAt: string): string {
  return DEMAND_TIMESTAMP_FORMATTER.format(new Date(createdAt));
}

function DemandField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-medium text-neutral-500 xl:hidden">{label}</p>
      <div className="mt-1 break-words text-sm text-neutral-900 xl:mt-0">
        {children}
      </div>
    </div>
  );
}

export function DemandStatusBadge({ status }: { status: AdminDemandStatus }) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-medium ${DEMAND_STATUS_BADGE_CLASSES[status]}`}
    >
      {formatDemandStatusLabel(status)}
    </span>
  );
}

export function DemandActionButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-9 items-center justify-center rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
    >
      {label}
    </button>
  );
}

export function AdminDemandsList({
  demands,
  onViewDemand,
}: AdminDemandsListProps) {
  if (isAdminDemandsListEmpty(demands)) {
    return (
      <section className="rounded-lg border border-neutral-200 bg-white px-6 py-12 text-center">
        <h2 className="font-semibold text-neutral-950">No demands found</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Demands will appear here once customers submit them.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="Demand list" className="space-y-3">
      <div
        aria-hidden="true"
        className={`hidden items-center gap-4 px-4 py-2 text-xs font-medium text-neutral-500 xl:grid ${DEMAND_LIST_GRID_CLASSES}`}
      >
        <span>Customer</span>
        <span>Product</span>
        <span>Status</span>
        <span>Created</span>
        <span className="text-right">Actions</span>
      </div>

      <div className="grid gap-3">
        {demands.map((demand) => (
          <article
            key={demand.id}
            className={`grid gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm xl:items-center ${DEMAND_LIST_GRID_CLASSES}`}
          >
            <DemandField label="Customer">
              <span className="font-semibold text-neutral-950">
                {demand.customerName}
              </span>
              <span className="mt-1 block text-xs text-neutral-500">
                <span className="xl:hidden">Phone: </span>
                {demand.phone}
              </span>
            </DemandField>

            <DemandField label="Requested product">
              <span className="font-medium text-neutral-950">
                {demand.productName}
              </span>
              <span className="mt-1 block text-xs text-neutral-500">
                <span className="xl:hidden">Size: </span>
                {demand.size}
              </span>
            </DemandField>

            <DemandField label="Status">
              <DemandStatusBadge status={demand.status} />
            </DemandField>

            <DemandField label="Created">
              {formatDemandTimestamp(demand.createdAt)}
            </DemandField>

            <div className="flex flex-wrap gap-2 xl:justify-end">
              <DemandActionButton
                label="View"
                onClick={() => onViewDemand(demand)}
              />
              <DemandActionButton
                label="Approve"
                onClick={DEMAND_ACTION_NOOP}
              />
              <DemandActionButton label="Reject" onClick={DEMAND_ACTION_NOOP} />
              <DemandActionButton
                label="Complete"
                onClick={DEMAND_ACTION_NOOP}
              />
              <DemandActionButton label="Delete" onClick={DEMAND_ACTION_NOOP} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
