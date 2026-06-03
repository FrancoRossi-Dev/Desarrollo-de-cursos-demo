// Recurring purchase / subscription tracker — separate from regular transactions.
// Urgency is pre-computed relative to 2026-05-21 (today in prototype).
// inminente ≤ 7 days, proximo ≤ 30 days, lejano > 30 days.
export const seed = [
  {
    id: 1,
    nombreServicio: 'Aromatizantes y artículos de limpieza para centros técnicos',
    nroCompra: 1343252,
    areaId: 4,       // Gestión
    tecnicoId: 6,    // Fleitas, Miguel
    fechaVencimiento: '24/05/2026',
    urgencia: 'inminente' as const,
    controlado: false,
  },
  {
    id: 2,
    nombreServicio: 'Mantenimiento preventivo de grúas aisladas',
    nroCompra: 4252626,
    areaId: 1,       // Técnica
    tecnicoId: 3,    // Rodríguez, Joaquín
    fechaVencimiento: '27/05/2026',
    urgencia: 'inminente' as const,
    controlado: false,
  },
  {
    id: 3,
    nombreServicio: 'Calibración de instrumentos de medición eléctrica',
    nroCompra: 6884361,
    areaId: 1,       // Técnica
    tecnicoId: 5,    // Juárez, Felipe
    fechaVencimiento: '05/06/2026',
    urgencia: 'proximo' as const,
    controlado: false,
  },
  {
    id: 4,
    nombreServicio: 'Servicio de mensajería intercentros',
    nroCompra: 4237895,
    areaId: 4,       // Gestión
    tecnicoId: 7,    // Soria, Natalia
    fechaVencimiento: '12/06/2026',
    urgencia: 'proximo' as const,
    controlado: false,
  },
  {
    id: 5,
    nombreServicio: 'Limpieza y verificación de tableros en CETEC Este',
    nroCompra: 1361435,
    areaId: 1,       // Técnica
    tecnicoId: 8,    // Varela, Diego
    fechaVencimiento: '18/06/2026',
    urgencia: 'proximo' as const,
    controlado: false,
  },
  {
    id: 6,
    nombreServicio: 'Servicio de inspección de EPP',
    nroCompra: 4251162,
    areaId: 3,       // Seguridad
    tecnicoId: 4,    // González, Mariana
    fechaVencimiento: '10/08/2026',
    urgencia: 'lejano' as const,
    controlado: false,
  },
  {
    id: 7,
    nombreServicio: 'Reposición de material aislante y conos de seguridad',
    nroCompra: 6884362,
    areaId: 1,       // Técnica
    tecnicoId: 8,    // Varela, Diego
    fechaVencimiento: '20/09/2026',
    urgencia: 'lejano' as const,
    controlado: true,
  },
  {
    id: 8,
    nombreServicio: 'Contratación de coffee break para jornadas de capacitación',
    nroCompra: 4231478,
    areaId: 4,       // Gestión
    tecnicoId: 7,    // Soria, Natalia
    fechaVencimiento: '15/11/2026',
    urgencia: 'lejano' as const,
    controlado: false,
  },
];
