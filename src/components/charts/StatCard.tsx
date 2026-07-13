"use client";

import { Card } from "@/components/ui/Card";
import { useCountUp } from "@/hooks/useCountUp";
import { cn } from "@/utils/cn";

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  hint?: string;
  accent?: boolean;
  icon?: React.ReactNode;
}

export function StatCard({
  label,
  value,
  suffix,
  hint,
  accent,
  icon,
}: StatCardProps) {
  const display = useCountUp(value);
  return (
    <Card
      hover
      className={cn(
        accent &&
          "border-[var(--color-accent)] bg-[var(--color-accent)]/[0.06] shadow-[5px_5px_0_0_var(--color-accent-dim)] hover:!shadow-[7px_7px_0_0_var(--color-accent-dim)]"
      )}
    >
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-[var(--color-muted)]">{label}</p>
        {icon && (
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-xl bg-[var(--color-surface-2)]",
              accent && "bg-[var(--color-accent)] text-black"
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline gap-1">
        <span
          className={cn(
            "font-display text-5xl tabular-nums",
            accent ? "text-[var(--color-accent)]" : "text-white"
          )}
        >
          {display}
        </span>
        {suffix && (
          <span className="text-2xl font-semibold text-[var(--color-muted)]">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="mt-3 text-sm text-[var(--color-faint)]">{hint}</p>}
    </Card>
  );
}
