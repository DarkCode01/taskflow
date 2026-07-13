"use client";

import type { MemberProgress } from "@/services/WorkspaceService";
import { Avatar } from "@/components/ui/Avatar";

export function TeamProgress({ progress }: { progress: MemberProgress[] }) {
  return (
    <div className="flex flex-col gap-5">
      {progress.map(({ user, total, completed, percent }) => (
        <div key={user.id} className="flex items-center gap-4">
          <Avatar name={user.name} color={user.avatarColor} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between text-sm">
              <span className="truncate font-medium text-white">
                {user.name}
              </span>
              <span className="tabular-nums text-[var(--color-muted)]">
                {completed}/{total}
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--color-surface-3)]">
              <div
                className="h-full rounded-full bg-[var(--color-accent)] transition-[width] duration-700"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
          <span className="w-10 text-right text-sm font-semibold tabular-nums text-white">
            {percent}%
          </span>
        </div>
      ))}
    </div>
  );
}
