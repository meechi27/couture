import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AdminDetailModal } from "@/features/admin/ui/admin-detail-modal";
import { handleDemandDialogDismissal } from "@/features/admin/ui/admin-dialog-dismissal";

describe("AdminDetailModal rendering", () => {
  it("renders nothing when closed", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDetailModal, {
        isOpen: false,
        title: "Product details",
        description: "Product Tailored Linen Blazer in Outerwear.",
        closeLabel: "Close product details",
        fields: [{ label: "Name", value: "Tailored Linen Blazer" }],
        onClose: () => undefined,
      }),
    );

    expect(html).toBe("");
  });

  it("renders dialog semantics, close button, and fields when open", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDetailModal, {
        isOpen: true,
        title: "Product details",
        description: "Product Tailored Linen Blazer in Outerwear.",
        closeLabel: "Close product details",
        fields: [
          { label: "Name", value: "Tailored Linen Blazer" },
          { label: "Price", value: "249,50\u00a0DA" },
        ],
        onClose: () => undefined,
      }),
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('aria-labelledby="admin-detail-modal-title"');
    expect(html).toContain('aria-describedby="admin-detail-modal-description"');
    expect(html).toContain(">Product details<");
    expect(html).toContain("Product Tailored Linen Blazer in Outerwear.");
    expect(html).toContain('aria-label="Close product details"');
    expect(html).toContain(">Name<");
    expect(html).toContain(">Tailored Linen Blazer<");
    expect(html).toContain(">Price<");
    expect(html).toContain("249,50\u00a0DA");
  });

  it("renders optional subtitle and footer when provided", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDetailModal, {
        isOpen: true,
        title: "Demand details",
        subtitle: "d-modal-1",
        description: "Demand d-modal-1 from Amira Benali.",
        closeLabel: "Close demand details",
        fields: [{ label: "Customer", value: "Amira Benali" }],
        footer: createElement("button", { type: "button" }, "Approve"),
        onClose: () => undefined,
      }),
    );

    expect(html).toContain(">d-modal-1<");
    expect(html).toContain(">Approve<");
  });

  it("omits footer wrapper when footer is not provided", () => {
    const html = renderToStaticMarkup(
      createElement(AdminDetailModal, {
        isOpen: true,
        title: "Product details",
        description: "Product summary.",
        closeLabel: "Close product details",
        fields: [{ label: "Name", value: "Classic Shirt" }],
        onClose: () => undefined,
      }),
    );

    expect(html).not.toContain("border-t border-neutral-200");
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
