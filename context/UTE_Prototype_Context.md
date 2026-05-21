# Prototype Build Context: UTE — Gestor de solicitudes de compra
## Desarrollo de Cursos

> This file is the single source of truth for building the Astro + React prototype.
> All decisions about routes, components, data shapes, copy, and UI behavior should reference this document.

---

## Project Identity

- **App name:** Gestor de solicitudes de compra
- **Site title:** Desarrollo de Cursos — UTE
- **Client:** UTE (Administración Nacional de Usinas y Trasmisiones Eléctricas), Uruguay
- **Purpose:** Internal procurement management for UTE's training department
- **Language:** Spanish (es-UY) — all UI copy in Spanish
- **Stack:** Astro + React (island components) — static mockup, no real backend

---

## Tech Stack Decisions

- **Framework:** Astro (file-based routing, `.astro` pages)
- **Components:** React islands via `client:load` for all interactive elements
- **Styling:** Tailwind CSS (utility classes only, no custom CSS unless unavoidable)
- **State:** React `useState` / `useReducer` in-component — no external store needed for mockup
- **Data:** Static mock data defined in `/src/data/` as `.ts` files exporting typed arrays/objects
- **Icons:** lucide-react
- **No router:** Astro handles all page navigation; React handles in-page UI state only
- **No backend:** All data is hardcoded mock data; forms simulate submission with state transitions

---

## Design System

### Colors (Tailwind custom or inline)

| Token | Hex | Usage |
|---|---|---|
| `ute-teal` | `#1B6CA8` | Primary — headers, buttons, active states, table headers |
| `ute-orange` | `#E07B39` | Accent — primary CTA buttons, highlights |
| `ute-light-blue` | `#D5E8F5` | Table row fills, info card backgrounds |
| `ute-dark` | `#444444` | Body text |
| `ute-gray` | `#F5F5F5` | Page background |

Add to `tailwind.config.mjs`:
```js
colors: {
  'ute-teal': '#1B6CA8',
  'ute-orange': '#E07B39',
  'ute-light-blue': '#D5E8F5',
  'ute-dark': '#444444',
  'ute-gray': '#F5F5F5',
}
```

### State badge colors

| State | Label | Tailwind classes |
|---|---|---|
| 0 | Pendiente | `bg-gray-200 text-gray-600` |
| 1 | Asignado | `bg-blue-100 text-blue-700` |
| 2 | En Tratamiento | `bg-ute-light-blue text-ute-teal font-semibold` |
| 3 | Finalizado | `bg-green-100 text-green-700` |
| 4 | Rechazado | `bg-red-100 text-red-700` |
| — | Archivado | `bg-gray-100 text-gray-500 italic` |

### Expiration urgency row colors

| Level | Tailwind row class |
|---|---|
| Inminente | `bg-red-50 border-l-4 border-red-500` |
| Próximo | `bg-orange-50 border-l-4 border-orange-400` |
| Lejano | `bg-green-50 border-l-4 border-green-400` |
| Sin urgencia | `bg-white` |

### Typography
- Font: system sans-serif (no import needed for mockup) or `font-sans`
- Page header: `text-2xl font-bold text-white bg-ute-teal px-8 py-6`
- Section title: `text-lg font-semibold text-ute-teal`
- Body: `text-sm text-ute-dark`
- Table header: `bg-ute-teal text-white text-xs font-semibold uppercase px-3 py-2`
- Table cell: `text-xs text-ute-dark px-3 py-2 border-b border-gray-100`

### Buttons
- Primary (orange): `bg-ute-orange text-white px-4 py-2 rounded text-sm font-medium hover:opacity-90`
- Secondary (teal outlined): `border border-ute-teal text-ute-teal px-4 py-2 rounded text-sm hover:bg-ute-light-blue`
- Ghost: `text-ute-teal text-sm underline hover:opacity-70`
- Danger: `bg-red-500 text-white px-4 py-2 rounded text-sm`

### Layout
- Max content width: `max-w-6xl mx-auto`
- Page padding: `px-6 py-4`
- Card: `bg-white rounded shadow-sm border border-gray-200 p-4 mb-4`
- Sidebar: `w-56 flex-shrink-0`

---

## File Structure

```
/
├── src/
│   ├── pages/
│   │   ├── index.astro              # Redirect or role selector (mockup landing)
│   │   ├── solicitante.astro        # Solicitante main page
│   │   ├── admin.astro              # Admin dashboard (jefe view)
│   │   ├── tecnico.astro            # Admin dashboard (tecnico view)
│   │   └── 404.astro
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopBar.tsx           # UTE logo + site name + user name + search
│   │   │   ├── Breadcrumb.tsx       # Breadcrumb navigation
│   │   │   └── PageHeader.tsx       # Dark teal banner with title
│   │   ├── solicitudes/
│   │   │   ├── RequestTypeButtons.tsx    # Orange/teal action buttons grid
│   │   │   ├── RequestForm.tsx           # Multi-step form modal (wizard)
│   │   │   ├── ActiveRequestsTable.tsx   # Mis solicitudes activas
│   │   │   └── AreaRequestsTable.tsx     # Solicitudes de mi área
│   │   ├── admin/
│   │   │   ├── SummaryBar.tsx            # Counts by type (pending/in-treatment)
│   │   │   ├── PendingAssignPanel.tsx    # Unassigned requests queue
│   │   │   ├── InTreatmentPanel.tsx      # En tratamiento collapsible
│   │   │   ├── AllTransactionsPanel.tsx  # Todas las transacciones collapsible
│   │   │   ├── ExpirationsPanel.tsx      # Próximos vencimientos
│   │   │   └── TransactionModal.tsx      # Detail/update modal
│   │   ├── tecnico/
│   │   │   └── MyProcessesPanel.tsx      # Procesos a mi cargo
│   │   └── ui/
│   │       ├── Badge.tsx            # State badge
│   │       ├── CollapsibleSection.tsx    # Collapsible wrapper
│   │       ├── Modal.tsx            # Generic modal wrapper
│   │       ├── StepIndicator.tsx    # Multi-step form progress dots
│   │       └── Sidebar.tsx          # Right sidebar with quick links
│   ├── data/
│   │   ├── transactions.ts          # Mock transaction records
│   │   ├── users.ts                 # Mock users/technicians
│   │   └── expirations.ts           # Mock expiration records
│   └── types/
│       └── index.ts                 # TypeScript types
├── tailwind.config.mjs
└── astro.config.mjs
```

---

## Routes

| Route | Page | Role | Notes |
|---|---|---|---|
| `/` | Role selector | All | Landing: choose role to enter mockup |
| `/solicitante` | Solicitudes activas | Solicitante | Main view for requesters |
| `/admin` | Tablero administrador | Jefe | Full dashboard |
| `/tecnico` | Tablero técnico | Técnico de desarrollo | Filtered dashboard |

