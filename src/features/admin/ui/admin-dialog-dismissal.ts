export const ADMIN_DIALOG_FOCUSABLE_SELECTOR =
  "a[href], button:not([disabled])";

export type DemandDialogDismissalEventType = "keydown" | "backdropMouseDown";

export interface DemandDialogDismissalEvent {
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
      ADMIN_DIALOG_FOCUSABLE_SELECTOR,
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
