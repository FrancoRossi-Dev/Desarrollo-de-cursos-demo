# Planned Features — UTE Gestor de Solicitudes de Compra

> Living roadmap. Update status as work progresses.
> Status: `done` | `in progress` | `planned` | `backlog`

---

## Critical (case study blockers)

| # | Feature | Status |
|---|---|---|
| 1 | Técnico persona — "Procesos a mi cargo" view (3rd demo role: Rodríguez, Joaquín) | done |
| 2 | Edit / cancel request while still pendiente (funcionario) | done |

## High priority

| # | Feature | Status |
|---|---|---|
| 3 | Admin approve / reject on EnTratamiento rows (closes procurement loop) | done |
| 4 | "Nuevo" badge on just-created requests in PendienteAsignacion | done |
| 5 | Homepage as demo entry hub (replace placeholder with role selection cards) | done |

## Medium priority

| # | Feature | Status |
|---|---|---|
| 6 | Success feedback toast after NuevaSolicitudFlow submission | done |
| 7 | Remove / replace stub button panels (UtilButtons, ActionButtons, UserQuickActions) | done |
| 8 | Estado transition buttons: asignado → en tratamiento (if needed after feature 1 review) | done |

## Low priority / polish

| # | Feature | Status |
|---|---|---|
| 9 | Connect breadcrumbs to actual routes (remove `href="#"`) | done |
| 10 | Empty-state CTA in MisSolicitudesPanel | done |
| 11 | Responsive breakpoints for tablet viewport | backlog |

---

## Completed features (history)

| Feature | Date |
|---|---|
| Features 9–10: breadcrumb routes + empty-state CTA | 2026-06-03 |
| Features 6–8: toast, stub cleanup, asignado→tratamiento (no-op) | 2026-06-03 |
| TopBar static layout | 2026-05-14 |
| Breadcrumb component | 2026-05-14 |
| Bento layout CSS primitives | 2026-05-14 |
| ObjetoCompra CRUD manager | 2026-05-14 |
| Próximos Vencimientos panel | 2026-05-21 |
| EnTratamiento panel (read-only) | 2026-05-21 |
| User-view full rebuild (SolicitudButtons, NuevaSolicitudFlow, MisSolicitudesPanel, SolicitudesAreaPanel, SolicitudDetailModal) | 2026-05-29 |
| todas las transacciones component | 2026-05-29 |
| Técnico persona — Procesos a mi cargo (TecnicoAccessGuard, tecnico-view, ProcesosAMiCargoPanel, RegistroAvance modal) | 2026-05-29 |
| Edit / cancel request while pendiente (NuevaSolicitudFlow edit mode, SolicitudDetailModal, Canceladas group in MisSolicitudesPanel) | 2026-05-29 |
| Admin approve / reject on EnTratamiento (modal + store helpers aprobarTransaccion / rechazarTransaccion) | 2026-05-29 |
| "Nuevo" badge on just-created requests in PendienteAsignacion ($recentTxIds store) | 2026-05-29 |
| Homepage as demo entry hub (RoleCards component, role-select entry page) | 2026-05-29 |

---

## Demo flow (target after critical + high features)

```
/ (hub — pick a role)
↓
/user-view [funcionario — Bentancor, Martín]
  create request → success feedback
  view in Mis solicitudes as "Pendiente"
  edit or cancel while unassigned
  [switch to tecnicoDesarrollo]
↓
/admin-view [manager — Rossi Vázquez, Franco]
  see "Nuevo" badge on new request in Pendiente
  assign a técnico → estado → en tratamiento
  approve/reject from EnTratamiento
  monitor Próximos Vencimientos
  [switch to técnico]
↓
/tecnico-view [técnico — Rodríguez, Joaquín]
  see Procesos a mi cargo (filtered to assigned cases)
  log advancement via RegistroAvance modal
  [switch back to funcionario]
↓
/user-view
  see request finalized in Mis solicitudes
```
