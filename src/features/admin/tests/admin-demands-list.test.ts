import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type {
  AdminDemand,
  AdminDemandStatus,
} from "@/features/admin/admin-demand.types";
import {
  AdminDemandsList,
  isAdminDemandsListEmpty,
} from "@/features/admin/ui/admin-demands-list";
import {
  formatDemandTimestamp,
  formatOptionalDemandFieldValue,
} from "@/features/admin/ui/admin-demand-ui";

const DEMAND_TIMESTAMP_TEXT = "7 Dec 2026, 14:20";
const DEMAND_TIMESTAMP_FALLBACK_TEXT = "Invalid date";
const DEMAND_FIELD_EMPTY_TEXT = "Not provided";

const DEMAND_STATUS_LABELS: Record<AdminDemandStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  completed: "Completed",
};

const sampleDemand: AdminDemand = {
  id: "d-test-1",
  customerName: "Amira Benali",
  phone: "0551234567",
  productId: "1",
  productName: "Classic Shirt 1",
  size: "M",
  measurements: "Chest 92cm, Waist 74cm",
  notes: "Prefer breathable cotton lining.",
  status: "pending",
  createdAt: "2026-12-07T14:20:00Z",
};

function renderDemandsList(demands: readonly AdminDemand[]): string {
  return renderToStaticMarkup(
    createElement(AdminDemandsList, {
      demands,
      onViewDemand: () => undefined,
      onApproveDemand: () => undefined,
      onRejectDemand: () => undefined,
      onCompleteDemand: () => undefined,
      onDeleteDemand: () => undefined,
    }),
  );
}

describe("isAdminDemandsListEmpty", () => {
  it("evaluates true when the demand list is empty", () => {
    expect(isAdminDemandsListEmpty([])).toBe(true);
  });

  it("evaluates false when the demand list contains items", () => {
    expect(isAdminDemandsListEmpty([sampleDemand])).toBe(false);
  });
});

describe("formatDemandTimestamp", () => {
  it("formats the created timestamp in UTC", () => {
    expect(formatDemandTimestamp("2026-12-07T14:20:00Z")).toBe(
      DEMAND_TIMESTAMP_TEXT,
    );
  });

  it("returns the fallback text for a malformed timestamp", () => {
    expect(formatDemandTimestamp("not-a-date")).toBe(
      DEMAND_TIMESTAMP_FALLBACK_TEXT,
    );
  });

  it("returns the fallback text for an empty timestamp", () => {
    expect(formatDemandTimestamp("")).toBe(DEMAND_TIMESTAMP_FALLBACK_TEXT);
  });
});

describe("formatOptionalDemandFieldValue", () => {
  it("uses the placeholder for absent, empty, and whitespace-only values", () => {
    expect(formatOptionalDemandFieldValue(undefined)).toBe(
      DEMAND_FIELD_EMPTY_TEXT,
    );
    expect(formatOptionalDemandFieldValue("")).toBe(DEMAND_FIELD_EMPTY_TEXT);
    expect(formatOptionalDemandFieldValue("   ")).toBe(DEMAND_FIELD_EMPTY_TEXT);
  });

  it("keeps a provided value", () => {
    expect(formatOptionalDemandFieldValue("Chest 92cm")).toBe("Chest 92cm");
  });
});

describe("AdminDemandsList rendering states", () => {
  it("renders the empty state placeholder when no demands exist", () => {
    const html = renderDemandsList([]);

    expect(html).toContain("No demands found");
    expect(html).toContain(
      "Demands will appear here once customers submit them.",
    );
    expect(html).not.toContain('aria-label="Demand list"');
  });

  it("renders demand rows with customer, product, status, timestamp, and actions", () => {
    const html = renderDemandsList([sampleDemand]);

    expect(html).toContain('aria-label="Demand list"');
    expect(html).toContain("Amira Benali");
    expect(html).toContain("0551234567");
    expect(html).toContain("Classic Shirt 1");
    expect(html).toContain(">M<");
    expect(html).toContain(">Pending<");
    expect(html).toContain(DEMAND_TIMESTAMP_TEXT);
    expect(html).toContain(">View<");
    expect(html).toContain(">Approve<");
    expect(html).toContain(">Reject<");
    expect(html).toContain(">Complete<");
    expect(html).toContain(">Delete<");
    expect(html).not.toContain("No demands found");
  });

  it("renders the correct label for each demand status", () => {
    for (const status of Object.keys(
      DEMAND_STATUS_LABELS,
    ) as AdminDemandStatus[]) {
      const html = renderDemandsList([{ ...sampleDemand, status }]);

      expect(html).toContain(`>${DEMAND_STATUS_LABELS[status]}<`);
    }
  });
});