---

## TypeScript Types (`/src/types/index.ts`)

```ts
export type TransactionState = 0 | 1 | 2 | 3 | 4;

export type PurchaseType =
  | 'curso'
  | 'material'
  | 'almuerzo'
  | 'alojamiento'
  | 'impresion'
  | 'hoja_servicio'
  | 'entrada_mercancia';

export type ExpirationUrgency = 'inminente' | 'proximo' | 'lejano' | 'normal';

export interface User {
  id: string;
  nombre: string;
  apellido: string;
  role: 'solicitante' | 'jefe' | 'tecnico';
  area?: string;
  initials: string;
}

export interface Transaction {
  id: string;
  nroCompra: number;
  objetoCompra: string;
  tipo: PurchaseType;
  solicitante: string;
  areaSolicitante: string;
  fechaIngreso: string;         // 'DD/MM/YYYY'
  fechaNecesidad?: string;
  costoTotal?: string;          // 'u$d 1.506.725'
  tecResponsable?: string;      // technician short name e.g. 'Mariana Q.'
  tecAsignado: boolean;         // checkbox state
  estado: TransactionState;
  pendienteDe?: string;
  comentarios?: string;
  archivosAdjuntos?: string[];
  estrategiaLiberacion?: string;
  esProveedor?: boolean;
  nroParticipantes?: number;
  lugar?: string;               // for almuerzos
  noches?: number;              // for alojamiento
}

export interface Expiration {
  id: string;
  nombreServicio: string;
  nroCompra: number;
  areaSolicitante: string;
  tecResponsable: string;
  fechaVencimiento: string;
  urgencia: ExpirationUrgency;
  checked: boolean;
}
```

---

## Mock Data (`/src/data/transactions.ts`)

```ts
import type { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  {
    id: 'tx-001',
    nroCompra: 1100545039,
    objetoCompra: 'Materiales de construcción y comportamiento químico.',
    tipo: 'curso',
    solicitante: 'Karen P.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '02/04/2025',
    fechaNecesidad: '28/04/2025',
    costoTotal: 'u$d 1.506.725',
    tecResponsable: undefined,
    tecAsignado: false,
    estado: 0,
    pendienteDe: undefined,
    comentarios: undefined,
  },
  {
    id: 'tx-002',
    nroCompra: 5054323491,
    objetoCompra: 'Operador de barquilla y consignación en barquilla.',
    tipo: 'curso',
    solicitante: 'Lucía Fagúndez',
    areaSolicitante: 'Técnica',
    fechaIngreso: '01/04/2025',
    fechaNecesidad: '12/10/2025',
    costoTotal: 'u$d 706.115',
    tecResponsable: 'Mariana Q.',
    tecAsignado: true,
    estado: 1,
  },
  {
    id: 'tx-003',
    nroCompra: 6263782345,
    objetoCompra: 'Tratado de productos químicos en arborización.',
    tipo: 'curso',
    solicitante: 'Tamara P.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '05/03/2025',
    tecResponsable: 'Felipe J.',
    tecAsignado: true,
    estado: 2,
    pendienteDe: 'Ronnie James',
    comentarios: 'Conflicto con proveedor',
  },
  {
    id: 'tx-004',
    nroCompra: 4621672127,
    objetoCompra: 'Comunicación protocolar CMD Brigada',
    tipo: 'curso',
    solicitante: 'Tamara P.',
    areaSolicitante: 'Administrativa',
    fechaIngreso: '28/02/2025',
    tecResponsable: 'Joaquín R.',
    tecAsignado: true,
    estado: 3,
    pendienteDe: 'Liberada',
  },
  {
    id: 'tx-005',
    nroCompra: 6542791345,
    objetoCompra: 'Prevención de riesgos eléctricos en subestaciones',
    tipo: 'curso',
    solicitante: 'Karen P.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '06/04/2025',
    tecResponsable: 'Felipe J.',
    tecAsignado: true,
    estado: 2,
  },
  {
    id: 'tx-006',
    nroCompra: 1677245167,
    objetoCompra: 'Uso eficiente de equipos de protección personal (EPP)',
    tipo: 'curso',
    solicitante: 'Agustín J.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '15/03/2025',
    tecResponsable: 'Mariana Q.',
    tecAsignado: true,
    estado: 2,
  },
  {
    id: 'tx-007',
    nroCompra: 1379986451,
    objetoCompra: 'Gestión de emergencias y primeros auxilios en campo',
    tipo: 'curso',
    solicitante: 'Tamara P.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '05/03/2025',
    tecResponsable: 'Fiorella K.',
    tecAsignado: true,
    estado: 2,
    pendienteDe: 'Ronnie James',
  },
  {
    id: 'tx-008',
    nroCompra: 8972461998,
    objetoCompra: 'Fundamentos de eficiencia energética en redes de distribución',
    tipo: 'curso',
    solicitante: 'Tamara P.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '11/02/2025',
    tecResponsable: 'Joaquín R.',
    tecAsignado: false,
    estado: 4,
    pendienteDe: 'Liberada',
  },
  // Materials
  {
    id: 'tx-009',
    nroCompra: 6884361,
    objetoCompra: 'Guantes dieléctricos clase 00 y clase 2',
    tipo: 'material',
    solicitante: 'Natalia Cuello',
    areaSolicitante: 'Técnica',
    fechaIngreso: '01/05/2025',
    costoTotal: 'u$d 6.775',
    tecResponsable: 'Miguel F.',
    tecAsignado: true,
    estado: 2,
    pendienteDe: 'Abastecimiento',
    comentarios: 'Estudiando alternativas',
  },
  {
    id: 'tx-010',
    nroCompra: 8884361,
    objetoCompra: 'Proyector y pantalla retráctil',
    tipo: 'material',
    solicitante: 'Lucía Faúndez',
    areaSolicitante: 'Gerencial',
    fechaIngreso: '12/02/2025',
    costoTotal: 'u$d 3.145',
    tecResponsable: 'Mariana Q.',
    tecAsignado: true,
    estado: 2,
    pendienteDe: 'Distrito',
  },
  {
    id: 'tx-011',
    nroCompra: 9884361,
    objetoCompra: 'Pértigas aisladas telescópicas',
    tipo: 'material',
    solicitante: 'Martín Bentancor',
    areaSolicitante: 'Técnica',
    fechaIngreso: '21/01/2025',
    costoTotal: 'u$d 8.210',
    tecResponsable: 'Miguel F.',
    tecAsignado: true,
    estado: 2,
    pendienteDe: 'Pereira Rosa',
  },
  {
    id: 'tx-012',
    nroCompra: 10884361,
    objetoCompra: 'Maquetas de transformadores y seccionadores',
    tipo: 'material',
    solicitante: 'Andrés Fleitas',
    areaSolicitante: 'Técnica',
    fechaIngreso: '24/02/2025',
    costoTotal: 'u$d 56.025',
    tecResponsable: 'Joaquín R.',
    tecAsignado: true,
    estado: 2,
    pendienteDe: 'Abastecimiento',
  },
  // Hojas de servicio
  {
    id: 'tx-013',
    nroCompra: 57923415,
    objetoCompra: 'Operador de barquilla y consignación en barquilla.',
    tipo: 'hoja_servicio',
    solicitante: 'Andrés Fleitas',
    areaSolicitante: 'Administrativa',
    fechaIngreso: '01/02/2025',
    tecResponsable: 'Miguel F.',
    tecAsignado: true,
    estado: 2,
  },
  {
    id: 'tx-014',
    nroCompra: 96182145,
    objetoCompra: 'Comunicación protocolar CMD Brigada',
    tipo: 'hoja_servicio',
    solicitante: 'Carolina Techera',
    areaSolicitante: 'Liderazgo',
    fechaIngreso: '12/01/2025',
    tecResponsable: 'Mariana Q.',
    tecAsignado: true,
    estado: 2,
  },
  {
    id: 'tx-015',
    nroCompra: 96918367,
    objetoCompra: 'Pértigas aisladas telescópicas',
    tipo: 'hoja_servicio',
    solicitante: 'Diego Cabrera',
    areaSolicitante: 'Técnica',
    fechaIngreso: '21/12/2024',
    tecResponsable: 'Miguel F.',
    tecAsignado: true,
    estado: 2,
  },
  // Almuerzos
  {
    id: 'tx-016',
    nroCompra: 54621354,
    objetoCompra: 'Instrumentos de medida',
    tipo: 'almuerzo',
    solicitante: 'Luisiana Kor',
    areaSolicitante: 'Liderazgo',
    fechaIngreso: '05/04/2025',
    nroParticipantes: 25,
    lugar: 'CCA',
    fechaNecesidad: '28/04/2025',
    tecResponsable: undefined,
    tecAsignado: false,
    estado: 0,
  },
  {
    id: 'tx-017',
    nroCompra: 33254546,
    objetoCompra: 'Consignación en baja tensión',
    tipo: 'almuerzo',
    solicitante: 'Mariana Q.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '02/04/2025',
    fechaNecesidad: '17/04/2025',
    tecResponsable: 'Mariana Q.',
    tecAsignado: true,
    estado: 1,
  },
  {
    id: 'tx-018',
    nroCompra: 13525277,
    objetoCompra: 'Tareas en altura módulo 4',
    tipo: 'almuerzo',
    solicitante: 'Felipe J.',
    areaSolicitante: 'Técnica',
    fechaIngreso: '02/04/2025',
    fechaNecesidad: '11/04/2025',
    tecResponsable: 'Felipe J.',
    tecAsignado: true,
    estado: 2,
    comentarios: 'Esperando respuesta del servicio catering.',
  },
  // Alojamiento
  {
    id: 'tx-019',
    nroCompra: 4237895,
    objetoCompra: 'Jornada trayecto en parque minas',
    tipo: 'alojamiento',
    solicitante: 'Andrés Fleitas',
    areaSolicitante: 'Liderazgo',
    fechaIngreso: '24/04/2025',
    fechaNecesidad: '13/05/2025',
    nroParticipantes: 35,
    noches: 2,
    tecResponsable: 'Joaquín R.',
    tecAsignado: true,
    estado: 2,
    comentarios: '4 celíacos 2 diabéticos',
  },
];

export const mockPendingAssignment: Transaction[] = mockTransactions.filter(
  (t) => t.estado === 0
);

export const mockInTreatment: Transaction[] = mockTransactions.filter(
  (t) => t.estado === 2
);
```

