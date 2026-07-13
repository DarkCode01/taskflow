"use client";

import { useEffect, useMemo, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { useToast } from "@/context/ToastContext";
import { TaskService, TaskInput } from "@/services/TaskService";
import { WorkspaceService } from "@/services/WorkspaceService";
import { ServiceError } from "@/services/UserService";
import type { Priority, Task, TaskStatus, Workspace } from "@/types";
import { PRIORITY_LABELS, STATUS_LABELS, STATUS_ORDER } from "@/types";

interface TaskFormModalProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  /** Fixed workspace (per-workspace board). Ignored if `workspaces` is set. */
  workspaceId?: string;
  /** When provided, renders a workspace selector (personal board). */
  workspaces?: Workspace[];
  task?: Task | null;
  defaultStatus?: TaskStatus;
}

export function TaskFormModal({
  open,
  onClose,
  onSaved,
  workspaceId,
  workspaces,
  task,
  defaultStatus,
}: TaskFormModalProps) {
  const remove = () => {
    if (!task) return;
    TaskService.delete(task.id);
    toast.success("Tarea eliminada");
    onSaved();
    onClose();
  };
  const toast = useToast();
  const [wsId, setWsId] = useState(workspaceId ?? workspaces?.[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("media");
  const [status, setStatus] = useState<TaskStatus>("pendiente");
  const [dueDate, setDueDate] = useState("");
  const [tags, setTags] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [error, setError] = useState<string | null>(null);

  const members = useMemo(
    () => (wsId ? WorkspaceService.members(wsId) : []),
    [wsId, open]
  );

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (task) {
      setWsId(task.workspaceId);
      setTitle(task.title);
      setDescription(task.description);
      setPriority(task.priority);
      setStatus(task.status);
      setDueDate(task.dueDate ?? "");
      setTags(task.tags.join(", "));
      setAssignedTo(task.assignedTo ?? "");
    } else {
      setWsId(workspaceId ?? workspaces?.[0]?.id ?? "");
      setTitle("");
      setDescription("");
      setPriority("media");
      setStatus(defaultStatus ?? "pendiente");
      setDueDate("");
      setTags("");
      setAssignedTo("");
    }
  }, [open, task, defaultStatus, workspaceId, workspaces]);

  const submit = () => {
    setError(null);
    const payload: TaskInput = {
      title,
      description,
      priority,
      status,
      dueDate: dueDate || null,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      workspaceId: wsId,
      assignedTo: assignedTo || null,
    };
    try {
      if (task) {
        TaskService.update(task.id, payload);
        toast.success("Tarea actualizada");
      } else {
        TaskService.create(payload);
        toast.success("Tarea creada");
      }
      onSaved();
      onClose();
    } catch (err) {
      setError(
        err instanceof ServiceError ? err.message : "No se pudo guardar la tarea."
      );
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={task ? "Editar tarea" : "Nueva tarea"}
      description={
        task ? "Actualiza los detalles de la tarea." : "Añade una tarea al tablero."
      }
      size="lg"
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          <div>
            {task && (
              <Button variant="danger" onClick={remove}>
                Eliminar
              </Button>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={submit}>{task ? "Guardar" : "Crear tarea"}</Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {workspaces && !task && (
          <Select
            label="Espacio de trabajo"
            value={wsId}
            onChange={(e) => setWsId(e.target.value)}
          >
            {workspaces.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </Select>
        )}
        <Input
          label="Título"
          placeholder="¿Qué hay que hacer?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={error}
          autoFocus
        />
        <Textarea
          label="Descripción"
          placeholder="Detalles, contexto, criterios de aceptación…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Prioridad"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </Select>
          <Select
            label="Estado"
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
          >
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </Select>
          <Input
            type="date"
            label="Fecha límite"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <Select
            label="Asignar a"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
          >
            <option value="">Sin asignar</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>
        </div>
        <Input
          label="Etiquetas"
          placeholder="frontend, urgente, diseño"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          hint="Separadas por comas."
        />
      </div>
    </Modal>
  );
}
