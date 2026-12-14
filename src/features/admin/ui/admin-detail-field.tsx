import type { ReactNode } from "react";

interface AdminDetailFieldProps {
  label: string;
  children: ReactNode;
}

export function AdminDetailField({ label, children }: AdminDetailFieldProps) {
  return (
    <div className="min-w-0">
      <dt className="text-sm font-medium text-neutral-500">{label}</dt>
      <dd className="mt-1 break-words text-neutral-900">{children}</dd>
    </div>
  );
}
