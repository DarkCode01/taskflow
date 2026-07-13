import { readRaw, STORAGE_KEYS, writeRaw } from "@/utils/storage";
import { UserService } from "@/services/UserService";
import { WorkspaceService } from "@/services/WorkspaceService";
import { TaskService } from "@/services/TaskService";
import type { Priority, TaskStatus } from "@/types";

function daysFromNow(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

/**
 * Populates localStorage with a demo account, teammates, a workspace and a
 * rich set of tasks — used for the "cargar datos de ejemplo" flow so the app
 * looks alive in demos. Logs in the demo user and returns its credentials.
 */
export function seedDemoData(): { email: string; password: string } {
  const password = "demo123";

  const owner = UserService.register({
    name: "Alex Rivera",
    email: "alex@taskflow.app",
    password,
  });
  const maria = UserService.register({
    name: "María Gómez",
    email: "maria@taskflow.app",
    password,
  });
  const juan = UserService.register({
    name: "Juan Torres",
    email: "juan@taskflow.app",
    password,
  });

  // Re-login as owner (register logs in the last-created user).
  UserService.login({ email: owner.email, password });

  const product = WorkspaceService.create({
    name: "Lanzamiento Producto",
    description: "Todo lo necesario para el lanzamiento del MVP.",
    ownerId: owner.id,
  });
  WorkspaceService.addMember(product.id, maria.email);
  WorkspaceService.addMember(product.id, juan.email);

  const marketing = WorkspaceService.create({
    name: "Growth & Marketing",
    description: "Campañas, contenido y adquisición.",
    ownerId: owner.id,
  });
  WorkspaceService.addMember(marketing.id, maria.email);

  const members = [owner.id, maria.id, juan.id];
  type Seed = [
    string,
    Priority,
    TaskStatus,
    string[],
    number,
    number,
    string
  ];
  const seeds: Array<[string, Seed[]]> = [
    [
      product.id,
      [
        ["Diseñar sistema de diseño", "alta", "completada", ["diseño"], 0, -3, "Tokens, componentes y guía visual."],
        ["Configurar autenticación", "alta", "en_progreso", ["backend", "auth"], 1, 2, "Registro, login y sesiones."],
        ["Implementar tablero Kanban", "alta", "en_progreso", ["frontend"], 0, 3, "Drag & drop entre columnas."],
        ["Pruebas end-to-end", "media", "pendiente", ["qa"], 2, 5, "Cobertura de los flujos críticos."],
        ["Escribir documentación", "baja", "pendiente", ["docs"], 1, 7, "README y guía de contribución."],
        ["Revisión de accesibilidad", "media", "pendiente", ["a11y"], 0, 6, "Contraste, foco y navegación por teclado."],
        ["Optimizar rendimiento", "media", "completada", ["frontend"], 2, -1, "Lighthouse por encima de 90."],
      ],
    ],
    [
      marketing.id,
      [
        ["Calendario editorial Q3", "media", "en_progreso", ["contenido"], 1, 4, "Planificar publicaciones del trimestre."],
        ["Landing page de espera", "alta", "pendiente", ["web"], 0, 2, "Captura de leads previa al lanzamiento."],
        ["Campaña de email", "baja", "completada", ["email"], 1, -2, "Secuencia de bienvenida."],
      ],
    ],
  ];

  for (const [workspaceId, list] of seeds) {
    for (const [title, priority, status, tags, memberIdx, due, description] of list) {
      TaskService.create({
        title,
        description,
        priority,
        status,
        tags,
        workspaceId,
        assignedTo: members[memberIdx],
        dueDate: daysFromNow(due),
      });
    }
  }

  writeRaw(STORAGE_KEYS.seeded, "1");
  return { email: owner.email, password };
}

export function hasSeeded(): boolean {
  return readRaw(STORAGE_KEYS.seeded) === "1";
}
