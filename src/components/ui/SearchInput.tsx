"use client";

import { cn } from "@/utils/cn";

export function SearchInput({
  value,
  onChange,
  placeholder = "Buscar…",
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <svg
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-faint)]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-2)] pl-11 pr-4 text-sm text-white placeholder:text-[var(--color-faint)] transition-all duration-200 focus:border-[var(--color-accent)] focus:outline-none focus:shadow-[4px_4px_0_0_var(--color-accent)]"
      />
    </div>
  );
}
