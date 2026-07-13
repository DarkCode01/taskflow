# TaskFlow — Next.js implementation plan

## Context

The repo (`notas.do`) currently contains only `PLAN.md`: a Spanish college-assignment brief for **TaskFlow**, a 100% frontend task-management prototype with three required modules (users, tasks, workspaces), persisted in `localStorage`, delivered over three sprints. A second brief (`design.md`) demands a premium dark, neo-brutalist / editorial fintech aesthetic inspired by UGLYCASH.

The goal is to build TaskFlow as a **Next.js (App Router) + TypeScript** app that:

- keeps the assignment's hard constraint — **no real backend; all persistence in `localStorage`**, business logic in OOP `services/` classes that simulate a REST API (this is the layer documented as "lógica de negocio" in the informe);
- applies the `design.md` design system: pure black `#0A0A0A`, white type, single **electric-lime accent `#C6FF3D`**, oversized editorial typography, large rounded cards, smooth 200–300ms motion;
- ships in **Spanish** UI copy;
- includes **Jest + React Testing Library** tests for the services and the TaskBoard.

Confirmed decisions: localStorage-only (all pages client components, no `/api` routes) · Spanish UI · accent `#C6FF3D` · Jest + RTL.

## Architecture & constraints

- **Next.js App Router**, but used as a client-rendered SPA-style app: pages are `"use client"`, data lives in `localStorage`, guarded by an `AuthContext`. No server components fetch data, no route handlers, no DB — backend stays conceptual (documented as ER/UML in README/informe).
- `localStorage` is browser-only, so every read must be SSR-safe (guard `typeof window`, read inside `useEffect`/event handlers, never during render/module load). A `storage.ts` helper centralizes this.
- Services are **classes** (per PLAN.md), instantiated as singletons, encapsulating CRUD against `localStorage` with stable storage keys and JSON (de)serialization.

## Proposed structure

```
app/
  layout.tsx            # <html>, fonts, <ThemeProvider>, <ToastProvider>, global providers
  globals.css           # design tokens (CSS vars) + Tailwind layers
  page.tsx              # redirect -> /dashboard (or /login if no session)
  (auth)/login/page.tsx
  (auth)/register/page.tsx
  (app)/layout.tsx      # protected shell: Sidebar + Navbar, redirect to /login if no user
  (app)/dashboard/page.tsx
  (app)/workspaces/page.tsx
  (app)/workspaces/[id]/page.tsx   # members + team progress + board
  (app)/board/page.tsx             # personal kanban (all my tasks)
  (app)/profile/page.tsx
  (app)/settings/page.tsx
src/
  components/
    ui/          # Button, Input, Card, Modal, Dropdown, Toast, Skeleton, EmptyState, Badge, Avatar, SearchInput
    layout/      # Navbar, Sidebar, PageHeader, Fab
    tasks/       # TaskBoard, TaskColumn, TaskCard, TaskFormModal, TaskFilters
    workspaces/  # WorkspaceCard, MemberList, TeamProgress
    charts/      # StatCard (animated counter), ProgressRing, MiniBarChart (lightweight, no heavy dep)
  services/      # UserService, TaskService, WorkspaceService (classes)
  context/       # AuthContext, WorkspaceContext, ToastContext
  types/         # user.ts, task.ts, workspace.ts (shared interfaces + enums)
  utils/         # storage.ts (SSR-safe localStorage), id.ts (uuid), validation.ts, seed.ts
  hooks/         # useLocalStorage, useTasks, useAuth
__tests__/       # userService, taskService, taskboard
```

## Design system (from design.md)

Implement as CSS variables in `globals.css`, consumed via Tailwind theme extension:

- `--bg: #0A0A0A`, `--surface: #141414`, `--surface-2: #1C1C1C`, `--border: #262626`
- `--text: #FFFFFF`, `--text-muted: #A1A1A1`
- `--accent: #C6FF3D`, `--accent-ink: #0A0A0A` (text on accent)
- semantic: priority alta `#FF5C5C`, media `#FFB020`, baja `#7C7C7C`; estado done = accent
- radius scale up to `24px` (`rounded-3xl`), soft shadows only on modals/fab
- **Font: Geist** via `next/font` (`geist` package) with a bold display weight for oversized headings
- Motion: Tailwind `transition` 200–300ms; card lift on hover (`translate-y`, subtle shadow); animated counters in StatCard via a small `useCountUp` hook; loading skeletons; toast slide/fade.

Reusable primitives to build once and reuse everywhere (avoid re-styling ad hoc): `Button` (variants: primary=accent, ghost, danger), `Card`, `Modal`, `Input`, `Badge`, `EmptyState`, `Skeleton`, `Toast`.

## Data model (`src/types/`)

