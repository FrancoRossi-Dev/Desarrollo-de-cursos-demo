# Design System — AI Agent Context Reference
> Guía de estilos, componentes y patrones de interfaz

Use this document as authoritative context when generating, reviewing, or modifying UI code and designs for this system.

---

## 1. COLOR PALETTE

### Action / Interactive Tokens (Primary Blue)
| Semantic Token | Primitive | Hex | Use |
|---|---|---|---|
| --color-action-default | --color-primary-500 | #0082B9 | Elementos de interacción |
| --color-action-hover | --color-primary-400 | #32A5D6 | Una acción va a ocurrir |
| --color-action-pressed | --color-primary-600 | #005D85 | Elemento fue accionado |
| --color-action-disabled | --color-grey-400 | #A4A8AA | Elemento desactivado |
| --color-action-subtle | --color-primary-100 | #E3F4FB | Tono secundario para interacciones |

### CTA / Highlight Tokens (Secondary Orange)
> Reservado para la acción o información principal de un sitio.

| Semantic Token | Primitive | Hex | Use |
|---|---|---|---|
| --color-cta-default | --color-secondary-500 | #DD7711 | Elementos de interacción |
| --color-cta-hover | --color-secondary-400 | #F79D47 | Una acción va a ocurrir |
| --color-cta-pressed | --color-secondary-600 | #BB5F06 | Elemento fue accionado |
| --color-cta-subtle | --color-secondary-100 | #FAEADC | Tono secundario para interacciones |

### Surface Tokens
> Fondos de página, tarjetas, banners y overlays. Definen la profundidad visual del layout.

| Semantic Token | Primitive | Hex | Use |
|---|---|---|---|
| --color-surface-identity | --color-primary-700 | #004E6F | Heroes, banners de página, navbar principal |
| --color-surface-identity-text | --color-primary-100 | #E3F4FB | Texto sobre superficies de identidad oscuras |
| --color-surface-bg | --color-grey-200 | #DEDFE0 | Fondo general de la página |
| --color-surface-section | --color-white | #FFFFFF | Fondo general de secciones de contenido |
| --color-surface-subtle | --color-grey-100 | #F1F1F1 | Fondos de secciones internas, filas alternas |
| --color-surface-overlay | --color-grey-900/25 | #0E0F10/25 | Backdrop de modales y drawers |

### Text Tokens
> Jerarquía tipográfica expresada como tokens.

| Semantic Token | Primitive | Hex | Use |
|---|---|---|---|
| --color-text | --color-grey-800 | #1D2123 | Texto principal: títulos, labels, contenido cuerpo |
| --color-text-secondary | --color-grey-500 | #747B7F | Texto de apoyo: hints, descripciones, metadatos |
| --color-text-disabled | --color-grey-300 | #BCBFC0 | Texto en elementos deshabilitados o inactivos |
| --color-text-on-dark | --color-grey-100 | #F1F1F1 | Texto sobre fondos oscuros |

### Feedback Tokens
> Comunican el resultado de acciones o el estado de elementos. Usar con coherencia semántica — no como color decorativo.

| Semantic Token | Primitive | Hex | Use |
|---|---|---|---|
| --color-danger | --color-danger-500 | #D82323 | Botones destructivos, errores, emergencia |
| --color-danger-dark | --color-danger-900 | #6A0D0D | Tono oscuro, uso en pressed y texto o fondos |
| --color-danger-light | --color-danger-100 | #F2A8A8 | Tono oscuro, uso en hover y texto o fondos |
| --color-warning | --color-warning-500 | #D6C11C | Alertas no críticas, estados pendientes |
| --color-warning-dark | --color-warning-900 | #9A8804 | Tono oscuro, uso en pressed y texto o fondos |
| --color-warning-light | --color-warning-100 | #FFF187 | Tono oscuro, uso en hover y texto o fondos |
| --color-success | --color-success-500 | #0F974E | Campo válido, confirmación de acción completada |
| --color-success-dark | --color-success-900 | #035026 | Tono oscuro, uso en pressed y texto o fondos |
| --color-success-light | --color-success-100 | #10F378 | Tono oscuro, uso en hover y texto o fondos |

---

## 2. TYPOGRAPHY

### Font Families
| Role | Font | Type |
|---|---|---|
| Headings | **BR Sonoma** / Autoria | Custom / Display |
| Body & UI | **Raleway** | Sans-serif |
| Monospace / Code | **Arial** | Fallback sans-serif |

