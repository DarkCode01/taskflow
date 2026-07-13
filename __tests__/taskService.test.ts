import { TaskService } from "@/services/TaskService";
import { ServiceError } from "@/services/UserService";

const WS = "ws-1";

describe("TaskService", () => {
  it("crea una tarea con los valores por defecto", () => {
    const task = TaskService.create({ title: "Escribir informe", workspaceId: WS });

    expect(task.id).toBeTruthy();
    expect(task.status).toBe("pendiente");
    expect(task.priority).toBe("media");
    expect(TaskService.list({ workspaceId: WS })).toHaveLength(1);
  });

  it("exige un título no vacío", () => {
    expect(() => TaskService.create({ title: "   ", workspaceId: WS })).toThrow(
      ServiceError
    );
  });

  it("cambia el estado de una tarea con moveStatus", () => {
    const task = TaskService.create({ title: "Mover", workspaceId: WS });
    const moved = TaskService.moveStatus(task.id, "completada");

    expect(moved.status).toBe("completada");
    expect(TaskService.getById(task.id)?.status).toBe("completada");
    expect(TaskService.filterByStatus("completada", WS)).toHaveLength(1);
    expect(TaskService.filterByStatus("pendiente", WS)).toHaveLength(0);
  });

  it("filtra por prioridad y por etiqueta", () => {
    TaskService.create({ title: "Alta", workspaceId: WS, priority: "alta", tags: ["urgente"] });
    TaskService.create({ title: "Baja", workspaceId: WS, priority: "baja" });

    expect(TaskService.filterByPriority("alta", WS)).toHaveLength(1);
    expect(TaskService.filterByTag("urgente", WS)).toHaveLength(1);
  });

  it("elimina una tarea", () => {
    const task = TaskService.create({ title: "Borrar", workspaceId: WS });
    TaskService.delete(task.id);
    expect(TaskService.getById(task.id)).toBeNull();
  });
});
