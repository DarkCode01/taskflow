import type { Priority, Task, TaskFilter, TaskStatus } from "@/types";
import { readJSON, STORAGE_KEYS, writeJSON } from "@/utils/storage";
import { uid } from "@/utils/id";
import { ServiceError } from "@/services/UserService";

export interface TaskInput {
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string | null;
  status?: TaskStatus;
  tags?: string[];
  workspaceId: string;
  assignedTo?: string | null;
}

/** Simulated REST task API over localStorage. */
class TaskServiceClass {
  private all(): Task[] {
    return readJSON<Task[]>(STORAGE_KEYS.tasks, []);
  }

  private persist(tasks: Task[]): void {
    writeJSON(STORAGE_KEYS.tasks, tasks);
  }

  create(input: TaskInput): Task {
    const title = input.title.trim();
    if (!title) throw new ServiceError("El título es obligatorio.");
    if (!input.workspaceId)
      throw new ServiceError("La tarea necesita un espacio de trabajo.");

    const now = new Date().toISOString();
    const task: Task = {
      id: uid(),
      title,
      description: input.description?.trim() ?? "",
      priority: input.priority ?? "media",
      dueDate: input.dueDate ?? null,
      status: input.status ?? "pendiente",
      tags: (input.tags ?? []).map((t) => t.trim()).filter(Boolean),
      workspaceId: input.workspaceId,
      assignedTo: input.assignedTo ?? null,
      createdAt: now,
      updatedAt: now,
    };
    const tasks = this.all();
    tasks.push(task);
    this.persist(tasks);
    return task;
  }

  update(id: string, patch: Partial<TaskInput>): Task {
    const tasks = this.all();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw new ServiceError("Tarea no encontrada.");

    const current = tasks[idx];
    const next: Task = {
      ...current,
      ...patch,
      title: patch.title !== undefined ? patch.title.trim() : current.title,
      tags: patch.tags
        ? patch.tags.map((t) => t.trim()).filter(Boolean)
        : current.tags,
      updatedAt: new Date().toISOString(),
    };
    if (!next.title) throw new ServiceError("El título es obligatorio.");
    tasks[idx] = next;
    this.persist(tasks);
    return next;
  }

  delete(id: string): void {
    this.persist(this.all().filter((t) => t.id !== id));
  }

  moveStatus(id: string, status: TaskStatus): Task {
    return this.update(id, { status });
  }

  getById(id: string): Task | null {
    return this.all().find((t) => t.id === id) ?? null;
  }

  list(filter: TaskFilter = {}): Task[] {
    let tasks = this.all();
    if (filter.workspaceId)
      tasks = tasks.filter((t) => t.workspaceId === filter.workspaceId);
    if (filter.status) tasks = tasks.filter((t) => t.status === filter.status);
    if (filter.priority)
      tasks = tasks.filter((t) => t.priority === filter.priority);
    if (filter.tag)
      tasks = tasks.filter((t) => t.tags.includes(filter.tag as string));
    if (filter.assignedTo)
      tasks = tasks.filter((t) => t.assignedTo === filter.assignedTo);
    if (filter.search) {
      const q = filter.search.toLowerCase();
      tasks = tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return tasks.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  filterByStatus(status: TaskStatus, workspaceId?: string): Task[] {
    return this.list({ status, workspaceId });
  }

  filterByPriority(priority: Priority, workspaceId?: string): Task[] {
    return this.list({ priority, workspaceId });
  }

  filterByTag(tag: string, workspaceId?: string): Task[] {
    return this.list({ tag, workspaceId });
  }

  /** Unique tags across a workspace (or all tasks). */
  tagsFor(workspaceId?: string): string[] {
    const tasks = workspaceId ? this.list({ workspaceId }) : this.all();
    return Array.from(new Set(tasks.flatMap((t) => t.tags))).sort();
  }

  /** Delete every task belonging to a workspace (used on workspace removal). */
  deleteByWorkspace(workspaceId: string): void {
    this.persist(this.all().filter((t) => t.workspaceId !== workspaceId));
  }
}

export const TaskService = new TaskServiceClass();
