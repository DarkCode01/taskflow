"use client";

import type { PublicUser, Workspace } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { IconTrash } from "@/components/ui/icons";

export function MemberList({
  workspace,
  members,
  canManage,
  onRemove,
}: {
  workspace: Workspace;
  members: PublicUser[];
  canManage: boolean;
  onRemove: (userId: string) => void;
}) {
  return (
    <ul className="flex flex-col gap-2">
      {members.map((m) => {
        const isOwner = m.id === workspace.ownerId;
        return (
          <li
            key={m.id}
            className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-2)] p-3"
          >
            <Avatar name={m.name} color={m.avatarColor} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {m.name}
              </p>
              <p className="truncate text-xs text-[var(--color-faint)]">
                {m.email}
              </p>
            </div>
            {isOwner ? (
              <Badge className="text-[var(--color-accent)]">Propietario</Badge>
            ) : (
              canManage && (
                <button
                  onClick={() => onRemove(m.id)}
                  aria-label={`Quitar a ${m.name}`}
                  className="flex size-8 items-center justify-center rounded-lg text-[var(--color-faint)] transition-colors hover:bg-[var(--color-danger)]/10 hover:text-[var(--color-danger)]"
                >
                  <IconTrash className="size-4" />
                </button>
              )
            )}
          </li>
        );
      })}
    </ul>
  );
}
