"use client";

import { useEffect, type RefObject } from "react";
import { handleDemandDialogDismissal } from "@/features/admin/ui/admin-dialog-dismissal";

interface AdminDialogFocusOptions {
  isOpen: boolean;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef: RefObject<HTMLElement | null>;
  onClose: () => void;
}

const OPEN_ADMIN_DIALOGS: symbol[] = [];
const INERT_DIALOG_COUNTS = new WeakMap<HTMLElement, number>();
let previousBodyOverflow: string | null = null;

function hideBackgroundFromAssistiveTechnology(
  dialogElement: HTMLElement | null,
): HTMLElement[] {
  const trackedElements: HTMLElement[] = [];

  let currentElement = dialogElement;
  while (currentElement && currentElement !== document.body) {
    const parentElement = currentElement.parentElement;
    if (!parentElement) {
      break;
    }

    for (const sibling of Array.from(parentElement.children)) {
      if (sibling !== currentElement && sibling instanceof HTMLElement) {
        const currentCount = INERT_DIALOG_COUNTS.get(sibling) ?? 0;
        if (currentCount > 0 || !sibling.inert) {
          INERT_DIALOG_COUNTS.set(sibling, currentCount + 1);
          sibling.inert = true;
          trackedElements.push(sibling);
        }
      }
    }

    currentElement = parentElement;
  }

  return trackedElements;
}

function restoreBackgroundAvailability(trackedElements: HTMLElement[]): void {
  for (const element of trackedElements) {
    const nextCount = (INERT_DIALOG_COUNTS.get(element) ?? 1) - 1;
    if (nextCount <= 0) {
      INERT_DIALOG_COUNTS.delete(element);
      element.inert = false;
    } else {
      INERT_DIALOG_COUNTS.set(element, nextCount);
    }
  }
}

function removeOpenAdminDialog(dialogToken: symbol): void {
  const tokenIndex = OPEN_ADMIN_DIALOGS.lastIndexOf(dialogToken);
  if (tokenIndex !== -1) {
    OPEN_ADMIN_DIALOGS.splice(tokenIndex, 1);
  }
}

function isTopmostOpenAdminDialog(dialogToken: symbol): boolean {
  return OPEN_ADMIN_DIALOGS[OPEN_ADMIN_DIALOGS.length - 1] === dialogToken;
}

export function useAdminDialogFocus({
  isOpen,
  dialogRef,
  initialFocusRef,
  onClose,
}: AdminDialogFocusOptions): void {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const dialogToken = Symbol("admin-dialog");
    if (OPEN_ADMIN_DIALOGS.length === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    OPEN_ADMIN_DIALOGS.push(dialogToken);

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    initialFocusRef.current?.focus();

    const inertBackgroundElements = hideBackgroundFromAssistiveTechnology(
      dialogRef.current,
    );

    function handleKeyDown(event: KeyboardEvent) {
      if (!isTopmostOpenAdminDialog(dialogToken)) {
        return;
      }

      handleDemandDialogDismissal(
        "keydown",
        event,
        dialogRef.current,
        document.activeElement,
        onClose,
      );
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      restoreBackgroundAvailability(inertBackgroundElements);
      removeOpenAdminDialog(dialogToken);
      if (OPEN_ADMIN_DIALOGS.length === 0) {
        document.body.style.overflow = previousBodyOverflow ?? "";
        previousBodyOverflow = null;
      }
      previouslyFocusedElement?.focus();
    };
  }, [isOpen, dialogRef, initialFocusRef, onClose]);
}