---

## Mock Data (`/src/data/users.ts`)

```ts
import type { User } from '../types';

export const mockUsers: User[] = [
  { id: 'u-1', nombre: 'Franco', apellido: 'Rossi Vázquez', role: 'jefe', initials: 'FR' },
  { id: 'u-2', nombre: 'Joaquín', apellido: 'Roballo', role: 'tecnico', area: 'Desarrollo', initials: 'JR' },
  { id: 'u-3', nombre: 'Mariana', apellido: 'Quedes', role: 'tecnico', area: 'Desarrollo', initials: 'MQ' },
  { id: 'u-4', nombre: 'Felipe', apellido: 'Joan', role: 'tecnico', area: 'Desarrollo', initials: 'FJ' },
  { id: 'u-5', nombre: 'Miguel', apellido: 'Flores', role: 'tecnico', area: 'Desarrollo', initials: 'MF' },
  { id: 'u-6', nombre: 'Fiorella', apellido: 'Kuster', role: 'tecnico', area: 'Desarrollo', initials: 'FK' },
  { id: 'u-7', nombre: 'Ana María', apellido: 'Pérez', role: 'solicitante', area: 'Técnica', initials: 'AP' },
  { id: 'u-8', nombre: 'Martín', apellido: 'Bentancor', role: 'solicitante', area: 'Técnica', initials: 'MB' },
  { id: 'u-9', nombre: 'Lucía', apellido: 'Fagúndez', role: 'solicitante', area: 'Gerencial', initials: 'LF' },
];

export const devTechnicians = mockUsers.filter(u => u.role === 'tecnico');
```

---

## Mock Data (`/src/data/expirations.ts`)

