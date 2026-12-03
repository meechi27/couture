import type { ReactNode } from "react";

interface DemandFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children?: ReactNode;
}

/** Renders a form field wrapper with a linked label, required marker, and error slot. */
export function DemandField({
  id,
  label,
  required = false,
  error,
  children,
}: DemandFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-neutral-700">
        {label}
        {required && (
          <>
            {" "}
            <span aria-hidden="true" className="text-red-500">
              *
            </span>
          </>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
