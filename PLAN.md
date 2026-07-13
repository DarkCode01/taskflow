# Plan para construir TaskFlow con Claude Code

Objetivo: generar un prototipo **100% frontend** (React + TypeScript, persistencia en `localStorage`) que implemente los 3 módulos exigidos, siguiendo los 3 sprints definidos. Todo lo de backend/BD queda solo documentado (UML/ER), no se implementa.

## 0. Preparación (antes de abrir Claude Code)

1. Crea una carpeta local, ej. `taskflow/`.
2. Abre una terminal en esa carpeta y ejecuta `claude` (Claude Code) — o ábrela desde VS Code con la extensión de Claude Code.
3. Ten a mano este plan para copiar los prompts por fases.

## 1. Prompt inicial (setup del proyecto)

```
Crea un proyecto React + TypeScript con Vite llamado "taskflow".
Instala y configura Tailwind CSS y React Router.
Crea esta estructura de carpetas:
- src/components/ (UI reutilizable)
- src/pages/ (vistas: Login, Register, Dashboard, Workspace, TaskBoard)
- src/services/ (TaskService, UserService, WorkspaceService — lógica de negocio, sin UI)
- src/context/ (AuthContext, WorkspaceContext)
- src/types/ (interfaces TypeScript: User, Task, Workspace)
- src/utils/ (helpers de localStorage)

Los "services" deben ser clases (no solo funciones sueltas) que encapsulen
las operaciones CRUD contra localStorage, simulando lo que sería una API REST.
No implementes backend real: todo el guardado es en localStorage.
```

## 2. Sprint 1 — Módulo de gestión de usuarios

```
Implementa el módulo de gestión de usuarios en el proyecto taskflow:
- UserService: register(), login(), logout(), getCurrentUser(), updateProfile()
  usando localStorage como "base de datos" simulada.
- Páginas: Register, Login, Profile.
- AuthContext para manejar sesión activa.
- Rutas protegidas: si no hay usuario logueado, redirigir a /login.
- Validaciones: email único, contraseña mínimo 6 caracteres, campos requeridos.
- UI limpia con Tailwind, responsive.
```

## 3. Sprint 2 — Módulo de gestión de tareas

```
Implementa el módulo de tareas en taskflow:
- Interface Task: id, título, descripción, prioridad (alta/media/baja),
  fecha límite, estado (pendiente/en_progreso/completada), etiquetas, workspaceId, assignedTo.
- TaskService: create, update, delete, list, filterByStatus, filterByPriority.
- Página TaskBoard con vista tipo kanban (columnas por estado) y drag & drop
  simple entre columnas (usa react-beautiful-dnd o similar liviano).
- Formulario de creación/edición de tarea (modal).
- Filtros por prioridad y etiqueta.
```

## 4. Sprint 3 — Módulo de workspaces + pruebas

```
Implementa el módulo de espacios de trabajo colaborativos en taskflow:
- Interface Workspace: id, nombre, ownerId, miembros (array de userIds).
- WorkspaceService: create, addMember (simulado por username/email), removeMember,
  listMyWorkspaces.
- Página Workspace: lista de miembros, tablero de tareas del workspace,
  progreso del equipo (% de tareas completadas por miembro).
- Dashboard general: resumen de mis tareas en todos los workspaces.

Luego:
- Agrega pruebas con Jest + React Testing Library para:
  - UserService (registro y login)
  - TaskService (crear y cambiar estado de tarea)
  - Render del TaskBoard
- Corrige cualquier bug encontrado durante las pruebas.
- Revisa responsividad general y pequeños detalles de UI.
```

## 5. Cierre y evidencias para el informe

```
Genera un README.md para taskflow con:
- Descripción del proyecto y problemática que resuelve
- Instrucciones de instalación y ejecución (npm install, npm run dev)
- Estructura de carpetas explicada
- Lista de funcionalidades implementadas por módulo

Toma capturas de pantalla de: Login, Register, Dashboard, TaskBoard (kanban),
Workspace con miembros. Guárdalas en una carpeta /screenshots.
```

## 6. Checklist de verificación antes de grabar el video

- [ ] Registro y login funcionan y persisten al recargar la página
- [ ] Se pueden crear, editar, mover y eliminar tareas
- [ ] Se puede crear un workspace y "agregar" miembros
- [ ] El dashboard muestra el progreso correctamente
- [ ] No hay errores en consola
- [ ] La UI se ve bien en pantalla completa y en móvil (responsive)
- [ ] Las pruebas (`npm test`) pasan

## Notas para el informe

- El backend/BD **no se implementa**: se documenta como diseño conceptual
  (diagrama ER, diagrama de clases de "API", diagrama de arquitectura general)
  para mostrar cómo se conectaría este frontend con un sistema real en producción.
- La capa de `services/` en el frontend es la que se documenta como
  "lógica de negocio orientada a objetos" en el informe.