```ts
import type { Expiration } from '../types';

export const mockExpirations: Expiration[] = [
  {
    id: 'exp-1',
    nombreServicio: 'Aromatizantes y artículos de limpieza para centros técnicos',
    nroCompra: 1343252,
    areaSolicitante: 'Administrativa',
    tecResponsable: 'Martín Bentancor',
    fechaVencimiento: '06/04/2025',
    urgencia: 'inminente',
    checked: false,
  },
  {
    id: 'exp-2',
    nombreServicio: 'Mantenimiento preventivo de grúas aisladas',
    nroCompra: 4252626,
    areaSolicitante: 'Técnica',
    tecResponsable: 'Lucía Fagúndez',
    fechaVencimiento: '15/04/2025',
    urgencia: 'inminente',
    checked: false,
  },
  {
    id: 'exp-3',
    nombreServicio: 'Calibración de instrumentos de medición eléctrica',
    nroCompra: 6884361,
    areaSolicitante: 'Técnica',
    tecResponsable: 'Jorge Piriz',
    fechaVencimiento: '25/06/2025',
    urgencia: 'proximo',
    checked: false,
  },
  {
    id: 'exp-4',
    nombreServicio: 'Servicio de mensajería intercentros',
    nroCompra: 4237895,
    areaSolicitante: 'Administrativa',
    tecResponsable: 'Natalia Cuello',
    fechaVencimiento: '11/07/2025',
    urgencia: 'proximo',
    checked: false,
  },
  {
    id: 'exp-5',
    nombreServicio: 'Limpieza y verificación de tableros en CETEC Este',
    nroCompra: 1361435,
    areaSolicitante: 'Técnica',
    tecResponsable: 'Andrés Fleitas',
    fechaVencimiento: '31/07/2025',
    urgencia: 'proximo',
    checked: false,
  },
  {
    id: 'exp-6',
    nombreServicio: 'Servicio de inspección de EPP',
    nroCompra: 4251162,
    areaSolicitante: 'Técnica',
    tecResponsable: 'Carolina Techera',
    fechaVencimiento: '01/08/2025',
    urgencia: 'lejano',
    checked: false,
  },
  {
    id: 'exp-7',
    nombreServicio: 'Reposición de material aislante y conos de seguridad',
    nroCompra: 6884361,
    areaSolicitante: 'Técnica',
    tecResponsable: 'Diego Cabrera',
    fechaVencimiento: '04/10/2025',
    urgencia: 'lejano',
    checked: true,
  },
  {
    id: 'exp-8',
    nombreServicio: 'Contratación de coffee break para jornadas de capacitación',
    nroCompra: 4231478,
    areaSolicitante: 'Administrativa',
    tecResponsable: 'Natalia Cuello',
    fechaVencimiento: '13/11/2025',
    urgencia: 'lejano',
    checked: false,
  },
];
```

---

## Pages

### `/` — Role Selector (index.astro)

Landing page to choose which view to enter (mockup only). Not part of the real app.

UI: centered card with UTE logo, headline "Seleccionar vista", three buttons:
- "Solicitante" → `/solicitante`
- "Jefe de departamento" → `/admin`
- "Técnico de desarrollo" → `/tecnico`

Small disclaimer: `"Esta es una demostración interactiva del prototipo."`

---

### `/solicitante` — Página de Solicitante

**User shown:** Rossi Vázquez, Franco (in TopBar)

**Layout:**
```
TopBar
Breadcrumb
PageHeader ("Desarrollo de cursos")
[main content — 3/4 width] [Sidebar — 1/4 width]
  RequestTypeButtons
  ActiveRequestsTable       Sidebar links
  AreaRequestsTable
```

**RequestTypeButtons:** 7 buttons in a flex-wrap row
- Orange: Compra de cursos, Compra de materiales, Almuerzos, Alojamiento, Impresiones
- Teal: Hoja de servicio, Entrada de mercancía

Clicking any button opens `RequestForm` modal for that type.

**ActiveRequestsTable sections:** Cursos, Almuerzos, Impresiones
Each section shows a table with mock data filtered to `solicitante === 'Lucía Fagúndez'` (the mock logged-in user)

**AreaRequestsTable:** collapsible sections — Cursos, Hojas de servicio, Almuerzos, Impresiones, Alojamientos

**Sidebar:**
- Distribución de almuerzos (button)
- Límite de gasto (button)
- Centros de capacitación (button)
- Más información (button)

---

### `/admin` — Tablero Administrador (Jefe)

**User shown:** Rossi Vázquez, Franco

**Layout:**
```
TopBar
Breadcrumb
PageHeader ("Desarrollo de cursos: Tablero administrador")
[main content — 3/4 width] [Sidebar — 1/4 width]
  SummaryBar                Almuerzos del día (button)
  PendingAssignPanel        Gestión de equipo (button)
  InTreatmentPanel          ---
  AllTransactionsPanel      Vencimientos inminentes (2)
  ExpirationsPanel          Vencimientos próximos (3)
                            Vencimientos lejanos (3)
```

**SummaryBar:** Shows counts grouped by type
- Cursos: 2 pendientes, 7 en tratamiento
- Materiales: 1 pendiente, 4 en tratamiento
- Hoja de servicio: 0 pendientes, 3 en tratamiento
- Alojamiento: 0 pendientes, 2 en tratamiento
- Almuerzo: 1 pendiente

**PendingAssignPanel:**
- Non-collapsible when there are pending items
- Shows `"Respire: No hay nuevas solicitudes para asignar."` when empty (toggle via state for demo)
- Table columns: Objeto de compra, Solicitado por, Área solicitante, Fecha de ingreso, Costo total, Fecha de necesidad, Es proveedor?, Asignar técnico
- "Asignar →" button opens a simple dropdown/modal to pick a technician name

**InTreatmentPanel:**
- Collapsible, shows `En tratamiento (14)` count
- Filter buttons: Todos | Joaquín R. | Mariana Q. | Felipe J. | Miguel F.
- Table grouped by type (Cursos, Materiales, Hojas de servicio)
- Clicking a row opens `TransactionModal`

**AllTransactionsPanel:**
- Collapsible, `+ Todas las transacciones`, with Archive button
- Grouped by type, then by technician, then collapsible by state
- Shows: En tratamiento (N), Finalizado (N), Rechazado (N)

**ExpirationsPanel:**
- Collapsible, `+ Próximos vencimientos (2) (3) (3)` with colored counts
- Table: Nombre de servicio, Nro de compra, Área solicitante, Técnico responsable, Fecha vencimiento
- Rows color-coded by urgency

**TransactionModal:**
Triggered when clicking a transaction row anywhere in the admin view.

Fields:
- Title: `[objetoCompra] - Nº[nroCompra]`
- Responsable: dropdown (devTechnicians list + "Sin asignar")
- Estado: dropdown (0–4 labels)
- Estrategia de liberación: textarea
- Pendiente de: text input
- Datos adjuntos: text input
- Archivos adjuntos: static list of 2–3 fake filenames with icons (view/edit/download)
- Footer: `Editar solicitud` link (no-op) | Cancelar button | Guardar button (updates state in demo)

---

### `/tecnico` — Tablero Técnico de Desarrollo

**User shown:** Joaquín R. (filtered view — only shows his assigned items)

**Layout:**
```
TopBar
Breadcrumb
PageHeader ("Desarrollo de cursos: Tablero administrador")
[main content — 3/4 width] [Sidebar — 1/4 width]
  SummaryBar (filtered)     Almuerzos del día
  MyProcessesPanel          Gestión de equipo
  AllTransactionsPanel      ---
  ExpirationsPanel          Vencimientos (2 categories)
```

**SummaryBar:** Only types Joaquín has assignments for
- Cursos: 3 en tratamiento
- Materiales: 1 en tratamiento
- Alojamiento: 1 en tratamiento

