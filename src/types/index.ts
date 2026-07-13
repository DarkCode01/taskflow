export type Priority = "alta" | "media" | "baja";
export type TaskStatus = "pendiente" | "en_progreso" | "completada";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatarColor: string;
  createdAt: string;
}

/** User shape safe to expose (no password). */
export type PublicUser = Omit<User, "password">;

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
  status: TaskStatus;
  tags: string[];
  workspaceId: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Workspace {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  memberIds: string[];
  createdAt: string;
}

export interface TaskFilter {
  status?: TaskStatus;
  priority?: Priority;
  tag?: string;
  workspaceId?: string;
  assignedTo?: string;
  search?: string;
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  pendiente: "Pendiente",
  en_progreso: "En progreso",
  completada: "Completada",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja",
};

export const STATUS_ORDER: TaskStatus[] = [
  "pendiente",
  "en_progreso",
  "completada",
];
