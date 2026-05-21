# Design System — Context for Claude Code

This file defines the UI design system. Follow these rules in every component, style, or layout you generate. No exceptions.

---

## TOKENS — USE THESE, NEVER HARDCODE HEX

### Color: Action (Interactive / Primary Blue)
```css
--color-action-default:  #0082B9   /* buttons, links, interactive elements */
--color-action-hover:    #32A5D6   /* hover state */
--color-action-pressed:  #005D85   /* active/pressed state */
--color-action-disabled: #A4A8AA   /* disabled state */
--color-action-subtle:   #E3F4FB   /* subtle backgrounds for interactive zones */
```

### Color: CTA / Highlight (Orange — platform entry points ONLY)
```css
--color-cta-default:  #DD7711   /* main platform CTA */
--color-cta-hover:    #F79D47
--color-cta-pressed:  #BB5F06
--color-cta-subtle:   #FAEADC
```
> ⚠️ Orange is reserved for the primary platform CTA (e.g. "Ir a formación"). Do NOT use for general UI actions.

### Color: Surface
```css
--color-surface-identity:       #004E6F   /* navbar, hero banners, page headers */
--color-surface-identity-text:  #E3F4FB   /* text ON identity surfaces */
--color-surface-bg:             #DEDFE0   /* page background */
--color-surface-section:        #FFFFFF   /* content card / section background */
--color-surface-subtle:         #F1F1F1   /* alternating rows, inner sections */
--color-surface-overlay:        rgba(14,15,16,0.25)  /* modal/drawer backdrop */
```

### Color: Text
```css
--color-text:           #1D2123   /* primary: titles, labels, body */
--color-text-secondary: #747B7F   /* hints, descriptions, metadata */
--color-text-disabled:  #BCBFC0   /* disabled/inactive */
--color-text-on-dark:   #F1F1F1   /* text on dark surfaces */
```

### Color: Feedback (semantic only — not decorative)
```css
--color-danger:        #D82323   /* destructive actions, errors */
--color-danger-dark:   #6A0D0D   /* pressed / text on danger bg */
--color-danger-light:  #F2A8A8   /* hover backgrounds */

--color-warning:       #D6C11C   /* non-critical alerts, pending states */
--color-warning-dark:  #9A8804
--color-warning-light: #FFF187

--color-success:       #0F974E   /* valid field, completed action */
--color-success-dark:  #035026
--color-success-light: #10F378
```

### Spacing (4-point grid)
```css
--gap-section: 2rem;    /* 32px — between major page sections */
--gap-l:       1.5rem;  /* 24px — between component groups */
--gap-m:       1rem;    /* 16px — between content blocks */
--gap-s:       0.5rem;  /* 8px  — between small/inline elements */
--gap-xs:      0.25rem; /* 4px  — between tight/micro elements */
```

---

## TYPOGRAPHY

| Element | Weight | Rule |
|---|---|---|
| H1 | Bold | **ONE per page only.** Main page title. |
| H2 | Bold | Divides major sections. |
| H3 | SemiBold | Subsection within H2. |
| H4 | SemiBold | Detail within H3. |
| H5–H6 | Medium/Regular | Minor labels, low hierarchy. |
| Body | Regular | Paragraph content. |
| Label | Medium | Form labels, captions. |

**Font stack:**
- Headings: `'BR Sonoma', 'Autoria', sans-serif`
- Body / UI: `'Raleway', sans-serif`
- Fallback: `Arial, sans-serif`

---

## BREAKPOINTS

```
Mobile:              < 640px    — single column
Tablet:       640px – 1024px    — 2 columns possible
Desktop MD:  1024px – 1280px    — standard layout
Desktop LG:       > 1280px      — full multi-column
```
Mobile-first. All components must be responsive.

---

## COMPONENTS

### Containers
| Variant | Style | When to use |
|---|---|---|
| Standard | White bg, light border | Generic content grouping |
| Active | Blue border | Focused section, selected element |
| Destacado | `surface-identity` bg, white text | Heroes, banners, page headers |

### Buttons
Three variants — always include an icon before the label.

| Variant | Style | Priority |
|---|---|---|
| Primary | Filled, `action-default` | One per view. Highest priority action. |
| Secondary | Outlined, `action-default` | Supporting action alongside primary. |
| Tertiary | Minimal / ghost | Lowest priority, inline with content. |

**All buttons must implement these states:** `default` · `hover` · `focus` · `disabled`

**Semantic color usage:**
- Blue → general system actions
- Orange (`cta-*`) → main platform entry point only
- Red (`danger`) → destructive actions (always require confirmation dialog)

### Forms
- Required fields: mark with `*`
- Input states: `default` · `focus` (blue border) · `filled` · `error` (red border + message below) · `disabled`
- Booleans: `checkbox` for multi-select · `toggle` for on/off settings
- Modal forms: always end with a `Cancelar` / `Guardar` button pair

### Data Tables
- Use for large data volumes
- Zebra striping: alternate rows with `surface-subtle` (#F1F1F1)
- Rows should be expandable/collapsible where applicable
- Actions go inline per row or in a toolbar above the table

### Icons
- **Primary icons**: filled/bold — main actions, high-visibility elements
- **Secondary icons**: outlined — supporting actions
- **Illustrated icons**: decorative only — onboarding, empty states
- Always pair icons with a text label in primary actions (accessibility requirement)

---

## TOKEN ARCHITECTURE (3 layers)

```
Primitives  →  Semantic tokens  →  Component styles
(scale)        (intent)             (CSS properties)
```

**Never use primitive tokens directly in component CSS.**

```css
/* ❌ WRONG */
.btn { background: #0082B9; }
.btn { background: var(--color-primary-500); }

/* ✅ CORRECT */
.btn { background: var(--color-action-default); }
.btn:hover { background: var(--color-action-hover); }
.btn:disabled { background: var(--color-action-disabled); }
```

---

## HARD RULES (non-negotiable)

```
✅ Always use semantic CSS tokens — never hardcode hex or primitive tokens in component styles
✅ One H1 per page — strictly enforced
✅ All interactive components must have hover + focus + disabled states
✅ Spacing via tokens only (--gap-section / --gap-l / --gap-m / --gap-s / --gap-xs)
✅ Required form fields marked with *
✅ Data tables use zebra striping
✅ Icons paired with text labels on primary actions

❌ No hardcoded hex values in component styles
❌ No more than one H1 per page
❌ No skipping heading levels (H1 → H3 without H2)
❌ No orange (CTA) for general UI — only for main platform entry point
❌ No danger/destructive button without confirmation step
❌ No illustrated icon as sole meaning indicator
❌ No raw primitive tokens (--color-primary-500) in component-level CSS
```

---

*Source of truth: Design System v1 — @ formación platform.*