- `User`: `id, name, email, password, avatarColor, createdAt`
- `Task`: `id, title, description, priority: 'alta'|'media'|'baja', dueDate, status: 'pendiente'|'en_progreso'|'completada', tags: string[], workspaceId, assignedTo (userId), createdAt`
- `Workspace`: `id, name, ownerId, memberIds: string[], createdAt`

Storage keys: `taskflow:users`, `taskflow:tasks`, `taskflow:workspaces`, `taskflow:session`.

## Services (classes, `src/services/`)

- **UserService**: `register(data)` (validate: email único, password ≥ 6, required), `login(email,password)`, `logout()`, `getCurrentUser()`, `updateProfile(patch)`. Session = current userId in `taskflow:session`.
- **TaskService**: `create`, `update`, `delete`, `list(filter?)`, `filterByStatus`, `filterByPriority`, `filterByTag`, `moveStatus(id, status)` (used by drag & drop).
- **WorkspaceService**: `create`, `addMember(workspaceId, emailOrUsername)` (simulated lookup in users), `removeMember`, `listMyWorkspaces(userId)`, `teamProgress(workspaceId)` (% completed per member).

All methods are synchronous over `localStorage` but shaped like an async API is easy to add later; keep them returning plain values for simple tests.

## Build order (mirrors PLAN.md sprints)

1. **Setup**: `create-next-app` (TS, Tailwind, App Router, ESLint), add Geist font, design tokens, UI primitives, `storage.ts`, providers (Auth/Toast) in `app/layout.tsx`, seed helper. Root redirect + protected `(app)/layout.tsx`.
2. **Sprint 1 — Usuarios**: `UserService`, `AuthContext`, Login/Register/Profile pages, route protection, validations, toasts on errors.
3. **Sprint 2 — Tareas**: `TaskService`, TaskBoard kanban with columns by estado, drag & drop between columns (use **@hello-pangea/dnd** — maintained fork of react-beautiful-dnd, React 18/19 compatible; PLAN's `react-beautiful-dnd` is unmaintained), `TaskFormModal` create/edit, filters by prioridad/etiqueta.
4. **Sprint 3 — Workspaces + Dashboard + tests**: `WorkspaceService`, workspace list + detail (members, board, team progress ring), general Dashboard (StatCards with animated counters, my tasks across workspaces, recent activity, empty states). Then Jest + RTL tests + bug fixes + responsive pass.
5. **Cierre**: `README.md` (descripción, instalación `npm install`/`npm run dev`, estructura, funcionalidades por módulo, nota sobre backend conceptual/ER), `/screenshots` folder placeholder.

## Key files to create (representative)

- `app/layout.tsx`, `app/globals.css`, `app/(app)/layout.tsx` — shell + tokens + guard
- `src/utils/storage.ts` — the SSR-safe localStorage boundary (single source of truth; reused by all services)
- `src/services/UserService.ts`, `TaskService.ts`, `WorkspaceService.ts`
- `src/context/AuthContext.tsx`, `ToastContext.tsx`
- `src/components/tasks/TaskBoard.tsx`, `TaskFormModal.tsx`
- `src/components/ui/*` primitives
- `__tests__/userService.test.ts`, `taskService.test.ts`, `taskboard.test.tsx`
- `jest.config.js`, `jest.setup.ts` (jsdom, `@testing-library/jest-dom`), `README.md`

## Dependencies

- runtime: `next`, `react`, `react-dom`, `geist`, `@hello-pangea/dnd`, `clsx`, `uuid` (or `crypto.randomUUID`)
- Tailwind (via create-next-app)
- dev/test: `jest`, `jest-environment-jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `@types/jest`, `ts-node`
- Charts kept dependency-free (hand-rolled SVG `ProgressRing` / `MiniBarChart`) to stay lightweight; revisit only if richer charts are needed.

## Verification

- `npm run dev` → manually walk the PLAN.md checklist:
  - register + login persist across reload (F5); protected routes redirect to `/login` when logged out
  - create / edit / drag between columns / delete tasks; filters work
  - create workspace, add member by email, see team progress %
  - dashboard shows correct aggregate progress
  - no console errors; responsive (desktop + mobile widths)
- `npm test` → services + TaskBoard tests pass.
- `npm run build` → confirms no SSR/`localStorage`-during-render leaks (build fails if a client-only access runs on the server).
- Optionally capture screenshots (Login, Register, Dashboard, TaskBoard, Workspace) into `/screenshots` for the informe.

## Open follow-ups (not blockers)

- Seed data toggle (a "cargar datos de ejemplo" button in settings) to make the demo/video look full.
- Conceptual backend docs (ER + class + architecture diagrams) — text placeholders in README; actual diagrams produced separately for the informe.
