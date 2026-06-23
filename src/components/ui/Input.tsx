"use client";

import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-cloud placeholder:text-mist/35 transition-all duration-200 focus:border-teal-glow/50 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-teal-glow/20";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className, id, ...props },
  ref,
) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium tracking-wide text-mist/70">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(fieldBase, error && "border-rose-500/60 focus:ring-rose-500/20", className)}
        {...props}
      />
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
});

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, options, className, id, ...props },
  ref,
) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium tracking-wide text-mist/70">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        className={cn(fieldBase, "cursor-pointer appearance-none", error && "border-rose-500/60", className)}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-ink text-cloud">
            {o.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
});
