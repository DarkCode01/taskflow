import { render, screen } from "@testing-library/react";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import type { PublicUser, Task } from "@/types";

const user: PublicUser = {
  id: "u1",
  name: "Alex Rivera",
  email: "alex@test.com",
  avatarColor: "#c6ff3d",
  createdAt: new Date().toISOString(),
};

function makeTask(overrides: Partial<Task>): Task {
  const now = new Date().toISOString();
  return {
    id: "t1",
    title: "Tarea de prueba",
    description: "",
    priority: "media",
    dueDate: null,
    status: "pendiente",
    tags: [],
    workspaceId: "ws1",
    assignedTo: "u1",
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

describe("TaskBoard", () => {
  it("renderiza las tres columnas de estado", () => {
    render(
      <TaskBoard
        tasks={[]}
        usersById={{}}
        onMove={jest.fn()}
        onEdit={jest.fn()}
      />
    );

    expect(screen.getByText("Pendiente")).toBeInTheDocument();
    expect(screen.getByText("En progreso")).toBeInTheDocument();
    expect(screen.getByText("Completada")).toBeInTheDocument();
  });

  it("coloca cada tarea en la columna correspondiente a su estado", () => {
    const tasks = [
      makeTask({ id: "a", title: "Pendiente A", status: "pendiente" }),
      makeTask({ id: "b", title: "Hecha B", status: "completada" }),
    ];

    render(
      <TaskBoard
        tasks={tasks}
        usersById={{ u1: user }}
        onMove={jest.fn()}
        onEdit={jest.fn()}
      />
    );

    expect(screen.getByText("Pendiente A")).toBeInTheDocument();
    expect(screen.getByText("Hecha B")).toBeInTheDocument();
  });
});
