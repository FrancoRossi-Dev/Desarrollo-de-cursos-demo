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

### Breadcrumb — 2026-05-14
Static `Breadcrumb.tsx` component with `crumbs: { label, href? }[]` props. Ancestors render as teal links (`text-ute-teal hover:underline`), current page as plain `text-gray-500`. `text-xs`, `>` separator, full-width `bg-white border-b`. Hardcoded 5-item mock chain wired into `index.astro` between `TopBar` and body. Installed `@astrojs/check` + `typescript` dev deps; 0 type errors.

### TopBar — 2026-05-14
Static navbar component matching image 124. Three-zone layout: logo + subsite name left, search pill absolutely centered, userName + chevron right. Logo moved to `public/ute-logo.svg`. Tailwind v4 + `@tailwindcss/vite` configured (replaces deprecated `@astrojs/tailwind` for Astro 6). Custom UTE color tokens in `src/styles/global.css`. `lucide-react` installed.
