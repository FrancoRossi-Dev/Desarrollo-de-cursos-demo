# Development Methodology

> How we work on this prototype, step by step. Follow this process for every feature.

---

## Workflow

### 1. Plan
Define what the feature is, what it should do, and which reference images apply.
Write the plan in `current-feature.md` under **Feature Plan**.

### 2. Todo list
Break the plan into discrete implementation tasks.
Write them in `current-feature.md` under **Todo**.

### 3. Implement
Work through the todo list top to bottom.
Mark each item done as it completes.
Consult reference images in `imageReferences/` and context docs before implementing any screen.

### 4. Consult when needed
If something is unclear — check the context files first:
- `context/UTE_Prototype_Context.md` — routes, types, mock data, component specs, copy, interaction behaviors
- `context/designSystem.md` — tokens, typography, spacing, component variants
- `imageReferences/image_124.png` → `/solicitante` full view
- `imageReferences/image_125.png` → 3-step form modal (all steps)
- `imageReferences/image_126.png` → `/admin` empty pending state ("Respire")
- `imageReferences/image_127.png` → `/admin` with pending items + assignment table
- `imageReferences/image_128.png` → Transaction detail/update modal
- `imageReferences/image_129.png` → `/admin` all sections fully expanded
- `imageReferences/image_130.png` → `/tecnico` personal dashboard

### 5. Log & clear
After the feature is working:
1. Append a summary entry to **History Log** in `current-feature.md`
2. Clear the **Feature Plan** and **Todo** sections
3. The file is now ready for the next feature

---

## Rules

- Always read the relevant reference image(s) before implementing a new screen or component
- All UI copy in Spanish (es-UY)
- Tailwind only — no inline styles, no CSS modules
- Use `client:load` on every React island in `.astro` pages
- Lift state to the page-level React component so changes reflect across all panels
- No features outside the prototype scope defined in `UTE_Prototype_Context.md`
