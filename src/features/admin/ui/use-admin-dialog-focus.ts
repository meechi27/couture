"use client";

import { useEffect, type RefObject } from "react";
import { handleDemandDialogDismissal } from "@/features/admin/ui/admin-dialog-dismissal";

interface InertBackgroundElement {
  element: HTMLElement;
  wasInert: boolean;
}

interface AdminDialogFocusOptions {
  isOpen: boolean;
  dialogRef: RefObject<HTMLElement | null>;
  initialFocusRef: RefObject<HTMLElement | null>;
  onClose: () => void;
}

const OPEN_ADMIN_DIALOGS: symbol[] = [];

function hideBackgroundFromAssistiveTechnology(
  dialogElement: HTMLElement | null,
): InertBackgroundElement[] {
  const inertBackgroundElements: InertBackgroundElement[] = [];

  let currentElement = dialogElement;
  while (currentElement && currentElement !== document.body) {
    const parentElement = currentElement.parentElement;
    if (!parentElement) {
      break;
    }

    for (const sibling of Array.from(parentElement.children)) {
      if (sibling !== currentElement && sibling instanceof HTMLElement) {
        inertBackgroundElements.push({
          element: sibling,
          wasInert: sibling.inert,
        });
        sibling.inert = true;
      }
    }

    currentElement = parentElement;
  }

  return inertBackgroundElements;
}

function restoreBackgroundAvailability(
  inertBackgroundElements: InertBackgroundElement[],
): void {
  for (const { element, wasInert } of inertBackgroundElements) {
    element.inert = wasInert;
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
    OPEN_ADMIN_DIALOGS.push(dialogToken);

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    initialFocusRef.current?.focus();

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
      document.body.style.overflow = previousBodyOverflow;
      restoreBackgroundAvailability(inertBackgroundElements);
      removeOpenAdminDialog(dialogToken);
      previouslyFocusedElement?.focus();
    };
  }, [isOpen, dialogRef, initialFocusRef, onClose]);
}