### Type Scale
| Element | Size | Weight | Notes |
|---|---|---|---|
| H1 | Large (display) | Bold | One per page. Principal title. |
| H2 | Medium-large | Bold | Divide large page sections |
| H3 | Medium | SemiBold | Subsections within H2 |
| H4 | Small-large | SemiBold | Specific details within H3 |
| H5 | Small | Medium | Thin titles, less prominent |
| H6 | Smallest | Regular | Smallest heading level |
| Body (text) | Base | Regular | Main paragraph content |
| Body Bold | Base | Bold | Emphasis in body text |
| Label | Small | Medium | Form labels, captions |
| Caption | Smallest | Regular | Metadata, hints |

### Heading Usage Rules
- **H1**: Only ONE per page. Reserved for the main page title.
- **H2**: Divides large sections within the page.
- **H3**: Subsections inside an H2.
- **H4**: Specific details inside an H3.
- H5/H6: Minor, thin headings for less-prominent content.

---

## 3. SPACING

### Scale — 4-point grid (CSS Custom Properties)
```css
--gap-section: 2rem;    /* 32px — between major page sections */
--gap-l:       1.5rem;  /* 24px — between component groups */
--gap-m:       1rem;    /* 16px — between content blocks */
--gap-s:       0.5rem;  /* 8px  — between small/inline elements */
--gap-xs:      0.25rem; /* 4px  — between tight/micro elements */
```
> Spacing tokens define rhythm. Always use these tokens — never hardcode pixel values.

---

## 4. BREAKPOINTS (Responsive)

| Name | Range | Notes |
|---|---|---|
| Mobile | < 640px | Single-column, simplified nav |
| Tablet | 640px – 1024px | Two-column possible |
| Desktop (intermediate) | 1024px – 1280px | Standard laptop |
| Desktop (wide) | > 1280px | Full multi-column layouts |

> Layouts must be responsive across all breakpoints. Mobile-first approach recommended.

---

## 5. ICONOGRAPHY

### Icon Categories
- **Primary icons**: Bold, filled. Used for main actions and high-visibility UI elements.
- **Secondary icons**: Outlined or lighter weight. Used for complementary actions.
- **Illustrated icons**: Full-color illustrations (SVG or PNG). Used for onboarding, empty states, feature highlights.

### Icon Sets Referenced
- Lightning bolt (actions/energy)
- Person/avatar (users)
- Target/bullseye (goals)
- Search magnifier
- The brand "**@ formación**" logo uses a custom illustrated icon with the orange `@` symbol.

### Usage Rules
- Always pair icons with text labels for primary actions (accessibility).
- Secondary icons may appear alone only when context is clear.
- Illustrated icons are decorative and should not be the only indicator of meaning.

---

## 6. CONTAINERS

Three container variants, each with semantic meaning:

| Variant | Visual Style | Use Case |
|---|---|---|
| **Contenedor estándar** | Light border, white BG | Generic content grouping |
| **Contenedor activo** | Blue border or highlighted | Active section, focused element |
| **Contenedor destacado** | Dark blue BG, white text | Page heroes, banners, main section headers |

> The system uses containers to manage information volume. Active variant keeps user attention on current context.

---

## 7. BUTTONS

### Three Variants

| Variant | Description |
|---|---|
| **Primary (Variant 1)** | Main actions on the page. High-contrast, institutional blue. Used for the most important CTA. |
| **Secondary (Variant 2)** | Used alongside a primary button, or as the main action of a sub-component. Outlined style. |
| **Tertiary (Variant 3)** | Lowest priority. Integrated inline with content. Minimal styling. |

### State Matrix (all variants support these states)
- **Active / Default**
- **Hover**
- **Focus**
- **Inactive / Disabled**

### Semantic Color Use
| Color | Button Type | Use |
|---|---|---|
| Blue (Primary) | Primary | General system actions |
| Orange (CTA) | Call to Action | Main platform entry points |
| Red (Danger) | Destructive | Delete, emergency, irreversible actions |

### Button Rules
- Always include an icon **before** the label.
- Label should be concise and action-oriented.
- Never use more than one Primary button per view unless necessary.
- Danger buttons must have a confirmation step.

---

## 8. FORMS

### Input States
- Default
- Focus (blue border)
- Enabled with content
- Error (red border + error message)
- Disabled (greyed out)

### Boolean Controls
- **Checkbox**: Standard multi-select
- **Toggle (Switch)**: On/Off for binary settings

### Field Requirements
- Required fields are marked with `*`
- Error messages appear below the field
- Helper text / hints appear below the label

### Form Example Pattern
```
[Label*]
[Input field — placeholder text]
[Helper text or error message]
```

> Modal dialogs use a consistent form pattern: title, fields, Cancel / Save button pair.

---

## 9. DATA TABLES

