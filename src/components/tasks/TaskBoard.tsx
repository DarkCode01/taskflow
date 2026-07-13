"use client";

import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import type { PublicUser, Task, TaskStatus } from "@/types";
import { STATUS_LABELS, STATUS_ORDER } from "@/types";
import { TaskCard } from "@/components/tasks/TaskCard";
import { IconPlus } from "@/components/ui/icons";
import { cn } from "@/utils/cn";

const COLUMN_ACCENT: Record<TaskStatus, string> = {
  pendiente: "var(--color-baja)",
  en_progreso: "var(--color-media)",
  completada: "var(--color-accent)",
};

export function TaskBoard({
  tasks,
  usersById,
  onMove,
  onEdit,
  onAdd,
}: {
  tasks: Task[];
  usersById: Record<string, PublicUser>;
  onMove: (taskId: string, status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onAdd?: (status: TaskStatus) => void;
}) {
  const columns = STATUS_ORDER.map((status) => ({
    status,
    items: tasks.filter((t) => t.status === status),
  }));

  const handleDragEnd = (result: DropResult) => {
    const { destination, draggableId } = result;
    if (!destination) return;
    const status = destination.droppableId as TaskStatus;
    onMove(draggableId, status);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {columns.map((col) => (
          <Droppable droppableId={col.status} key={col.status}>
            {(provided, snapshot) => (
              <div
                className={cn(
                  "flex min-h-[60px] flex-col rounded-3xl border-2 border-[var(--color-border)] bg-[var(--color-surface)]/60 p-3 transition-colors duration-200",
                  snapshot.isDraggingOver &&
                    "border-[var(--color-accent)] bg-[var(--color-surface)]"
                )}
              >
                <div className="flex items-center justify-between px-2 py-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2 rounded-full"
                      style={{ background: COLUMN_ACCENT[col.status] }}
                    />
                    <h3 className="text-sm font-semibold text-white">
                      {STATUS_LABELS[col.status]}
                    </h3>
                    <span className="rounded-full bg-[var(--color-surface-3)] px-2 py-0.5 text-xs font-medium text-[var(--color-muted)]">
                      {col.items.length}
                    </span>
                  </div>
                  {onAdd && (
                    <button
                      onClick={() => onAdd(col.status)}
                      aria-label="Añadir tarea"
                      className="flex size-7 items-center justify-center rounded-lg text-[var(--color-faint)] transition-colors hover:bg-[var(--color-surface-3)] hover:text-white"
                    >
                      <IconPlus className="size-4" />
                    </button>
                  )}
                </div>

                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex flex-1 flex-col gap-3 p-1"
                >
                  {col.items.map((task, index) => (
                    <Draggable
                      draggableId={task.id}
                      index={index}
                      key={task.id}
                    >
                      {(dragProvided, dragSnapshot) => (
                        <div
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          {...dragProvided.dragHandleProps}
                        >
                          <TaskCard
                            task={task}
                            assignee={
                              task.assignedTo
                                ? usersById[task.assignedTo]
                                : null
                            }
                            onClick={() => onEdit(task)}
                            dragging={dragSnapshot.isDragging}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                  {col.items.length === 0 && !snapshot.isDraggingOver && (
                    <p className="px-2 py-8 text-center text-sm text-[var(--color-faint)]">
                      Sin tareas
                    </p>
                  )}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
