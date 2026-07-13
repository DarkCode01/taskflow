import { cn } from "@/utils/cn";
import type { Priority, TaskStatus } from "@/types";
import { PRIORITY_LABELS, STATUS_LABELS } from "@/types";

export function Badge({
  className,
  children,
  dot,
  color,
}: {
  className?: string;
  children: React.ReactNode;
  dot?: boolean;
  color?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-2)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[var(--color-muted)]",
        className
      )}
    >
      {dot && (
        <span
          className="size-1.5 rounded-full"
          style={{ background: color ?? "currentColor" }}
        />
      )}
      {children}
    </span>
  );
}

const PRIORITY_COLOR: Record<Priority, string> = {
  alta: "var(--color-alta)",
  media: "var(--color-media)",
  baja: "var(--color-baja)",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge dot color={PRIORITY_COLOR[priority]}>
      {PRIORITY_LABELS[priority]}
    </Badge>
  );
}

const STATUS_STYLE: Record<TaskStatus, string> = {
  pendiente: "text-[var(--color-baja)]",
  en_progreso: "text-[var(--color-media)]",
  completada: "text-[var(--color-accent)]",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <Badge className={STATUS_STYLE[status]}>{STATUS_LABELS[status]}</Badge>
  );
}