**MyProcessesPanel:**
- `Procesos a mi cargo (5)` with technician filter button showing `Joaquín R.`
- Shows only `tecResponsable === 'Joaquín R.'` items
- Sections: Cursos, Materiales, Alojamiento
- Columns: Objeto de compra, Solicitado por, Área solicitante, Fecha de ingreso, Costo total, Pendiente de, Comentarios
- Recently assigned items show an orange dot/alert badge

**AllTransactionsPanel:** Same as admin but pre-filtered to Joaquín's items

**ExpirationsPanel:** Same structure, but only Joaquín's expirations

---

## Component Specs

### TopBar
```tsx
// Props: userName: string
// Layout: flex justify-between items-center px-4 py-2 bg-white border-b shadow-sm
// Left: UTE logo (text "ute" styled) + "Desarrollo de cursos" text
// Center: search input (decorative, no function)
// Right: userName + chevron dropdown (decorative)
```

### Breadcrumb
```tsx
// Props: crumbs: { label: string; href?: string }[]
// Small gray text, > separated, last item is current page (no link)
// "Gestión Humana > G.S. Desarrollo de Personas > Formación > Sitio interno > Desarrollo de cursos"
```

### PageHeader
```tsx
// Props: title: string; subtitle?: string
// Full-width dark teal banner
// bg-ute-teal text-white px-8 py-6 text-2xl font-bold
```

### Badge (state badge)
```tsx
// Props: estado: TransactionState
// Maps state number to label and color classes
// Rounded pill, small text
const ESTADO_MAP = {
  0: { label: 'Pendiente', classes: 'bg-gray-200 text-gray-600' },
  1: { label: 'Asignado', classes: 'bg-blue-100 text-blue-700' },
  2: { label: 'En Tratamiento', classes: 'bg-sky-100 text-ute-teal font-semibold' },
  3: { label: 'Finalizado', classes: 'bg-green-100 text-green-700' },
  4: { label: 'Rechazado', classes: 'bg-red-100 text-red-700' },
}
```

### CollapsibleSection
```tsx
// Props: title: string; count?: number; defaultOpen?: boolean; children: ReactNode
// Shows title with +/- toggle
// Animates open/close with useState
// Header: flex justify-between items-center py-2 cursor-pointer
```

### RequestForm (multi-step modal)
```tsx
// Props: tipo: PurchaseType; onClose: () => void
// 3 steps with StepIndicator at top
// Step data depends on tipo (all show 3 steps; fields vary)
// On final Solicitar: shows brief success message, closes modal
// Stores form state in useState across steps
```

### StepIndicator
```tsx
// Props: steps: number; current: number
// Renders dots connected by lines
// Active dot: bg-ute-teal, inactive: bg-gray-300
```

### TransactionModal
```tsx
// Props: transaction: Transaction; technicians: User[]; onClose: () => void; onSave: (updated: Transaction) => void
// Full modal overlay, white card, shadow
// Editable fields: responsable (select), estado (select), estrategiaLiberacion (textarea), pendienteDe (input)
// Static display: archivos adjuntos (fake list)
// Save triggers onSave callback to update parent state
```

### SummaryBar
```tsx
// Props: transactions: Transaction[]
// Groups by tipo, counts pending (estado===0) and in-treatment (estado===2)
// Horizontal flex row of stat boxes
// Each box: type label, count with colored dot (orange=pending, teal=in-treatment)
```

### PendingAssignPanel
```tsx
// Props: pending: Transaction[]; technicians: User[]; onAssign: (txId, techName) => void
// If pending.length === 0: shows "Respire: No hay nuevas solicitudes para asignar."
// Otherwise: table grouped by tipo
// Asignar button: opens inline dropdown or small popover with technician names
```

---

## Multi-Step Form Field Specs

### Compra de cursos
**Step 1:** Nombre del curso (text), Área solicitante (select), Fecha de necesidad (date), Adjuntar archivos (file input — decorative)
**Step 2:** Empresa (text, helper: "Nombre y RUT o número de proveedor UTE"), Proveedora de UTE (checkbox), Persona de contacto (text), Justificación (textarea), Adjudicación (textarea)
**Step 3:** Autorizado por (text), Cantidad de horas (number), Costo total (number + "USD" badge), Centro de costo (text, link: "Listado de centros de costo"), Datos bancarios (textarea, helper: "Solo para compras en el exterior")

### Compra de materiales
**Step 1:** Descripción del material (text), Área solicitante (select), Cantidad (number), Fecha de necesidad (date)
**Step 2:** Empresa (text), Proveedora de UTE (checkbox), Persona de contacto (text), Justificación (textarea)
**Step 3:** Autorizado por (text), Costo total (number + USD), Centro de costo (text), Centro técnico destino (select: 1–4)

### Almuerzos
**Step 1:** Nombre del curso (text), Área solicitante (select), Fecha del almuerzo (date), Número de participantes (number)
**Step 2:** Lugar (text), Requerimientos dietéticos (textarea), Justificación (textarea)
**Step 3:** Autorizado por (text), Costo estimado (number + USD), Centro de costo (text)

### Alojamiento
**Step 1:** Nombre del evento (text), Área solicitante (select), Fecha de ingreso (date), Fecha de egreso (date)
**Step 2:** Número de participantes (number), Requerimientos especiales (textarea), Justificación (textarea)
**Step 3:** Autorizado por (text), Costo total (number + USD), Centro de costo (text), Datos bancarios (textarea)

### Impresiones
**Step 1:** Descripción (text), Área solicitante (select), Fecha de necesidad (date), Enlace al documento (url input)
**Step 2:** Cantidad (number), Tipo de impresión (select), Justificación (textarea)
**Step 3:** Autorizado por (text), Costo estimado (number + USD), Centro de costo (text)

### Hoja de servicio / Entrada de mercancía — 2 steps only
**Step 1:** Nro de compra asociado (number), Descripción (text), Fecha (date)
**Step 2:** Observaciones (textarea), Adjuntar archivos (file — decorative)

---

## UTE Logo (text-based, no image needed)

```tsx
// Render as styled text: "ute" lowercase, bold
// The "t" has an orange right-angle accent — simulate with:
<span className="font-bold text-ute-teal text-xl">u</span>
<span className="font-bold text-ute-orange text-xl">t</span>
<span className="font-bold text-ute-teal text-xl">e</span>
// Or simply: <span className="font-bold">ute</span> in teal with orange "t"
```

---

## Interaction Behaviors (mockup-specific)

### Assigning a technician (admin view)
1. User clicks "Asignar →" button on a pending transaction
2. Dropdown appears with technician names
3. Selecting one updates that transaction's `tecResponsable` and `estado` to `1`
4. Row moves out of pending panel, appears in in-treatment panel
5. Pending panel re-checks if empty → shows "Respire" message

