import type { Ref } from "react";
import { CloseIcon } from "@/features/admin/ui/admin-icons";

interface AdminDialogCloseButtonProps {
  ariaLabel: string;
  onClick: () => void;
  ref?: Ref<HTMLButtonElement>;
}

export function AdminDialogCloseButton({
  ariaLabel,
  onClick,
  ref,
}: AdminDialogCloseButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
    >
      <CloseIcon />
    </button>
  );
}
