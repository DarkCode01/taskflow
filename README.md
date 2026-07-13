# TaskFlow

Espacio de trabajo colaborativo para organizar **tareas, equipos y proyectos**, con una
experiencia premium inspirada en el lenguaje visual de la fintech moderna:
tema oscuro, tipografía editorial de gran tamaño y un único acento lima eléctrico.

Prototipo **100% frontend**: toda la persistencia ocurre en `localStorage` del
navegador. La capa de `services/` encapsula la lógica de negocio (clases
orientadas a objetos) simulando una API REST — es el punto por el que un backend
real se conectaría en producción.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (design tokens en `globals.css`)
- **Geist** (`next/font`) para la tipografía
- **@hello-pangea/dnd** para el tablero Kanban con arrastrar y soltar
- Persistencia en **localStorage** (sin backend)

## Instalación y ejecución

```bash
npm install
npm run dev      # http://localhost:3000
```

Otros comandos:

```bash
npm run build    # build de producción
npm start        # servir el build
```

> Sugerencia: entra en **Ajustes → Cargar demo** para poblar la app con un
> equipo, espacios y tareas de ejemplo.

## Estructura

```
src/
  app/
    (auth)/            # login y register (hero editorial a pantalla partida)
    (app)/             # zona protegida: dashboard, board, workspaces, profile, settings
    layout.tsx         # providers globales (Auth, Toast) + fuentes
    globals.css        # sistema de diseño (tokens, animaciones)
  components/
    ui/                # Button, Card, Input, Modal, Toast, Badge, Skeleton,
                       # EmptyState, Dropdown, SearchInput, Table, Avatar, icons
    layout/            # Sidebar, Navbar, PageHeader, Fab
    tasks/             # TaskBoard (Kanban), TaskCard, TaskFormModal, TaskFilters
    workspaces/        # WorkspaceCard, MemberList, TeamProgress
    charts/            # StatCard (contador animado), ProgressRing, BarChart
  services/            # UserService, TaskService, WorkspaceService (clases CRUD)
  context/             # AuthContext, ToastContext
  types/               # interfaces y enums (User, Task, Workspace)
  utils/               # storage (localStorage SSR-safe), id, validation, seed
  hooks/               # useCountUp, useWorkspaceData
```

## Módulos

### 1. Gestión de usuarios (`UserService`)
- Registro, login, logout, sesión activa y edición de perfil.
- Validaciones: email único y con formato válido, contraseña ≥ 6 caracteres,
  campos obligatorios.
- Rutas protegidas: sin sesión se redirige a `/login`.

### 2. Gestión de tareas (`TaskService`)
- Interface `Task`: título, descripción, prioridad, fecha límite, estado,
  etiquetas, `workspaceId` y `assignedTo`.
- CRUD + filtros por estado, prioridad y etiqueta + búsqueda.
- Tablero Kanban por estado con **drag & drop** entre columnas.
- Formulario de creación/edición en modal.

### 3. Espacios de trabajo colaborativos (`WorkspaceService`)
- Interface `Workspace`: nombre, propietario y lista de miembros.
- Crear espacio, añadir/quitar miembros (por email o nombre), eliminar espacio.
- Progreso del equipo: % de tareas completadas por miembro.
- Dashboard general: resumen de mis tareas y espacios.

## Sistema de diseño

| Token | Valor |
| --- | --- |
| Fondo | `#0A0A0A` (negro puro) |
| Superficies | `#121212` / `#1A1A1A` |
| Texto | `#FFFFFF` / `#A1A1A1` |
| Acento | `#C6FF3D` (lima eléctrica) |
| Radio | 16–28px (tarjetas grandes redondeadas) |
| Motion | transiciones de 200–300ms, contadores animados, card lift en hover |

## Nota sobre el backend

El backend y la base de datos **no se implementan**: se documentan como diseño
conceptual (diagrama ER, diagrama de clases de la "API" y arquitectura general).
La capa `src/services/` es la lógica de negocio orientada a objetos que se
conectaría a ese backend real sustituyendo `localStorage` por llamadas HTTP.
