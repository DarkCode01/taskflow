import type { PublicUser, Workspace } from "@/types";
import { readJSON, STORAGE_KEYS, writeJSON } from "@/utils/storage";
import { uid } from "@/utils/id";
import { ServiceError, UserService } from "@/services/UserService";
import { TaskService } from "@/services/TaskService";

export interface WorkspaceInput {
  name: string;
  description?: string;
  ownerId: string;
}

export interface MemberProgress {
  user: PublicUser;
  total: number;
  completed: number;
  percent: number;
}

/** Simulated REST workspace API over localStorage. */
class WorkspaceServiceClass {
  private all(): Workspace[] {
    return readJSON<Workspace[]>(STORAGE_KEYS.workspaces, []);
  }

  private persist(workspaces: Workspace[]): void {
    writeJSON(STORAGE_KEYS.workspaces, workspaces);
  }

  create(input: WorkspaceInput): Workspace {
    const name = input.name.trim();
    if (!name) throw new ServiceError("El nombre es obligatorio.");
    if (!input.ownerId) throw new ServiceError("Falta el propietario.");

    const workspace: Workspace = {
      id: uid(),
      name,
      description: input.description?.trim() ?? "",
      ownerId: input.ownerId,
      memberIds: [input.ownerId],
      createdAt: new Date().toISOString(),
    };
    const workspaces = this.all();
    workspaces.push(workspace);
    this.persist(workspaces);
    return workspace;
  }

  update(id: string, patch: Partial<Pick<Workspace, "name" | "description">>): Workspace {
    const workspaces = this.all();
    const idx = workspaces.findIndex((w) => w.id === id);
    if (idx === -1) throw new ServiceError("Espacio no encontrado.");
    if (patch.name !== undefined) {
      const name = patch.name.trim();
      if (!name) throw new ServiceError("El nombre es obligatorio.");
      workspaces[idx].name = name;
    }
    if (patch.description !== undefined)
      workspaces[idx].description = patch.description.trim();
    this.persist(workspaces);
    return workspaces[idx];
  }

  addMember(workspaceId: string, emailOrName: string): Workspace {
    const user = UserService.findByEmailOrName(emailOrName);
    if (!user)
      throw new ServiceError(
        "No se encontró ningún usuario con ese email o nombre."
      );
    const workspaces = this.all();
    const ws = workspaces.find((w) => w.id === workspaceId);
    if (!ws) throw new ServiceError("Espacio no encontrado.");
    if (ws.memberIds.includes(user.id))
      throw new ServiceError("Ese usuario ya es miembro.");
    ws.memberIds.push(user.id);
    this.persist(workspaces);
    return ws;
  }

  removeMember(workspaceId: string, userId: string): Workspace {
    const workspaces = this.all();
    const ws = workspaces.find((w) => w.id === workspaceId);
    if (!ws) throw new ServiceError("Espacio no encontrado.");
    if (userId === ws.ownerId)
      throw new ServiceError("No puedes quitar al propietario.");
    ws.memberIds = ws.memberIds.filter((id) => id !== userId);
    this.persist(workspaces);
    return ws;
  }

  remove(id: string): void {
    this.persist(this.all().filter((w) => w.id !== id));
    TaskService.deleteByWorkspace(id);
  }

  getById(id: string): Workspace | null {
    return this.all().find((w) => w.id === id) ?? null;
  }

  listMyWorkspaces(userId: string): Workspace[] {
    return this.all()
      .filter((w) => w.memberIds.includes(userId))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  members(workspaceId: string): PublicUser[] {
    const ws = this.getById(workspaceId);
    if (!ws) return [];
    return ws.memberIds
      .map((id) => UserService.getById(id))
      .filter((u): u is PublicUser => u !== null);
  }

  /** % of completed tasks per member for a workspace. */
  teamProgress(workspaceId: string): MemberProgress[] {
    const tasks = TaskService.list({ workspaceId });
    return this.members(workspaceId).map((user) => {
      const mine = tasks.filter((t) => t.assignedTo === user.id);
      const completed = mine.filter((t) => t.status === "completada").length;
      const total = mine.length;
      return {
        user,
        total,
        completed,
        percent: total === 0 ? 0 : Math.round((completed / total) * 100),
      };
    });
  }
}

export const WorkspaceService = new WorkspaceServiceClass();
