import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const inputClasses =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-text-dark placeholder:text-text-muted focus:border-primary";

export function Field({
  label,
  htmlFor,
  error,
  required,
  children,
  hint,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-text-dark">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-text-muted">{hint}</p>}
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function inputClass(hasError?: boolean) {
  return cn(inputClasses, hasError ? "border-red-400" : "border-grey-light");
}
