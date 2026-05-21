# Current Feature

> Active work document. One feature at a time.
> See `methodology.md` for the full process.

---

## Feature Plan

_(empty — ready for next feature)_

---

## Todo

_(empty)_

### Seeds on init + user-view real data + ObjetoCompra CRUD — 2026-05-14
All 9 data files switched from `const X = seed` to `const X = [...seed]` (spread-copy prevents seed mutation aliasing). Fixed duplicate id=7 in `seeds/objetosCompra.ts` (almuerzo renamed to id=20). Added `addObjetoCompra`, `updateObjetoCompra`, `deleteObjetoCompra` module-level mutation functions to `objetosCompra.ts` with auto-incrementing id. `user-view.astro` frontmatter replaced: imports from data layer, derives `statusData` (counts per tipo × estado), `vencimientos` (urgency counts from real fechaNecesidad vs today), `cursosPendientes` / `materialesPendientes` / `almuerzosPendientes` (joined objetos + transacciones + funcionarios + areas), and `tecnicosFilter` from `getTecnicos(true)`. Created `src/components/compras/ObjetoCompraForm.tsx` — pure form for all 5 tipos (curso/material/impresion/almuerzo/alojamiento) with type-discriminated draft state and conditional fields. Created `src/components/compras/ObjetosCompraManager.tsx` — React island with full CRUD: filter-by-tipo bar, paginated table, delete confirmation, edit/create via ObjetoCompraForm. Wired into `user-view.astro` as a `client:load` BentoCard island receiving `initial`, `transacciones`, and `empresas` as props. 0 TS errors.

### Bento layout primitives — 2026-05-14
`.page-container` on `<main>` in `BaseLayout.astro`: centers content, `max-width: 80rem`, `padding: var(--gap-section)`. `.bento-card` CSS class in `global.css`: white bg (`--color-surface-section`), `border-radius: 0.5rem`, `box-shadow: 0 2px 8px rgba(0,0,0,0.08)`, transparent 2px border with orange (`--color-cta-default`) on hover via 150ms transition. Pure CSS — no component needed.

---

## History Log

### EnTratamiento — 2026-05-21
`EnTratamiento.tsx` rebuilt as a data-display island: receives 5 typed row arrays from `admin-view.astro` (`cursosTratamiento`, `materialesTratamiento`, `impresionesTratamiento`, `almuerzosTratamiento`, `alojamientosTratamiento`) plus `totalEnTratamiento`. Each array carries `id` (object), `txId` (transaction, for dedup), all display fields, and `tecnicoId`/`tecnico` for filtering. Component renders one `admin-table` per type (only when non-empty) with "Técnico:" as the last column — no buttons or interactions. Technician filter buttons hide rows not matching the selected `tecnicoId`; the badge re-computes as `new Set(...allFilteredRows.map(r => r.txId)).size` so transactions with multiple objects (e.g. tx 6 almuerzo + alojamiento) count once; "Todos" restores the parent-supplied total. `admin-view.astro` builds all 5 arrays from `getObjetosByTipo` filtered to `estadoId === 2`, with a `formatTecnico` helper producing `"Nombre A."` format. Seeds extended: tx 16–22 (estadoId 2 in procesosGestion), objects 21–27 — now covering all 6 technicians (Rodríguez, González, Juárez, Fleitas, Soria, Varela) in treatment. Layout: `.filter-row` gets `margin-left: auto` + `gap: 0.5rem` pushing buttons to the far right; `.trat-tables` wrapper adds `gap: var(--gap-l)` between table groups; `📄` emoji replaced with `documentIcon.svg` (`section-icon` class, 14×17 px); filter button border widened to `2px`. 0 TS errors.

### Breadcrumb — 2026-05-14
Static `Breadcrumb.tsx` component with `crumbs: { label, href? }[]` props. Ancestors render as teal links (`text-ute-teal hover:underline`), current page as plain `text-gray-500`. `text-xs`, `>` separator, full-width `bg-white border-b`. Hardcoded 5-item mock chain wired into `index.astro` between `TopBar` and body. Installed `@astrojs/check` + `typescript` dev deps; 0 type errors.

### TopBar — 2026-05-14
Static navbar component matching image 124. Three-zone layout: logo + subsite name left, search pill absolutely centered, userName + chevron right. Logo moved to `public/ute-logo.svg`. Tailwind v4 + `@tailwindcss/vite` configured (replaces deprecated `@astrojs/tailwind` for Astro 6). Custom UTE color tokens in `src/styles/global.css`. `lucide-react` installed.
