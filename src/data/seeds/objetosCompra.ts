export const seed = [
  // ── Cursos ──────────────────────────────────────────────────────────────────
  {
    id: 1, tipo: 'curso' as const,
    nombre: 'Coordinación efectiva en tareas de mantenimiento eléctrico',
    iva: false, costoTotal: 1506725, transaccionId: 1, empresaId: 1,
    codCurso: 101, cantidadHoras: 16, numeroParticipantes: 12,
  },
  {
    id: 2, tipo: 'curso' as const,
    nombre: 'Inspección y consignación de transformadores de distribución',
    iva: false, costoTotal: 706115, transaccionId: 2,
    codCurso: 102, cantidadHoras: 8, numeroParticipantes: 8,
  },
  {
    id: 5, tipo: 'curso' as const,
    nombre: 'Técnicas de negociación y resolución de conflictos',
    iva: false, costoTotal: 980000, transaccionId: 5, empresaId: 3,
    codCurso: 103, cantidadHoras: 12, numeroParticipantes: 15,
  },
  {
    id: 7, tipo: 'curso' as const,
    nombre: 'Seguridad en trabajos con tensión',
    iva: false, costoTotal: 1250000, transaccionId: 7, empresaId: 4,
    codCurso: 104, cantidadHoras: 20, numeroParticipantes: 10,
  },
  {
    id: 9, tipo: 'curso' as const,
    nombre: 'Liderazgo para supervisores de campo',
    iva: false, costoTotal: 650000, transaccionId: 9, empresaId: 3,
    codCurso: 105, cantidadHoras: 8, numeroParticipantes: 20,
  },
  {
    id: 13, tipo: 'curso' as const,
    nombre: 'Gestión de proyectos con metodología ágil',
    iva: false, costoTotal: 480000, transaccionId: 13, empresaId: 3,
    codCurso: 106, cantidadHoras: 16, numeroParticipantes: 12,
  },
  {
    id: 14, tipo: 'curso' as const,
    nombre: 'Primeros auxilios y RCP',
    iva: false, costoTotal: 320000, transaccionId: 14, empresaId: 4,
    codCurso: 107, cantidadHoras: 8, numeroParticipantes: 25,
  },
  // ── Materiales ──────────────────────────────────────────────────────────────
  {
    id: 3, tipo: 'material' as const,
    nombre: 'Pértigas aisladas telescópicas',
    iva: false, costoTotal: 6725, transaccionId: 3,
    cantidad: 4, centroTecnicoId: 1,
  },
  {
    id: 8, tipo: 'material' as const,
    nombre: 'Equipos de protección personal liniero',
    iva: false, costoTotal: 85000, transaccionId: 8, empresaId: 2,
    cantidad: 10, centroTecnicoId: 2,
  },
  {
    id: 10, tipo: 'material' as const,
    nombre: 'Casco dieléctrico clase E',
    iva: false, costoTotal: 45000, transaccionId: 10,
    cantidad: 20, centroTecnicoId: 1,
  },
  {
    id: 11, tipo: 'material' as const,
    nombre: 'Detector de tensión sonoro',
    iva: false, costoTotal: 95000, transaccionId: 11, empresaId: 2,
    cantidad: 6, centroTecnicoId: 3,
  },
  {
    id: 15, tipo: 'material' as const,
    nombre: 'Material de señalización para zonas de trabajo',
    iva: false, costoTotal: 38500, transaccionId: 15,
    cantidad: 1,
  },
  // ── Impresiones ─────────────────────────────────────────────────────────────
  {
    id: 16, tipo: 'impresion' as const,
    nombre: 'Manual de procedimientos de seguridad eléctrica',
    iva: false, costoTotal: 12000, transaccionId: 3,
    cantidad: 50, enlaceUrl: 'https://intranet.ute.com.uy/docs/manual-seg-electrica.pdf',
  },
  {
    id: 17, tipo: 'impresion' as const,
    nombre: 'Guía de primeros auxilios para trabajos en campo',
    iva: false, costoTotal: 8500, transaccionId: 10,
    cantidad: 80, enlaceUrl: 'https://intranet.ute.com.uy/docs/guia-primeros-auxilios.pdf',
  },
  // ── Almuerzos ───────────────────────────────────────────────────────────────
  {
    id: 4, tipo: 'almuerzo' as const,
    nombre: 'Almuerzo de trabajo — jornada de coordinación',
    iva: false, costoTotal: 18500, transaccionId: 4,
    lugar: 'CCA', fechaIngreso: '15/04/2025', fechaEgreso: '15/04/2025',
    participanteIds: [],
  },
  {
    id: 6, tipo: 'almuerzo' as const,
    nombre: 'Almuerzo institucional — cierre de capacitaciones Q1',
    iva: false, costoTotal: 45000, transaccionId: 6,
    lugar: 'Central', fechaIngreso: '30/06/2025', fechaEgreso: '30/06/2025',
    participanteIds: [],
  },
  {
    id: 20, tipo: 'almuerzo' as const,
    nombre: 'Almuerzo — Jornada de seguridad con tensión',
    iva: false, costoTotal: 22000, transaccionId: 7,
    lugar: 'CCA', fechaIngreso: '10/09/2025', fechaEgreso: '10/09/2025',
    participanteIds: [],
  },
  {
    id: 12, tipo: 'almuerzo' as const,
    nombre: 'Almuerzo — Taller liderazgo situacional',
    iva: false, costoTotal: 27000, transaccionId: 12,
    lugar: 'Central', fechaIngreso: '20/05/2025', fechaEgreso: '20/05/2025',
    participanteIds: [],
  },
  // ── Alojamientos ────────────────────────────────────────────────────────────
  {
    id: 18, tipo: 'alojamiento' as const,
    nombre: 'Alojamiento — jornada institucional equipo seguridad',
    iva: false, costoTotal: 96000, transaccionId: 6,
    fechaIngreso: '29/06/2025', fechaEgreso: '30/06/2025',
  },
  {
    id: 19, tipo: 'alojamiento' as const,
    nombre: 'Alojamiento — capacitación brigada norte',
    iva: false, costoTotal: 48000, transaccionId: 11,
    fechaIngreso: '31/07/2025', fechaEgreso: '01/08/2025',
  },
  // ── En tratamiento — nuevos ──────────────────────────────────────────────────
  {
    id: 21, tipo: 'curso' as const,
    nombre: 'Sistemas de protección en redes de distribución',
    iva: false, costoTotal: 1180000, transaccionId: 16, empresaId: 4,
    codCurso: 108, cantidadHoras: 20, numeroParticipantes: 14,
  },
  {
    id: 22, tipo: 'material' as const,
    nombre: 'Material para taller de comunicación efectiva',
    iva: true, costoTotal: 32000, transaccionId: 17,
    cantidad: 25,
  },
  {
    id: 23, tipo: 'almuerzo' as const,
    nombre: 'Almuerzo — jornada de revisión de procedimientos',
    iva: false, costoTotal: 24500, transaccionId: 18,
    lugar: 'Sede Montevideo', fechaIngreso: '05/07/2025', fechaEgreso: '05/07/2025',
  },
  {
    id: 24, tipo: 'curso' as const,
    nombre: 'Instalación y mantenimiento de subestaciones MT',
    iva: false, costoTotal: 1450000, transaccionId: 19, empresaId: 1,
    codCurso: 109, cantidadHoras: 24, numeroParticipantes: 10,
  },
  {
    id: 25, tipo: 'impresion' as const,
    nombre: 'Guía de gestión de proyectos de red eléctrica',
    iva: false, costoTotal: 14000, transaccionId: 20,
    cantidad: 40, enlaceUrl: 'https://intranet.ute.com.uy/docs/gestion-proyectos-red.pdf',
  },
  {
    id: 26, tipo: 'material' as const,
    nombre: 'Material para taller de liderazgo técnico',
    iva: true, costoTotal: 27500, transaccionId: 21,
    cantidad: 20,
  },
  {
    id: 27, tipo: 'alojamiento' as const,
    nombre: 'Alojamiento — brigada mantenimiento zona norte',
    iva: false, costoTotal: 64000, transaccionId: 22,
    fechaIngreso: '19/07/2025', fechaEgreso: '20/07/2025',
  },
];
