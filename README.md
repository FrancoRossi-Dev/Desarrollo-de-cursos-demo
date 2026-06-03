# Gestor de Solicitudes de Compra — UTE

Intranet prototype for the training department of UTE (Uruguay's state electricity company). The system covers the full lifecycle of a procurement request: from submission by a staff member, through assignment and processing by technicians, to approval or rejection by a manager.

Built as a client demo mockup. All UI copy in Spanish (es-UY).

---

## What it demonstrates

### Role-based workflow across three personas

The app has three distinct views, each reflecting a different role in the procurement chain:

- **Funcionario** (`/user-view`) — submits purchase requests for training materials, courses, meals, printing, or lodging. Can track their own requests, edit or cancel them while still pending, and see all requests from their department.
- **Técnico en Desarrollo** (`/admin-view`) — manager dashboard. Receives incoming requests with a "Nuevo" badge, assigns them to technicians (which transitions the state), approves or rejects items in treatment, and monitors upcoming contract expirations.
- **Técnico en Formación** (`/tecnico-view`) — sees only the cases assigned to them, logs advancement notes via a modal form.

A role-selection homepage (`/`) lets a reviewer switch between personas without any login flow.

### Full procurement lifecycle in mock state

Every interaction in the demo is wired to in-memory state via Nanostores, so changes persist across views within a session:

1. Funcionario creates a request → appears as **Pendiente** in admin view with a "Nuevo" badge
2. Admin assigns a técnico → transitions to **En tratamiento**, visible in técnico view
3. Técnico logs an advancement note
4. Admin approves or rejects → request finalizes; funcionario sees it in "Finalizadas"

### Five request types, one polymorphic form

A single 3-step modal form (`NuevaSolicitudFlow`) handles all five procurement types (course, material, printing, meal, lodging) with type-discriminated state and conditional fields per type. The form supports both create and edit modes; the edit path is only available while the request is still unassigned.

### CRUD object manager

`ObjetosCompraManager` is a full client-side CRUD table for procurement line items — filterable by type, paginated, with inline delete confirmation and a shared form component for create/edit.

### Próximos Vencimientos tracker

A separate dataset tracks recurring purchases with expiration urgency levels (inminente / próximo / lejano). The admin panel surfaces urgency counts as colored badges and renders per-row left-border coloring in the table.

---

## Architecture

### Astro island architecture

Pages are `.astro` files (zero JS shipped by default). React components are opt-in islands hydrated with `client:load` only where interactivity is needed. Static layout, breadcrumbs, and the hero card ship as pure HTML.

### Three-layer design token system

Styles are organized in three layers with a strict no-bypassing rule:

| Layer | Location | Contains |
|---|---|---|
| Primitives | `context/tokens.css` → `:root` in `global.css` | Raw color scales, spacing steps, type sizes |
| Semantic tokens | `@theme` in `global.css` | Named roles (`--color-cta-default`, `--color-surface-section`) mapped to primitives via `var()` |
| Component styles | Component files | Use semantic tokens only — never primitives, never hardcoded hex |

Tailwind CSS v4 consumes the semantic layer via `@theme`, so utility classes like `bg-cta-default` map to the same token as hand-written CSS.

### Flat data layer, no backend

Mock data lives in `src/data/seeds/` as typed TypeScript arrays. Each entity module re-exports a spread copy of its seed (preventing mutation aliasing) and exposes named query functions (`getTransaccionesByFuncionario`, `getObjetosByTipo`, etc.) and mutation helpers (`addTransaccion`, `aprobarTransaccion`). Nanostores sync mutations across islands within a session.

---

## Stack

| | |
|---|---|
| Framework | Astro 6 |
| UI components | React 19 (islands only) |
| Styling | Tailwind CSS v4 + custom design token system |
| State | Nanostores |
| Language | TypeScript (strict) |
| Icons | Lucide React |
