"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatCard } from "@/components/charts/StatCard";
import { ProgressRing } from "@/components/charts/ProgressRing";
import { DonutBar } from "@/components/charts/BarChart";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatGridSkeleton } from "@/components/ui/Skeleton";
import { PriorityBadge, StatusBadge } from "@/components/ui/Badge";
import { Fab } from "@/components/layout/Fab";
import { TaskFormModal } from "@/components/tasks/TaskFormModal";
import {
  IconArrowRight,
  IconBoard,
  IconCheck,
  IconClock,
  IconLayers,
} from "@/components/ui/icons";
import { relativeDue } from "@/utils/validation";

export default function DashboardPage() {
  const { user } = useAuth();
  const { workspaces, tasks, usersById, loaded, reload } = useWorkspaceData();
  const [modalOpen, setModalOpen] = useState(false);

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "completada").length;
    const inProgress = tasks.filter((t) => t.status === "en_progreso").length;
    const pending = tasks.filter((t) => t.status === "pendiente").length;
    const percent = tasks.length
      ? Math.round((completed / tasks.length) * 100)
      : 0;
    return {
      total: tasks.length,
      completed,
      inProgress,
      pending,
      percent,
    };
  }, [tasks]);

  const myTasks = useMemo(
    () =>
      tasks
        .filter((t) => t.assignedTo === user?.id && t.status !== "completada")
        .slice(0, 5),
    [tasks, user]
  );

  const firstName = user?.name.split(" ")[0] ?? "";

  if (!loaded) {
    return (
      <div className="flex flex-col gap-8">
        <PageHeader eyebrow="Panel" title="Cargando…" />
        <StatGridSkeleton />
      </div>
    );
  }

  const empty = workspaces.length === 0;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow={`Hola, ${firstName}`}
        title="Tu panel de trabajo"
        description="Un resumen de tus tareas y equipos en todos los espacios."
        action={
          !empty && (
            <Button onClick={() => setModalOpen(true)} size="lg">
              Nueva tarea
            </Button>
          )
        }
      />

      {empty ? (
        <EmptyState
          icon={<IconLayers className="size-7" />}
          title="Aún no tienes espacios de trabajo"
          description="Crea tu primer espacio para empezar a organizar tareas con tu equipo."
          action={
            <Link href="/workspaces">
              <Button>Crear espacio</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 stagger sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Tareas totales"
              value={stats.total}
              icon={<IconBoard className="size-5" />}
            />
            <StatCard
              label="Completadas"
              value={stats.completed}
              accent
              icon={<IconCheck className="size-5" />}
            />
            <StatCard
              label="En progreso"
              value={stats.inProgress}
              icon={<IconClock className="size-5" />}
            />
            <StatCard
              label="Espacios"
              value={workspaces.length}
              icon={<IconLayers className="size-5" />}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="flex flex-col items-center justify-center gap-4 text-center">
              <ProgressRing percent={stats.percent} size={150} label="completado" />
              <div>
                <p className="text-sm font-medium text-white">Progreso global</p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {stats.completed} de {stats.total} tareas
                </p>
              </div>
            </Card>

            <Card className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-white">
                Distribución por estado
              </h3>
              <div className="mt-6">
                <DonutBar
                  segments={[
                    {
                      label: "Pendiente",
                      value: stats.pending,
                      color: "var(--color-baja)",
                    },
                    {
                      label: "En progreso",
                      value: stats.inProgress,
                      color: "var(--color-media)",
                    },
                    {
                      label: "Completada",
                      value: stats.completed,
                      color: "var(--color-accent)",
                    },
                  ]}
                />
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2" padded={false}>
              <div className="flex items-center justify-between p-6 pb-4">
                <h3 className="text-sm font-semibold text-white">
                  Mis próximas tareas
                </h3>
                <Link
                  href="/board"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] hover:underline"
                >
                  Ver todas <IconArrowRight className="size-4" />
                </Link>
              </div>
              {myTasks.length === 0 ? (
                <div className="px-6 pb-8">
                  <EmptyState
                    icon={<IconCheck className="size-6" />}
                    title="Todo al día"
                    description="No tienes tareas pendientes asignadas."
                    className="border-0 bg-transparent py-8"
                  />
                </div>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {myTasks.map((task) => {
                    const due = relativeDue(task.dueDate);
                    return (
                      <li
                        key={task.id}
                        className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-[var(--color-surface-2)]/50"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-white">
                            {task.title}
                          </p>
                          <p className="mt-0.5 text-sm text-[var(--color-faint)]">
                            {due.label}
                          </p>
                        </div>
                        <PriorityBadge priority={task.priority} />
                        <StatusBadge status={task.status} />
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>

            <Card padded={false}>
              <div className="p-6 pb-4">
                <h3 className="text-sm font-semibold text-white">
                  Mis espacios
                </h3>
              </div>
              <ul className="divide-y divide-[var(--color-border)]">
                {workspaces.slice(0, 5).map((ws) => {
                  const wsTasks = tasks.filter((t) => t.workspaceId === ws.id);
                  const done = wsTasks.filter(
                    (t) => t.status === "completada"
                  ).length;
                  const pct = wsTasks.length
                    ? Math.round((done / wsTasks.length) * 100)
                    : 0;
                  return (
                    <li key={ws.id}>
                      <Link
                        href={`/workspaces/${ws.id}`}
                        className="flex items-center gap-3 px-6 py-4 transition-colors hover:bg-[var(--color-surface-2)]/50"
                      >
                        <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--color-surface-2)] text-[var(--color-accent)]">
                          <IconLayers className="size-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-white">
                            {ws.name}
                          </p>
                          <p className="text-sm text-[var(--color-faint)]">
                            {pct}% · {wsTasks.length} tareas
                          </p>
                        </div>
                        <IconArrowRight className="size-4 text-[var(--color-faint)]" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>
        </>
      )}

      {!empty && <Fab onClick={() => setModalOpen(true)} />}
      <TaskFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={reload}
        workspaces={workspaces}
      />
    </div>
  );
}