### Opening/updating a transaction
1. Clicking any transaction row opens `TransactionModal`
2. User can change `estado`, `tecResponsable`, `pendienteDe`, `estrategiaLiberacion`
3. "Guardar" applies changes to local state (array update)
4. Modal closes; table row reflects new values

### Multi-step form submission
1. User clicks a request type button
2. Modal opens at Step 1 with empty fields
3. "Siguiente" validates (basic: required check) and advances
4. "Anterior" goes back, preserving data
5. "Solicitar" on step 3: shows brief `"✓ Solicitud ingresada correctamente"` success state, then auto-closes after 2s
6. New transaction added to mock data with `estado: 0`

### Collapsible sections
- Default open: PendingAssignPanel (if has items), SummaryBar always visible
- Default closed: AllTransactionsPanel, ExpirationsPanel
- InTreatmentPanel: default open

### Technician filter (InTreatmentPanel)
- "Todos" shows all, individual buttons filter by that technician's items
- Active filter button: `bg-ute-teal text-white`, inactive: outlined

---

## Copy (all UI strings in Spanish)

### Navigation
- `"Buscar en este sitio..."` (search placeholder)
- `"Gestión Humana > G.S. Desarrollo de Personas > Formación > Sitio interno > Desarrollo de cursos"`

### Buttons
- `"Compra de cursos"`, `"Compra de materiales"`, `"Almuerzos"`, `"Alojamiento"`, `"Impresiones"`
- `"Hoja de servicio"`, `"Entrada de mercancía"`
- `"Siguiente"`, `"Anterior"`, `"Solicitar"`, `"Cancelar"`
- `"Asignar →"`, `"Guardar"`, `"Editar solicitud"`
- `"Archivo"`, `"Todos"`

### Section titles
- `"Mis solicitudes activas:"`
- `"Solicitudes de mi área:"`
- `"Pendiente asignación"`
- `"En tratamiento (N)"`
- `"Todas las transacciones"`
- `"Próximos vencimientos"`
- `"Procesos a mi cargo (N)"`

### Empty states
- `"Respire: No hay nuevas solicitudes para asignar."`
- `"No hay transacciones en esta categoría."`

### Table column headers (main transaction table)
- `"Objeto de compra:"`, `"Fecha de ingreso:"`, `"N° de compra:"`, `"Tec. responsable:"`, `"Estado:"`, `"Pendiente de:"`, `"Comentarios:"`
- `"Solicitado por:"`, `"Área solicitante:"`, `"Costo total:"`, `"Fecha de necesidad:"`, `"Es proveedor?"`, `"Asignar técnico"`
- `"Nro de compra:"`, `"Area solicitante"`, `"Técnico responsable:"`, `"Fecha vencimiento:"`

### Sidebar links
- `"Distribución de almuerzos"`, `"Límite de gasto"`, `"Centros de capacitación"`, `"Más información"`
- `"Almuerzos del día"`, `"Gestión de equipo"`

### Vencimientos sidebar
- `"Vencimientos inminentes"`, `"Vencimientos próximos"`, `"Vencimientos lejanos"`

---

## Astro Config Notes

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [react(), tailwind()],
});
```

All interactive React components need `client:load` directive in `.astro` files:
```astro
<AdminDashboard client:load transactions={mockTransactions} />
```

Pass all mock data as props from the Astro page into the React component tree.

---

## Prototype Scope (what NOT to build)

- No authentication / login page (use role selector on `/` instead)
- No real API calls or database
- No file upload (file inputs are decorative)
- No email/notification system
- No search functionality
- No pagination (show all mock records)
- No print/export
- The "Editar solicitud" link in the modal is a no-op (`href="#"`)
- Sidebar quick-links are buttons with no destination (decorative)
- The Archive button is decorative (no archive view page needed)

---

## Notes for Claude Code

- Use `client:load` for all React islands
- Keep Astro pages thin — pass mock data as props, all logic in React
- Tailwind only — no CSS modules or inline styles
- Use `lucide-react` for all icons (FileText, ChevronDown, ChevronUp, X, Check, AlertCircle, Clock, Calendar, User, Search, Bell)
- All components should be typed with the interfaces defined in `/src/types/index.ts`
- Transaction state updates: lift state up to the page-level React component so changes reflect across all panels
- The `PurchaseType` label map for display:
  ```ts
  const TYPE_LABELS: Record<PurchaseType, string> = {
    curso: 'Cursos',
    material: 'Materiales',
    almuerzo: 'Almuerzos',
    alojamiento: 'Alojamientos',
    impresion: 'Impresiones',
    hoja_servicio: 'Hojas de servicio',
    entrada_mercancia: 'Entradas de mercancía',
  };
  ```

---

## Visual Reference Images

> All 7 reference images are in `/reference/`. Always consult these before implementing any screen.
> They are the ground truth for spacing, colors, typography, table structure, and interaction patterns.

---

### image_124.png — Solicitante main page (full view)

**Route:** `/solicitante`
**What it shows:** The complete solicitante landing page — the most important reference for the requester view.

**TopBar (observe carefully):**
- Left: "ute" logo in teal/orange + "Desarrollo de cursos" in gray text, small, next to logo
- Center: search bar — rounded pill, light gray border, "Buscar en este sitio...." placeholder + search icon
- Right: "Rossi Vázquez, Franco ▾" — name with dropdown chevron, no avatar
- White background, subtle bottom border/shadow

**Left collapse arrow:**
- There is a ">" arrow button on the left edge of the page (SharePoint sidebar toggle), floating vertically centered — render as a small `>` button, `bg-white border border-gray-300 rounded-r`, positioned fixed left

**Breadcrumb (observe carefully):**
- "Gestión Humana > G.S. Desarrollo de Personas > Formación > Sitio interno > Desarrollo de cursos"
- Very small text `text-xs`, links are teal/blue, current page is plain text
- Sits ABOVE the page header banner, not inside it

**Page header banner:**
- Full-width dark teal `#1B6CA8` block
- Title: "Desarrollo de cursos" — large, bold, white, centered
- Left padding for the sidebar toggle arrow

**Request type buttons card:**
- White card with light gray border, moderate padding
- Row 1: 5 orange buttons: "Compra de cursos", "Compra de materiales", "Almuerzos", "Alojamiento", "Impresiones"
- Row 2 (centered, 2 buttons): teal outlined buttons: "Hoja de servicio", "Entrada de mercancía"
- Orange buttons: solid orange background, white text, rounded
- Teal buttons: white background, teal border and text, rounded
- Buttons are NOT full width — they wrap naturally, centered

