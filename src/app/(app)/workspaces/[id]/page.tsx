"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import type { PublicUser, Task, TaskStatus, Workspace } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { UserService, ServiceError } from "@/services/UserService";
import { TaskService } from "@/services/TaskService";
import {
  MemberProgress,
  WorkspaceService,
} from "@/services/WorkspaceService";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { AvatarStack } from "@/components/ui/Avatar";
import { Fab } from "@/components/layout/Fab";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import { TaskFormModal } from "@/components/tasks/TaskFormModal";
import { MemberList } from "@/components/workspaces/MemberList";
import { TeamProgress } from "@/components/workspaces/TeamProgress";
import { cn } from "@/utils/cn";
import { IconLayers, IconTrash } from "@/components/ui/icons";

type Tab = "tablero" | "miembros" | "progreso";

export default function WorkspaceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const toast = useToast();
  const router = useRouter();

  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [members, setMembers] = useState<PublicUser[]>([]);
  const [progress, setProgress] = useState<MemberProgress[]>([]);
  const [usersById, setUsersById] = useState<Record<string, PublicUser>>({});
  const [loaded, setLoaded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const [tab, setTab] = useState<Tab>("tablero");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("pendiente");
  const [addOpen, setAddOpen] = useState(false);
  const [memberQuery, setMemberQuery] = useState("");
  const [memberError, setMemberError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const reload = useCallback(() => {
    const ws = WorkspaceService.getById(id);
    if (!ws) {
      setNotFound(true);
      setLoaded(true);
      return;
    }
    setWorkspace(ws);
    setTasks(TaskService.list({ workspaceId: id }));
    setMembers(WorkspaceService.members(id));
    setProgress(WorkspaceService.teamProgress(id));
    setUsersById(
      Object.fromEntries(UserService.list().map((u) => [u.id, u]))
    );
    setLoaded(true);
  }, [id]);

  useEffect(() => reload(), [reload]);

  const isOwner = workspace?.ownerId === user?.id;

  const move = (taskId: string, status: TaskStatus) => {
    TaskService.moveStatus(taskId, status);
    reload();
  };

  const openNew = (status: TaskStatus = "pendiente") => {
    setEditing(null);
    setDefaultStatus(status);
    setModalOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditing(task);
    setModalOpen(true);
  };

  const addMember = () => {
    setMemberError(null);
    try {
      WorkspaceService.addMember(id, memberQuery);
      toast.success("Miembro añadido");
      setMemberQuery("");
      setAddOpen(false);
      reload();
    } catch (err) {
      setMemberError(
        err instanceof ServiceError ? err.message : "No se pudo añadir."
      );
    }
  };

  const removeMember = (userId: string) => {
    try {
      WorkspaceService.removeMember(id, userId);
      toast.success("Miembro eliminado");
      reload();
    } catch (err) {
      toast.error(err instanceof ServiceError ? err.message : "Error");
    }
  };

  const deleteWorkspace = () => {
    WorkspaceService.remove(id);
    toast.success("Espacio eliminado");
    router.push("/workspaces");
  };

  const overallPct = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round(
      (tasks.filter((t) => t.status === "completada").length / tasks.length) *
        100
    );
  }, [tasks]);

  if (loaded && notFound) {
    return (
      <EmptyState
        icon={<IconLayers className="size-7" />}
        title="Espacio no encontrado"
        description="Puede que haya sido eliminado o no tengas acceso."
        action={
          <Link href="/workspaces">
            <Button>Volver a espacios</Button>
          </Link>
        }
      />
    );
  }

  if (!loaded || !workspace) {
    return <PageHeader eyebrow="Espacio" title="Cargando…" />;
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: "tablero", label: "Tablero" },
    { key: "miembros", label: `Miembros · ${members.length}` },
    { key: "progreso", label: "Progreso" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <Link
          href="/workspaces"
          className="text-sm text-[var(--color-faint)] transition-colors hover:text-white"
        >
          ← Espacios
        </Link>
        <PageHeader
          title={workspace.name}
          description={workspace.description || "Sin descripción."}
          action={
            <div className="flex items-center gap-3">
              <AvatarStack
                users={members.map((m) => ({
                  name: m.name,
                  avatarColor: m.avatarColor,
                }))}
              />
              <Button onClick={() => openNew()} size="md">
                Nueva tarea
              </Button>
            </div>
          }
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)]">
        <div className="flex gap-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "relative px-4 py-3 text-sm font-medium transition-colors",
                tab === t.key
                  ? "text-white"
                  : "text-[var(--color-muted)] hover:text-white"
              )}
            >
              {t.label}
              {tab === t.key && (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--color-accent)]" />
              )}
            </button>
          ))}
        </div>
        <span className="hidden text-sm text-[var(--color-muted)] sm:block">
          {overallPct}% completado
        </span>
      </div>

      {tab === "tablero" &&
        (tasks.length === 0 ? (
          <EmptyState
            title="Este espacio no tiene tareas"
            description="Crea la primera tarea para empezar a trabajar en equipo."
            action={<Button onClick={() => openNew()}>Nueva tarea</Button>}
          />
        ) : (
          <TaskBoard
            tasks={tasks}
            usersById={usersById}
            onMove={move}
            onEdit={openEdit}
            onAdd={openNew}
          />
        ))}

      {tab === "miembros" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2" padded={false}>
            <div className="flex items-center justify-between p-6 pb-4">
              <h3 className="text-sm font-semibold text-white">
                Miembros del equipo
              </h3>
              <Button size="sm" onClick={() => setAddOpen(true)}>
                Añadir miembro
              </Button>
            </div>
            <div className="p-6 pt-0">
              <MemberList
                workspace={workspace}
                members={members}
                canManage={isOwner}
                onRemove={removeMember}
              />
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-semibold text-white">Sobre el espacio</h3>
            <dl className="mt-4 flex flex-col gap-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[var(--color-muted)]">Miembros</dt>
                <dd className="font-medium text-white">{members.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--color-muted)]">Tareas</dt>
                <dd className="font-medium text-white">{tasks.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--color-muted)]">Progreso</dt>
                <dd className="font-medium text-[var(--color-accent)]">
                  {overallPct}%
                </dd>
              </div>
            </dl>
            {isOwner && (
              <Button
                variant="danger"
                fullWidth
                className="mt-6"
                onClick={() => setDeleteOpen(true)}
              >
                <IconTrash className="size-4" />
                Eliminar espacio
              </Button>
            )}
          </Card>
        </div>
      )}

      {tab === "progreso" && (
        <Card>
          <h3 className="text-sm font-semibold text-white">
            Progreso del equipo
          </h3>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Porcentaje de tareas completadas por cada miembro.
          </p>
          <div className="mt-6">
            {progress.every((p) => p.total === 0) ? (
              <EmptyState
                title="Sin tareas asignadas"
                description="Asigna tareas a los miembros para ver su progreso."
                className="border-0 bg-transparent"
              />
            ) : (
              <TeamProgress progress={progress} />
            )}
          </div>
        </Card>
      )}

      <Fab onClick={() => openNew()} />

      <TaskFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={reload}
        workspaceId={id}
        task={editing}
        defaultStatus={defaultStatus}
      />

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Añadir miembro"
        description="Introduce el email o nombre de un usuario registrado."
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={addMember}>Añadir</Button>
          </>
        }
      >
        <Input
          label="Email o nombre"
          placeholder="maria@taskflow.app"
          value={memberQuery}
          onChange={(e) => setMemberQuery(e.target.value)}
          error={memberError}
          autoFocus
        />
      </Modal>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Eliminar espacio"
        description="Esta acción no se puede deshacer. Se eliminarán todas sus tareas."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={deleteWorkspace}>
              Sí, eliminar
            </Button>
          </>
        }
      >
        <p className="text-sm text-[var(--color-muted)]">
          ¿Seguro que quieres eliminar{" "}
          <span className="font-semibold text-white">{workspace.name}</span>?
        </p>
      </Modal>
    </div>
  );
}
