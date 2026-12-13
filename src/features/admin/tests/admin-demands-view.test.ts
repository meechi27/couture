import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mockDemands } from "@/features/admin/mock-demands";
import { AdminDemandsView } from "@/features/admin/ui/admin-demands-view";

vi.mock("@/features/admin/actions/manage-demands", () => ({
  updateDemandStatusAction: vi.fn(),
  deleteDemandAction: vi.fn(),
}));

function renderDemandsView(demands: typeof mockDemands): string {
  return renderToStaticMarkup(createElement(AdminDemandsView, { demands }));
}

describe("AdminDemandsView rendering", () => {
  it("renders the filter bar and every mock demand", () => {
    const html = renderDemandsView(mockDemands);

    expect(html).toContain('aria-label="Demand filters"');
    expect(html).toContain('aria-label="Demand list"');

    for (const demand of mockDemands) {
      expect(html).toContain(demand.customerName);
      expect(html).toContain(demand.productName);
    }

    expect(html).not.toContain("No demands found");
  });

  it("renders the empty state when no demands exist", () => {
    const html = renderDemandsView([]);

    expect(html).toContain("No demands found");
    expect(html).not.toContain('aria-label="Demand list"');
  });

  it("keeps the detail modal closed on first render", () => {
    const html = renderDemandsView(mockDemands);

    expect(html).not.toContain('role="dialog"');
    expect(html).not.toContain("Demand details");
  });
});