**Sidebar (right, fixed width ~220px):**
- 4 stacked buttons: "Distribución de almuerzos", "Límite de gasto", "Centros de capacitación", "Más información"
- Each is a white button with teal border and teal text, full width within sidebar
- Slight rounding, no fill

**"Mis solicitudes activas:" section:**
- Section title: teal, bold, with a document icon (📄) before the text
- "Archivo" button top-right: white bg, teal border, small archive icon, teal text
- Sub-sections by type: "Cursos:", "Almuerzos:", "Impresiones:" — bold black labels, no box
- Each sub-section has a table with light blue `#D5E8F5` header row
- Table header text: teal, bold, small caps feel, left-aligned
- Table rows: alternating white / very light gray or just white with bottom border
- "Tec. responsable" column shows a small checkbox (☐ unchecked or ☑ checked) before the name
- Estado column: colored text labels (no pill badges in this view — just colored text)
  - "0. Pendiente" — gray
  - "1. Asignado" — dark text
  - "2. En Tratamiento" — teal/blue text
  - "3. Finalizado" — green text
  - "4. Cancelado" — red text

**Cursos table columns:**
`Objeto de compra: | Fecha de ingreso: | N° de compra: | Tec. responsable: | Estado: | Pendiente de: | Comentarios:`

**Almuerzos table columns:**
`Nombre de curso | Fecha de ingreso: | Código de curso | Fecha | Tec responsable: | Estado: | Comentarios:`

**Impresiones table columns:**
`Objeto de compra: | Fecha de ingreso: | Código de curso | Fecha de necesidad: | Responsable: | Estado: | Comentarios:`

**"Solicitudes de mi área:" section:**
- Same structure as above — title with document icon, "Archivo" top-right
- Sub-sections are COLLAPSIBLE — shown with "– Cursos:" (expanded) and "+ Hojas de servicio:", "+ Almuerzos:", "+ Impresiones:", "+ Alojamientos:" (collapsed)
- The "–" / "+" is a toggle prefix before the label
- Area table columns add "Solicitante:" column between "Objeto de compra:" and "Fecha de ingreso:"

**General layout:**
- Page bg: light gray `#F5F5F5`
- Content max-width centered, with left sidebar toggle arrow
- Main content + right sidebar in a row (main ~75%, sidebar ~25%)
- Cards have white bg, subtle border `border border-gray-200`, rounded-sm, padding

---

### image_125.png — Course purchase form (3-step modal)

**Route:** Triggered from "Compra de cursos" button on `/solicitante`
**What it shows:** The 3-step wizard form, showing all 3 steps side by side (for reference)

**Modal container:**
- White card, `rounded-lg shadow-lg`, ~480px wide
- Title: "Solicitud de compra de cursos" — teal, bold, `text-xl`
- Close button (×): top-right, gray
- Step indicator: 3 dots connected by a line — filled teal dot = completed/active, empty gray = upcoming
  - Step 1: first dot filled, rest empty
  - Step 2: first two filled, last empty
  - Step 3: all three filled

**Step 1 fields:**
- "Nombre del curso:" — text input, full width
- "Área solicitante:" — select dropdown, shows "No aplica" with chevron, ~half width
- "Fecha de necesidad:" — date input with calendar icon on right, ~half width
- "📎 Adjuntar archivos" — link/button, small, teal, with paperclip icon
- Footer: "Cancelar" (outlined) | "Siguiente" (orange filled) — right-aligned

**Step 2 fields:**
- "Empresa:" — text input, full width, helper text below: "Nombre y RUT o número de proveedor UTE" in small gray
- "Proveedora de UTE:" — label + checkbox (square, right of label)
- "Persona de contacto:" — text input, full width
- "Justificación:" — textarea, ~3 rows
- "Adjudicación:" — textarea, ~3 rows
- Footer: "Anterior" (outlined teal) | "Siguiente" (orange filled)

**Step 3 fields:**
- "Autorizado por:" — text input, full width
- "Cantidad de horas:" — text input, ~half width
- "Costo total:" — number input + "USD" badge on right (orange/teal badge, same height as input)
- "Centro de costo:" — text input, full width, link below: "Listado de centros de costo" in small teal
- "Datos bancarios:" — textarea, helper text below: "Solo para compras en el exterior"
- Footer: "Anterior" (outlined) | "Solicitar" (orange filled) — right-aligned

**Field label style:** `text-sm text-gray-700`, right of label or above — in this form labels are LEFT of inputs (inline layout), except textareas which are above
**Input style:** `border border-gray-300 rounded px-3 py-1.5 text-sm w-full focus:border-ute-teal`

---

### image_126.png — Admin dashboard, empty pending state

**Route:** `/admin`
**What it shows:** Tablero administrador when there are NO pending items to assign

**Key differences from image_127:**
- SummaryBar shows ONLY "en tratamiento" counts (no "pendientes" row) — Cursos 7, Materiales 4, Hoja de servicio 3, Alojamiento 2
- "Pendiente asignación" panel is REPLACED by the "Respire" message card:
  - Full-width white card, centered text: "Respire: No hay nuevas solicitudes para asignar."
  - Text is teal/blue, bold, centered — a calm reassuring message
- "En tratamiento (14)" section: collapsed (+), with filter buttons visible even when collapsed: Todos | Joaquín R. | Mariana Q. | Felipe J | Miguel F.
  - "Todos" button: filled teal bg, white text — active state
  - Other buttons: white bg, teal border and text — inactive outlined
- "Todas las transacciones" section: collapsed (+) with "Archivo" button on right
- "Próximos vencimientos (2) (3) (3)" section: collapsed (+)
  - The three counts in parentheses after the title are colored: red (2), orange (3), green (3)

---

### image_127.png — Admin dashboard, pending items visible

**Route:** `/admin`
**What it shows:** Tablero administrador with unassigned requests showing

**SummaryBar (detailed observation):**
- Shows both "pendientes" (orange dot) AND "en tratamiento" (teal dot) counts per type
- Layout: type name bold, then two lines: "N pendientes" with orange dot, "N en tratamiento" with teal dot
- Types shown: Cursos (2 pendientes, 7 en tratamiento), Materiales (1 pendiente, 4 en tratamiento), Hoja de servicio (3 en tratamiento — no pending), Alojamiento (2 en tratamiento), Almuerzo (1 pendiente)
- Dots: small colored circles `w-5 h-5 rounded-full flex items-center justify-center text-xs text-white font-bold`
- Orange dot = pending, teal/dark dot = in treatment

**"Pendiente asignación" section (critical — always visible when there are items):**
- Section header: orange info icon (ℹ️ in orange circle) + "Pendiente asignación" in dark text, bold
- NOT collapsible — always open when there are pending items
- Sub-sections by type: "Cursos:", "Materiales:", "Almuerzo:" — bold labels, then table

