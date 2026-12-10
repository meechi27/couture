"use client";

import { useState } from "react";
import {
  ADMIN_DEMAND_STATUSES,
  type AdminDemandStatus,
} from "@/features/admin/admin-demand.types";
import { DEMAND_STATUS_LABELS } from "@/features/admin/ui/admin-demand-ui";

type AdminDemandStatusFilter = "all" | AdminDemandStatus;

const DEMAND_STATUS_FILTERS: readonly AdminDemandStatusFilter[] = [
  "all",
  ...ADMIN_DEMAND_STATUSES,
];

const ALL_DEMAND_STATUS_FILTER_LABEL = "All";
const DEFAULT_DEMAND_STATUS_FILTER: AdminDemandStatusFilter = "all";

export function AdminDemandsFilterBar() {
  const [activeStatusFilter, setActiveStatusFilter] =
    useState<AdminDemandStatusFilter>(DEFAULT_DEMAND_STATUS_FILTER);

  return (
    <section
      aria-label="Demand filters"
      className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-[minmax(16rem,1fr)_auto] md:items-end">
        <div>
          <label
            htmlFor="admin-demand-search"
            className="block text-sm font-medium text-neutral-700"
          >
            Search demands
          </label>
          <input
            id="admin-demand-search"
            type="search"
            placeholder="Customer, product, or phone"
            className="mt-1 min-h-10 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
          />
        </div>

        <fieldset className="min-w-0">
          <legend className="text-sm font-medium text-neutral-700">
            Status
          </legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {DEMAND_STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={status === activeStatusFilter}
                onClick={() => setActiveStatusFilter(status)}
                className={
                  status === activeStatusFilter
                    ? "min-h-10 rounded-md border border-neutral-900 bg-neutral-900 px-4 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                    : "min-h-10 rounded-md border border-neutral-300 px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                }
              >
                {status === "all"
                  ? ALL_DEMAND_STATUS_FILTER_LABEL
                  : DEMAND_STATUS_LABELS[status]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