- The system uses tables to display the majority of data.
- Tables handle large data volumes and integrate with backend systems (SAP, etc.).
- **Most states are expandable (collapsible rows)** to preserve user focus.
- **Zebra striping** (alternating row colors) is used to aid readability.

---

## 10. DESIGN TOKENS — 3-LAYER ARCHITECTURE

```
Primitive Values   →   Decision Tokens   →   CSS Properties
(Scale Layer)          (Semantic Layer)       (Component Layer)

Define the           Assign meaning         Consumed by
universe of          to scale values        component styles
available values
```

### Action / Interactive Tokens
```css
--color-action-default:   #0082B9    /* Interactive elements */
--color-action-hover:     #32A5D6    /* Action about to occur */
--color-action-pressed:   #005D85    /* Element was activated */
--color-action-disabled:  #A4A8AA    /* Disabled element */
--color-action-subtle:    #E3F4FB    /* Secondary tone for interactions */
```

### CTA / Highlight Tokens
```css
--color-cta-default:  #DD7711  /* Interactive CTA elements */
--color-cta-hover:    #F79D47  /* CTA action about to occur */
--color-cta-pressed:  #BB5F06  /* CTA element was activated */
--color-cta-subtle:   #FAEADC  /* Secondary tone for CTA interactions */
```

### Surface Tokens
```css
--color-surface-identity:       #004E6F    /* Heroes, banners, navbar */
--color-surface-identity-text:  #E3F4FB    /* Text on dark surfaces */
--color-surface-bg:             #DEDFE0    /* Page background */
--color-surface-section:        #FFFFFF    /* Content section background */
--color-surface-subtle:         #F1F1F1    /* Alternating section backgrounds */
--color-surface-overlay:        #0E0F10/25 /* Modal / drawer backdrop */
```

### Text Tokens
```css
--color-text:               #1D2123  /* Primary text, titles, body */
--color-text-secondary:     #747B7F  /* Support text, hints, metadata */
--color-text-disabled:      #BCBFC0  /* Disabled / inactive text */
--color-text-on-dark:       #F1F1F1  /* Text on dark backgrounds */
```

### Token Usage — Correct vs Incorrect

**❌ Incorrect (hardcoded values — do NOT do this):**
```css
.btn-primary {
  background: #1565a0;
  color: #ffffff;
  border-color: var(--color-primary-500);
}
.btn-primary:hover {
  background: var(--color-primary-300);
}
```

**✅ Correct (semantic tokens — always do this):**
```css
.btn-primary {
  background: var(--color-action-default);
  color: var(--color-text-on-dark);
  border-color: var(--color-action-default);
}
.btn-primary:hover {
  background: var(--color-action-hover);
}
```

> **Rule**: Tokens must express intent/function — not raw color values. This ensures theme consistency and makes the system maintainable.

---

## 11. REAL-WORLD USAGE EXAMPLES

The design system is applied in a platform called **"@ formación"** (a training/learning management system). Real screens include:

| Screen | Key Patterns Used |
|---|---|
| Portal principal | Hero banner (surface-identity), primary nav, CTA buttons |
| Bienvenida (Welcome) | Greeting card, data tables, status badges |
| Desarrollo de cursos | Filterable data tables, expandable rows, multi-column layout |
| Tablero administrador | Kanban-style status indicators, admin data tables |
| Biblioteca de códigos SAP | Card grid layout, search, category filters |
| Centros de capacitación | Image cards with location info, CTA buttons |
| Reportes | Dashboard charts, data tables, export actions |

---

## 12. AGENT RULES — DO & DON'T

### ✅ DO
- Use semantic color tokens (`var(--color-action-default)`) — never hardcode hex values in component styles.
- Follow the heading hierarchy strictly (one H1, sequential nesting).
- Use spacing tokens (`--gap-section`, `--gap-l`, `--gap-m`, `--gap-s`, `--gap-xs`) for all layout spacing.
- Include all button states (default, hover, focus, disabled) when implementing button components.
- Mark required form fields with `*`.
- Use zebra striping for data tables.
- Pair icons with text labels for accessibility.
- Use the 3-layer token architecture: primitives → semantic → component.

### ❌ DON'T
- Hardcode pixel values for colors or spacing.
- Use more than one H1 per page.
- Skip focus/disabled states in interactive components.
- Use Danger (red) buttons without a confirmation step.
- Use orange (CTA) for general UI actions — orange is reserved for primary platform entry points only.
- Use illustrated icons as the sole affordance for meaning.

---

*This document is auto-generated from the official Design System visual documentation. Treat it as the single source of truth for UI decisions.*