**Cursos pending table columns:**
`Objeto de compra: | Solicitado por: | Área solicitante: | Fecha de ingreso: | Costo total: | Fecha de necesidad: | Es proveedor? | Asignar técnico`
- "Asignar técnico" column: each row has a small button `Asignar →` — white bg, gray border, small text

**Materiales pending table columns:** Same as cursos

**Almuerzo pending table columns:**
`Objeto de compra: | Solicitado por: | Área solicitante: | Fecha de ingreso: | Nro Participantes: | Lugar: | Fecha de necesidad: | Asignar técnico`

---

### image_128.png — Transaction detail modal

**Route:** Triggered by clicking any transaction row
**What it shows:** The management modal for updating a request's status/assignment

**Modal layout:**
- Centered, ~460px wide, white bg, rounded, shadow
- Surrounding overlay: dark teal `#1B6CA8` full screen background (not black overlay — UTE teal!)
- Header:
  - "Solicitud de compra de curso" — small, teal, light weight
  - "Operador de dron - Nº512879" — large, bold, black
  - × close button top-right, gray

**Fields (label: input, inline layout):**
- "Responsable:" — select dropdown showing "Sin asignar ▾" (~180px wide, outlined)
- "Estado:" — select dropdown showing "Pendiente asignación ▾" (~200px wide, outlined)
- "Estrategia de liberación:" — textarea (~4 rows, full width after label)
- "Pendiente de:" — text input (full width after label)
- "Datos adjuntos:" — text input (full width after label)
- "Archivos adjuntos:" — label, then below it a list of linked filenames with icon buttons:
  - "Solicitud actividad formativa externa.msg" + 3 icon buttons (view/edit/download)
  - "Autorización actividad formativa externa.msg" + 3 icon buttons
  - "Operador drones delta.docx" + 3 icon buttons
  - Filenames are teal links, icon buttons are small gray squares

**Footer:**
- Left: "✏️ Editar solicitud" — teal link with pencil icon
- Right: "Cancelar" (outlined) | "Guardar" (orange filled)

**Label style:** `text-sm text-gray-600 w-32 flex-shrink-0` — fixed width labels creating a form grid

---

### image_129.png — Admin dashboard fully expanded (all sections open)

**Route:** `/admin`
**What it shows:** Complete admin view with En tratamiento, Todas las transacciones, AND Próximos vencimientos all expanded

**"En tratamiento (14)" expanded:**
- Header row shows "–" (dash = collapse), count, and filter buttons
- Grouped by type: "Cursos:", "Materiales", "Hojas de servicio"
- Cursos expanded table columns:
  `Objeto de compra: | Solicitado por | Área solicitante | Costo total: | Fecha de ingreso: | Pendiente de: | Tec. responsable: | Comentarios:`
- Tec. responsable column: shows checkbox (☐/☑) + short name "Miguel F."
- Rows are clickable (implied — click opens modal)

**"Todas las transacciones" expanded:**
- Shows "–" collapse, "Archivo" button
- Structure: `+ Cursos:` (collapsed), then `– Materiales:` (expanded showing sub-items)
- Under Materiales: technician names as sub-rows with `+` expander
  - `+ Ana María Pérez`
  - `– Felipe Joan` (expanded showing): `+ En tratamiento (5)`, `+ Finalizado (47)`, `– Rechazado (3)` (this one open, showing table)
  - Rechazado table: Objeto de compra | Solicitante: | Área solicitante: | Fecha de ingreso: | N° de compra: | Comentarios:
  - Then more technicians collapsed: `+ Joaquín Roballo`, `+ Lucas Hernández`, etc.
- Bottom: `+ Hojas de servicio:`, `+ Almuerzos:`, `+ Impresiones:`, `+ Alojamientos:` (all collapsed)

**"Próximos vencimientos" expanded:**
- Shows `– ℹ️ Próximos vencimientos` (open)
- Full table with color rows:
  - Red rows (inminente): bg `#FEE2E2` with small red square indicator at row start
  - Orange/yellow rows (proximo): bg `#FEF3C7`
  - Green rows (lejano): bg `#D1FAE5`
  - White rows (normal): no highlight
- Columns: `Nombre de servicio | Nro de compra: | Area solicitante | Técnico responsable: | Fecha vencimiento:`
- Some rows have a checkbox (☐) at the very start before the service name

---

### image_130.png — Técnico de desarrollo view

**Route:** `/tecnico`
**What it shows:** The filtered dashboard for an individual development technician (Joaquín R.)

**Key structural differences from admin view:**
- SummaryBar: only shows types Joaquín has — Cursos (3 en tratamiento), Materiales (1 en tratamiento), Alojamiento (1 en tratamiento) — no "pendientes" row, just in-treatment
- Sidebar vencimientos: only 2 items — "1 Vencimientos inminentes" (red) and "1 Vencimientos lejanos" (green) — fewer than jefe

**"Procesos a mi cargo (5)" section:**
- Header: "– 📄 Procesos a mi cargo (5)" with a filled teal button "Joaquín R." top-right (showing who this is)
- NOT the same as "En tratamiento" — this is the technician's personal list
- Grouped by type: Cursos, Materiales, Alojamiento
- One Curso row has an orange dot (●) indicator at the left — indicates recently modified/assigned alert
- Cursos columns: `Objeto de compra: | Solicitado por | Área solicitante | Fecha de ingreso: | Costo total: | Pendiente de: | Comentarios:`
- Materiales columns: same
- Alojamiento columns: `Objeto de compra: | Solicitado por | Área solicitante | Fecha de ingreso: | Fecha de necesidad | Nro participantes | Noches | Comentarios:`

**"Todas las transacciones" section:**
- Collapsed (+), "Archivo" button — same as admin

**"Próximos vencimientos" section (EXPANDED by default in this view):**
- Shows "– ℹ️ Próximos vencimientos" (open, no count badges)
- Table columns: `Nombre de servicio | Nro de compra: | Area solicitante | Fecha vencimiento:`
- Note: NO "Técnico responsable" column (irrelevant since this is their own view)
- Only 2 rows: 1 red (inminente), 1 green (lejano)

---

## Reference Image Quick Lookup

| Image | View | Key feature |
|---|---|---|
| image_124.png | `/solicitante` | Full solicitante page — tables, buttons, sidebar |
| image_125.png | Modal | 3-step form, all steps shown |
| image_126.png | `/admin` | Admin dashboard — empty pending ("Respire" state) |
| image_127.png | `/admin` | Admin dashboard — pending items visible + assignment table |
| image_128.png | Modal | Transaction detail/update modal |
| image_129.png | `/admin` | All sections fully expanded — transactions tree + vencimientos |
| image_130.png | `/tecnico` | Técnico personal view — Procesos a mi cargo |

