import type { ReactNode } from "react";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import {
  DemandActionButton,
  DemandStatusBadge,
  formatDemandTimestamp,
} from "@/features/admin/ui/admin-demand-ui";

interface AdminDemandsListProps {
  demands: readonly AdminDemand[];
  isPending?: boolean;
  onViewDemand: (demand: AdminDemand) => void;
  onApproveDemand: (demand: AdminDemand) => void;
  onRejectDemand: (demand: AdminDemand) => void;
  onCompleteDemand: (demand: AdminDemand) => void;
  onDeleteDemand: (demand: AdminDemand) => void;
}

const DEMAND_LIST_GRID_CLASSES =
  "xl:grid-cols-[minmax(11rem,1.4fr)_minmax(11rem,1.4fr)_7rem_10rem_minmax(13rem,auto)]";

export function isAdminDemandsListEmpty(
  demands: readonly AdminDemand[],
): boolean {
  return demands.length === 0;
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

export function AdminDemandsList({
  demands,
  isPending = false,
  onViewDemand,
  onApproveDemand,
  onRejectDemand,
  onCompleteDemand,
  onDeleteDemand,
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
          </article>
        ))}
      </div>
    </section>
  );
}
