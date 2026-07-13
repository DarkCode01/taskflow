"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Task, TaskStatus } from "@/types";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { TaskService } from "@/services/TaskService";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Fab } from "@/components/layout/Fab";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import {
  FiltersState,
  TaskFilters,
} from "@/components/tasks/TaskFilters";
import { TaskFormModal } from "@/components/tasks/TaskFormModal";
import { IconLayers } from "@/components/ui/icons";

export default function BoardPage() {
  const { workspaces, tasks, usersById, loaded, reload } = useWorkspaceData();
  const [filters, setFilters] = useState<FiltersState>({
    search: "",
    priority: "",
    tag: "",
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("pendiente");

  const tags = useMemo(
    () => Array.from(new Set(tasks.flatMap((t) => t.tags))).sort(),
    [tasks]
  );

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (filters.priority && t.priority !== filters.priority) return false;
      if (filters.tag && !t.tags.includes(filters.tag)) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !t.title.toLowerCase().includes(q) &&
          !t.description.toLowerCase().includes(q) &&
          !t.tags.some((tag) => tag.toLowerCase().includes(q))
        )
          return false;
      }
      return true;
    });
  }, [tasks, filters]);

  const move = (taskId: string, status: TaskStatus) => {
    TaskService.moveStatus(taskId, status);
    reload();
  };

  const openEdit = (task: Task) => {
    setEditing(task);
    setModalOpen(true);
  };

  const openNew = () => {
    setEditing(null);
    setDefaultStatus("pendiente");
    setModalOpen(true);
  };

  if (!loaded) {
    return <PageHeader eyebrow="Tablero" title="Cargando…" />;
  }

  if (workspaces.length === 0) {
    return (
      <div className="flex flex-col gap-8">
        <PageHeader eyebrow="Tablero" title="Mis tareas" />
        <EmptyState
          icon={<IconLayers className="size-7" />}
          title="Necesitas un espacio de trabajo"
          description="Las tareas viven dentro de espacios. Crea uno para empezar."
          action={
            <Link href="/workspaces">
              <Button>Crear espacio</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Tablero"
        title="Mis tareas"
        description="Todas las tareas de tus espacios en un tablero Kanban. Arrastra las tarjetas para cambiar su estado."
        action={
          <Button onClick={openNew} size="lg">
            Nueva tarea
          </Button>
        }
      />

      <TaskFilters filters={filters} onChange={setFilters} tags={tags} />

      {filtered.length === 0 ? (
        <EmptyState
          title="No hay tareas que coincidan"
          description="Prueba a limpiar los filtros o crea una nueva tarea."
          action={<Button onClick={openNew}>Nueva tarea</Button>}
        />
      ) : (
        <TaskBoard
          tasks={filtered}
          usersById={usersById}
          onMove={move}
          onEdit={openEdit}
        />
      )}

      <Fab onClick={openNew} />
      <TaskFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={reload}
        workspaces={workspaces}
        task={editing}
        defaultStatus={defaultStatus}
      />
    </div>
  );
}
