"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { handleDemandDialogDismissal } from "@/features/admin/ui/admin-dialog-dismissal";
import { useAdminDialogFocus } from "@/features/admin/ui/use-admin-dialog-focus";

type AdminDialogRole = "dialog" | "alertdialog";

interface AdminDialogShellProps {
  isOpen: boolean;
  role: AdminDialogRole;
  labelledBy: string;
  describedBy: string;
  onClose: () => void;
  initialFocusRef?: RefObject<HTMLElement | null>;
  panelClassName?: string;
  children: ReactNode;
}

const DIALOG_BACKDROP_CLASS_NAME =
  "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 motion-safe:animate-fade-in";

const DIALOG_PANEL_CLASS_NAME = "w-full rounded-xl bg-white p-6 shadow-xl";

export function AdminDialogShell({
  isOpen,
  role,
  labelledBy,
  describedBy,
  onClose,
  initialFocusRef,
  panelClassName,
  children,
}: AdminDialogShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useAdminDialogFocus({
    isOpen,
    dialogRef,
    initialFocusRef: initialFocusRef ?? dialogRef,
    onClose,
  });

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={DIALOG_BACKDROP_CLASS_NAME}
      onMouseDown={(event) => {
        handleDemandDialogDismissal(
          "backdropMouseDown",
          event,
          dialogRef.current,
          document.activeElement,
          onClose,
        );
      }}
    >
      <div
        ref={dialogRef}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className={
          panelClassName
            ? `${DIALOG_PANEL_CLASS_NAME} ${panelClassName}`
            : DIALOG_PANEL_CLASS_NAME
        }
      >
        {children}
      </div>
    </div>
  );
}
