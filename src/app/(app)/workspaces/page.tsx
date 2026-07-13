"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useWorkspaceData } from "@/hooks/useWorkspaceData";
import { WorkspaceService } from "@/services/WorkspaceService";
import { ServiceError } from "@/services/UserService";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { WorkspaceCard } from "@/components/workspaces/WorkspaceCard";
import { IconLayers } from "@/components/ui/icons";

export default function WorkspacesPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { workspaces, tasks, usersById, loaded, reload } = useWorkspaceData();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const create = () => {
    if (!user) return;
    setError(null);
    try {
      WorkspaceService.create({ name, description, ownerId: user.id });
      toast.success("Espacio creado");
      setName("");
      setDescription("");
      setOpen(false);
      reload();
    } catch (err) {
      setError(err instanceof ServiceError ? err.message : "No se pudo crear.");
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Colaboración"
        title="Espacios de trabajo"
        description="Organiza proyectos y equipos en espacios independientes."
        action={
          <Button onClick={() => setOpen(true)} size="lg">
            Nuevo espacio
          </Button>
        }
      />

      {!loaded ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : workspaces.length === 0 ? (
        <EmptyState
          icon={<IconLayers className="size-7" />}
          title="Crea tu primer espacio"
          description="Los espacios agrupan tareas y miembros de un equipo o proyecto."
          action={<Button onClick={() => setOpen(true)}>Nuevo espacio</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 stagger sm:grid-cols-2 xl:grid-cols-3">
          {workspaces.map((ws) => (
            <WorkspaceCard
              key={ws.id}
              workspace={ws}
              tasks={tasks.filter((t) => t.workspaceId === ws.id)}
              members={ws.memberIds
                .map((id) => usersById[id])
                .filter(Boolean)}
            />
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Nuevo espacio de trabajo"
        description="Dale un nombre a tu proyecto o equipo."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={create}>Crear espacio</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Nombre"
            placeholder="Lanzamiento Producto"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={error}
            autoFocus
          />
          <Textarea
            label="Descripción"
            placeholder="¿De qué trata este espacio?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}
