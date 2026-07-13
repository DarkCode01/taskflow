"use client";

import Link from "next/link";
import type { PublicUser, Task, Workspace } from "@/types";
import { Card } from "@/components/ui/Card";
import { AvatarStack } from "@/components/ui/Avatar";
import { IconArrowRight, IconLayers } from "@/components/ui/icons";

export function WorkspaceCard({
  workspace,
  tasks,
  members,
}: {
  workspace: Workspace;
  tasks: Task[];
  members: PublicUser[];
}) {
  const done = tasks.filter((t) => t.status === "completada").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <Link href={`/workspaces/${workspace.id}`} className="block">
      <Card hover className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--color-surface-2)] text-[var(--color-accent)]">
            <IconLayers className="size-6" />
          </span>
          <IconArrowRight className="size-5 text-[var(--color-faint)]" />
        </div>

        <h3 className="mt-5 text-xl font-semibold text-white">
          {workspace.name}
        </h3>
        {workspace.description && (
          <p className="mt-2 line-clamp-2 text-sm text-[var(--color-muted)]">
            {workspace.description}
          </p>
        )}

        <div className="mt-6 flex items-center justify-between">
          <AvatarStack
            users={members.map((m) => ({
              name: m.name,
              avatarColor: m.avatarColor,
            }))}
          />
          <span className="text-sm text-[var(--color-faint)]">
            {tasks.length} tareas
          </span>
        </div>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-[var(--color-muted)]">Progreso</span>
            <span className="font-semibold text-white">{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--color-surface-3)]">
            <div
              className="h-full rounded-full bg-[var(--color-accent)] transition-[width] duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </Card>
    </Link>
  );
}
