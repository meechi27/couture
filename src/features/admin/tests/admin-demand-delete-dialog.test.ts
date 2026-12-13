import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { AdminDemandDeleteDialog } from "@/features/admin/ui/admin-demand-delete-dialog";

const sampleDemand: AdminDemand = {
  id: "d-test-1",
  customerName: "Amira Benali",
  phone: "0551234567",
  productId: "1",
  productName: "Classic Shirt 1",
  size: "M",
  status: "pending",
  createdAt: "2026-12-07T14:20:00Z",
};

describe("AdminDemandDeleteDialog rendering", () => {
  it("renders nothing when no demand is pending deletion", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDemandDeleteDialog, {
        demand: null,
        onConfirm: () => undefined,
        onCancel: () => undefined,
      }),
    );

    expect(html).toBe("");
  });

  it("renders alertdialog semantics, demand summary, and enabled action buttons when open", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDemandDeleteDialog, {
        demand: sampleDemand,
        onConfirm: () => undefined,
        onCancel: () => undefined,
      }),
    );

    expect(html).toContain('role="alertdialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('aria-labelledby="admin-demand-delete-title"');
    expect(html).toContain('aria-describedby="admin-demand-delete-description"');
    expect(html).toContain("Delete demand");
    expect(html).toContain("d-test-1");
    expect(html).toContain("Amira Benali");
    expect(html).toContain(">Cancel<");
    expect(html).toContain(">Confirm Delete<");
    expect(html).not.toContain('disabled=""');
  });

  it("disables Cancel and Confirm Delete buttons when isPending is true", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDemandDeleteDialog, {
        demand: sampleDemand,
        isPending: true,
        onConfirm: () => undefined,
        onCancel: () => undefined,
      }),
    );

    const disabledMatches = html.match(/disabled=""/g) ?? [];
    expect(disabledMatches).toHaveLength(2);
  });
});
