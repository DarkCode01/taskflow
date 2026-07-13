"use client";

import type { PublicUser, Task } from "@/types";
import { PriorityBadge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { relativeDue } from "@/utils/validation";
import { cn } from "@/utils/cn";
import { IconClock } from "@/components/ui/icons";

export function TaskCard({
  task,
  assignee,
  onClick,
  dragging,
}: {
  task: Task;
  assignee?: PublicUser | null;
  onClick?: () => void;
  dragging?: boolean;
}) {
  const due = relativeDue(task.dueDate);
  return (
    <div
      onClick={onClick}
      className={cn(
        "group cursor-pointer rounded-2xl border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-2)] p-4 transition-all duration-200",
        "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[var(--color-border-brutal)] hover:shadow-[4px_4px_0_0_#000]",
        dragging &&
          "-rotate-2 border-[var(--color-accent)] shadow-[6px_6px_0_0_var(--color-accent)]"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <PriorityBadge priority={task.priority} />
        {assignee && (
          <Avatar name={assignee.name} color={assignee.avatarColor} size="sm" />
        )}
      </div>

      <h4 className="mt-3 text-[15px] font-semibold leading-snug text-white">
        {task.title}
      </h4>
      {task.description && (
        <p className="mt-1.5 line-clamp-2 text-sm text-[var(--color-muted)]">
          {task.description}
        </p>
      )}

      {task.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {task.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--color-surface-3)] px-2 py-0.5 text-xs text-[var(--color-faint)]"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {task.dueDate && (
        <div
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 text-xs",
            due.overdue ? "text-[var(--color-danger)]" : "text-[var(--color-faint)]"
          )}
        >
          <IconClock className="size-3.5" />
          {due.label}
        </div>
      )}
    </div>
  );
}
