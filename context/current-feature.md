# Current Feature

> Active work document. One feature at a time.
> See `methodology.md` for the full process.

---

## Feature Plan

_(empty — ready for next feature)_

---

## Todo

_(empty)_

### User-View full rebuild — 2026-05-29
`user-view.astro` restructured to 4-col bento grid matching admin-view pattern. Created `src/components/userDashboard/` with 7 new files: `UserHeroCard.astro` (dark-hero card, "Desarrollo de cursos:" heading), `UserQuickActions.astro` (4 util-btn buttons), `SolicitudButtons.tsx` (5 orange CTA buttons + modal state orchestrator), `NuevaSolicitudFlow.tsx` (3-step modal form for all 5 request tipos — creates new Transaccion + ProcesoGestion + ObjetoCompra in nanostores on submit), `SolicitudDetailModal.tsx` (read-only detail view with estado badge and técnico info), `MisSolicitudesPanel.tsx` (user's own requests grouped by tipo in collapsibles, click row to open detail modal, finalizadas in separate collapsed group), `SolicitudesAreaPanel.tsx` (area-wide requests grouped by tipo, DEMO_AREA_ID=1 Técnica). Deleted `UserPanel.tsx` (replaced). Added `addTransaccion`, `addProcesoGestion`, `addObjetoCompraToStore` helper functions to `src/stores/data.ts`. 0 TS errors.

### Seeds on init + user-view real data + ObjetoCompra CRUD — 2026-05-14
All 9 data files switched from `const X = seed` to `const X = [...seed]` (spread-copy prevents seed mutation aliasing). Fixed duplicate id=7 in `seeds/objetosCompra.ts` (almuerzo renamed to id=20). Added `addObjetoCompra`, `updateObjetoCompra`, `deleteObjetoCompra` module-level mutation functions to `objetosCompra.ts` with auto-incrementing id. `user-view.astro` frontmatter replaced: imports from data layer, derives `statusData` (counts per tipo × estado), `vencimientos` (urgency counts from real fechaNecesidad vs today), `cursosPendientes` / `materialesPendientes` / `almuerzosPendientes` (joined objetos + transacciones + funcionarios + areas), and `tecnicosFilter` from `getTecnicos(true)`. Created `src/components/compras/ObjetoCompraForm.tsx` — pure form for all 5 tipos (curso/material/impresion/almuerzo/alojamiento) with type-discriminated draft state and conditional fields. Created `src/components/compras/ObjetosCompraManager.tsx` — React island with full CRUD: filter-by-tipo bar, paginated table, delete confirmation, edit/create via ObjetoCompraForm. Wired into `user-view.astro` as a `client:load` BentoCard island receiving `initial`, `transacciones`, and `empresas` as props. 0 TS errors.

### Bento layout primitives — 2026-05-14
`.page-container` on `<main>` in `BaseLayout.astro`: centers content, `max-width: 80rem`, `padding: var(--gap-section)`. `.bento-card` CSS class in `global.css`: white bg (`--color-surface-section`), `border-radius: 0.5rem`, `box-shadow: 0 2px 8px rgba(0,0,0,0.08)`, transparent 2px border with orange (`--color-cta-default`) on hover via 150ms transition. Pure CSS — no component needed.

---

## History Log

### Features 9–10: breadcrumb routes + empty-state CTA — 2026-06-03
Feature 9: Dropped `href="#"` from the 3 ancestor crumbs that have no real pages (Gestión Humana, G.S. Desarrollo de Personas, Formación) — they now render as plain text. Connected `Sitio interno` to `href="/"` on all 3 pages (user-view, admin-view, tecnico-view). admin-view already had `Desarrollo de cursos → /user-view`, kept. Feature 10: Replaced the bare `<p>No hay solicitudes activas.</p>` in `MisSolicitudesPanel` with a proper empty-state: centred message + subtitle + row of 5 tipo CTA buttons (same labels as SolicitudButtons). Clicking a tipo opens `NuevaSolicitudFlow` in create mode directly from the panel. On submit, a local toast fires ("X enviada correctamente", 3.5s). 0 TS errors.

### Features 6–8: toast + stub cleanup + feature 8 no-op — 2026-06-03
Feature 6: Added `onSuccess?: (label: string) => void` prop to `NuevaSolicitudFlow`. Called on create-only submit path. `SolicitudButtons` tracks `toast` state, shows fixed-position green toast ("X enviada correctamente") with 3.5s auto-dismiss and slide-in animation. Feature 7: Deleted dead code `ActionButtons.astro` and `UserQuickActions.astro` (both unreferenced). Added `id` prop to `BentoCard.astro`. Added `id="sec-pendiente/sec-tratamiento/sec-vencimientos"` to admin-view BentoCards; `id="sec-mis-solicitudes/sec-solicitudes-area"` to user-view BentoCards. Replaced `UtilButtons.astro` stubs with 3 anchor `<a>` nav links to admin page sections. Updated `UserQuickActionsIsland.tsx`: 2 active anchor links (Mis solicitudes, Solicitudes del área) + 2 muted disabled buttons (Contacto de proveedor, Centros de capacitación). Feature 8: No-op — admin assigning a técnico already transitions to estadoId=2 (en tratamiento) in one step; no intermediate state needed. 0 TS errors expected.

### Próximos Vencimientos — 2026-05-21
Created a dedicated recurring-purchase tracker dataset, separate from regular transactions. `src/data/seeds/vencimientos.ts` holds 8 mock entries (2 inminente, 3 proximo, 3 lejano) with FK refs to `areaId` and `tecnicoId`. `src/data/vencimientos.ts` defines the `Vencimiento` type with `UrgenciaNivel` union, exports `getVencimientos` / `getVencimientoById`, and is registered in `src/data/index.ts`. Created `src/components/adminDashboard/ProximosVencimientosPanel.tsx` — React island receiving `VencimientoRow[]` (pre-joined display shape). Renders a `<details>` collapsible with urgency count badges (red/amber/green) in the header and an `admin-table` with per-row left-border urgency coloring and a decorative `controlado` checkbox. `admin-view.astro` updated: imports `getVencimientos`, builds `vencimientosRows` by joining with `getFuncionarioById` / `getAreaById`, computes urgency counts for `VencimientosResumen` sidebar, and renders `ProximosVencimientosPanel client:load` replacing the former static Astro placeholder. 0 TS errors.

### EnTratamiento — 2026-05-21
`EnTratamiento.tsx` rebuilt as a data-display island: receives 5 typed row arrays from `admin-view.astro` (`cursosTratamiento`, `materialesTratamiento`, `impresionesTratamiento`, `almuerzosTratamiento`, `alojamientosTratamiento`) plus `totalEnTratamiento`. Each array carries `id` (object), `txId` (transaction, for dedup), all display fields, and `tecnicoId`/`tecnico` for filtering. Component renders one `admin-table` per type (only when non-empty) with "Técnico:" as the last column — no buttons or interactions. Technician filter buttons hide rows not matching the selected `tecnicoId`; the badge re-computes as `new Set(...allFilteredRows.map(r => r.txId)).size` so transactions with multiple objects (e.g. tx 6 almuerzo + alojamiento) count once; "Todos" restores the parent-supplied total. `admin-view.astro` builds all 5 arrays from `getObjetosByTipo` filtered to `estadoId === 2`, with a `formatTecnico` helper producing `"Nombre A."` format. Seeds extended: tx 16–22 (estadoId 2 in procesosGestion), objects 21–27 — now covering all 6 technicians (Rodríguez, González, Juárez, Fleitas, Soria, Varela) in treatment. Layout: `.filter-row` gets `margin-left: auto` + `gap: 0.5rem` pushing buttons to the far right; `.trat-tables` wrapper adds `gap: var(--gap-l)` between table groups; `📄` emoji replaced with `documentIcon.svg` (`section-icon` class, 14×17 px); filter button border widened to `2px`. 0 TS errors.

### Breadcrumb — 2026-05-14
Static `Breadcrumb.tsx` component with `crumbs: { label, href? }[]` props. Ancestors render as teal links (`text-ute-teal hover:underline`), current page as plain `text-gray-500`. `text-xs`, `>` separator, full-width `bg-white border-b`. Hardcoded 5-item mock chain wired into `index.astro` between `TopBar` and body. Installed `@astrojs/check` + `typescript` dev deps; 0 type errors.

### TopBar — 2026-05-14
Static navbar component matching image 124. Three-zone layout: logo + subsite name left, search pill absolutely centered, userName + chevron right. Logo moved to `public/ute-logo.svg`. Tailwind v4 + `@tailwindcss/vite` configured (replaces deprecated `@astrojs/tailwind` for Astro 6). Custom UTE color tokens in `src/styles/global.css`. `lucide-react` installed.
