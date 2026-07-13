"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { PublicUser, Task, Workspace } from "@/types";
import { UserService } from "@/services/UserService";
import { TaskService } from "@/services/TaskService";
import { WorkspaceService } from "@/services/WorkspaceService";
import { useAuth } from "@/context/AuthContext";

/**
 * Loads the current user's workspaces, all their tasks, and a users lookup
 * map from localStorage (client-only). Returns a `reload` to refetch after
 * mutations.
 */
export function useWorkspaceData() {
  const { user } = useAuth();
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(() => {
    if (!user) return;
    const ws = WorkspaceService.listMyWorkspaces(user.id);
    setWorkspaces(ws);
    const ids = new Set(ws.map((w) => w.id));
    setTasks(TaskService.list().filter((t) => ids.has(t.workspaceId)));
    setUsers(UserService.list());
    setLoaded(true);
  }, [user]);

  useEffect(() => {
    reload();
  }, [reload]);

  const usersById = useMemo(
    () => Object.fromEntries(users.map((u) => [u.id, u])),
    [users]
  );

  return { workspaces, tasks, users, usersById, loaded, reload };
}
