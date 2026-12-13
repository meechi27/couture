import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { AdminDemand } from "@/features/admin/admin-demand.types";
import { handleDemandDialogDismissal } from "@/features/admin/ui/admin-dialog-dismissal";
import { AdminDemandDetailModal } from "@/features/admin/ui/admin-demand-detail-modal";

const DEMAND_TIMESTAMP_TEXT = "7 Dec 2026, 14:20";

const detailedDemand: AdminDemand = {
  id: "d-modal-1",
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

const sparseDemand: AdminDemand = {
  ...detailedDemand,
  id: "d-modal-2",
  productId: null,
  measurements: undefined,
  notes: undefined,
};

function renderModal(demand: AdminDemand | null): string {
  return renderToStaticMarkup(
    createElement(AdminDemandDetailModal, {
      demand,
      onClose: () => undefined,
      onApproveDemand: () => undefined,
      onRejectDemand: () => undefined,
      onCompleteDemand: () => undefined,
      onDeleteDemand: () => undefined,
    }),
  );
}

describe("AdminDemandDetailModal rendering", () => {
  it("renders a dialog with a labelled title and description", () => {
    const html = renderModal(detailedDemand);

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('aria-labelledby="admin-demand-detail-title"');
    expect(html).toContain(
      'aria-describedby="admin-demand-detail-description"',
    );
    expect(html).toContain('id="admin-demand-detail-title"');
    expect(html).toContain(">Demand details<");
    expect(html).toContain(
      "Demand d-modal-1 from Amira Benali for Classic Shirt 1.",
    );
  });

  it("renders every demand detail field", () => {
    const html = renderModal(detailedDemand);

    expect(html).toContain(">Customer<");
    expect(html).toContain(">Amira Benali<");
    expect(html).toContain(">Phone<");
    expect(html).toContain(">0551234567<");
    expect(html).toContain(">Product<");
    expect(html).toContain(">Classic Shirt 1<");
    expect(html).toContain("Product ID: 1");
    expect(html).toContain(">Size<");
    expect(html).toContain(">M<");
    expect(html).toContain(">Measurements<");
    expect(html).toContain("Chest 92cm, Waist 74cm");
    expect(html).toContain(">Notes<");
    expect(html).toContain("Prefer breathable cotton lining.");
    expect(html).toContain(">Status<");
    expect(html).toContain(">Pending<");
    expect(html).toContain(">Created<");
    expect(html).toContain(DEMAND_TIMESTAMP_TEXT);
  });

  it("renders the action buttons", () => {
    const html = renderModal(detailedDemand);

    for (const label of ["Approve", "Reject", "Complete", "Delete"]) {
      expect(html).toContain(`>${label}<`);
    }
  });

  it("shows the not-provided placeholder for missing measurements and notes", () => {
    const html = renderModal(sparseDemand);

    expect(html.match(/Not provided/g)).toHaveLength(2);
    expect(html).toContain(">Measurements<");
    expect(html).toContain(">Notes<");
  });

  it("shows Product removed when productId is null", () => {
    const html = renderModal(sparseDemand);

    expect(html).toContain(">Classic Shirt 1<");
    expect(html).toContain("Product removed");
    expect(html).not.toContain("Product ID:");
  });

  it("renders nothing when no demand is selected", () => {
    expect(renderModal(null)).toBe("");
  });
});

describe("handleDemandDialogDismissal", () => {
  function createFocusableElement(name: string) {
    return { name, focus: vi.fn() } as unknown as HTMLElement;
  }

  function createDialogElement(focusableElements: HTMLElement[]) {
    return {
      querySelectorAll: vi.fn().mockReturnValue(focusableElements),
      contains: vi.fn((element: Element | null) =>
        focusableElements.includes(element as HTMLElement),
      ),
    } as unknown as HTMLElement;
  }

  function createKeydownEvent(key: string, shiftKey = false) {
    return {
      key,
      shiftKey,
      target: null,
      currentTarget: null,
      preventDefault: vi.fn(),
    };
  }

  function createBackdropEvent(
    target: EventTarget,
    currentTarget: EventTarget,
  ) {
    return {
      target,
      currentTarget,
      preventDefault: vi.fn(),
    };
  }

  it("closes the dialog on Escape without preventing the default", () => {
    const onClose = vi.fn();
    const keydownEvent = createKeydownEvent("Escape");

    handleDemandDialogDismissal("keydown", keydownEvent, null, null, onClose);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(keydownEvent.preventDefault).not.toHaveBeenCalled();
  });

  it("closes the dialog when the backdrop itself is pressed", () => {
    const onClose = vi.fn();
    const backdropElement = {} as EventTarget;

    handleDemandDialogDismissal(
      "backdropMouseDown",
      createBackdropEvent(backdropElement, backdropElement),
      null,
      null,
      onClose,
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("keeps the dialog open when a press starts inside the panel", () => {
    const onClose = vi.fn();

    handleDemandDialogDismissal(
      "backdropMouseDown",
      createBackdropEvent({} as EventTarget, {} as EventTarget),
      null,
      null,
      onClose,
    );

    expect(onClose).not.toHaveBeenCalled();
  });

  it("wraps forward from the last element to the first", () => {
    const firstElement = createFocusableElement("first");
    const lastElement = createFocusableElement("last");
    const dialogElement = createDialogElement([firstElement, lastElement]);
    const onClose = vi.fn();
    const keydownEvent = createKeydownEvent("Tab");

    handleDemandDialogDismissal(
      "keydown",
      keydownEvent,
      dialogElement,
      lastElement,
      onClose,
    );

    expect(keydownEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(firstElement.focus).toHaveBeenCalledTimes(1);
    expect(lastElement.focus).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("wraps backward from the first element to the last", () => {
    const firstElement = createFocusableElement("first");
    const lastElement = createFocusableElement("last");
    const dialogElement = createDialogElement([firstElement, lastElement]);
    const onClose = vi.fn();
    const keydownEvent = createKeydownEvent("Tab", true);

    handleDemandDialogDismissal(
      "keydown",
      keydownEvent,
      dialogElement,
      firstElement,
      onClose,
    );

    expect(keydownEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(lastElement.focus).toHaveBeenCalledTimes(1);
    expect(firstElement.focus).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("allows natural tabbing on an inner element", () => {
    const firstElement = createFocusableElement("first");
    const innerElement = createFocusableElement("inner");
    const lastElement = createFocusableElement("last");
    const dialogElement = createDialogElement([
      firstElement,
      innerElement,
      lastElement,
    ]);
    const onClose = vi.fn();
    const keydownEvent = createKeydownEvent("Tab");

    handleDemandDialogDismissal(
      "keydown",
      keydownEvent,
      dialogElement,
      innerElement,
      onClose,
    );

    expect(keydownEvent.preventDefault).not.toHaveBeenCalled();
    expect(firstElement.focus).not.toHaveBeenCalled();
    expect(innerElement.focus).not.toHaveBeenCalled();
    expect(lastElement.focus).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("brings focus back to the first element when it is outside the dialog", () => {
    const firstElement = createFocusableElement("first");
    const dialogElement = createDialogElement([firstElement]);
    const onClose = vi.fn();
    const keydownEvent = createKeydownEvent("Tab");

    handleDemandDialogDismissal(
      "keydown",
      keydownEvent,
      dialogElement,
      { name: "outside" } as unknown as HTMLElement,
      onClose,
    );

    expect(keydownEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(firstElement.focus).toHaveBeenCalledTimes(1);
  });

  it("does nothing on Tab when the dialog has no focusable elements", () => {
    const dialogElement = createDialogElement([]);
    const onClose = vi.fn();
    const keydownEvent = createKeydownEvent("Tab");

    handleDemandDialogDismissal(
      "keydown",
      keydownEvent,
      dialogElement,
      null,
      onClose,
    );

    expect(keydownEvent.preventDefault).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });
});
