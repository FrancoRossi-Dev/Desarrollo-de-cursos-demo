export const hojasServicioSeed: {
  id: number;
  nroServicio: number;
  fechaSolicitud: string;
  cursoObjId: number;
}[] = [
  {
    // Coordinación efectiva en tareas de mantenimiento eléctrico
    id: 1, nroServicio: 2025001, fechaSolicitud: '16/04/2025', cursoObjId: 1,
  },
  {
    // Seguridad en trabajos con tensión
    id: 2, nroServicio: 2025002, fechaSolicitud: '12/09/2025', cursoObjId: 7,
  },
  {
    // Primeros auxilios y RCP (transacción aprobada, nroCompra 4003)
    id: 3, nroServicio: 2025003, fechaSolicitud: '23/04/2025', cursoObjId: 14,
  },
];

export const entradasMercanciaSeed: {
  id: number;
  nroComprobante: number;
  fechaIngreso: string;
  objetoCompraId: number;
  observaciones?: string;
}[] = [
  {
    // Pértigas aisladas telescópicas — 4 unidades recibidas en CETEC Norte
    id: 1, nroComprobante: 88231, fechaIngreso: '22/04/2025', objetoCompraId: 3,
  },
  {
    // Casco dieléctrico clase E — transacción aprobada, nroCompra 4002
    id: 2, nroComprobante: 77115, fechaIngreso: '12/05/2025', objetoCompraId: 10,
    observaciones: '20 cascos recibidos. Revisión de conformidad aprobada.',
  },
  {
    // Equipos de protección personal liniero — recepción en CETEC Sur
    id: 3, nroComprobante: 99440, fechaIngreso: '25/06/2025', objetoCompraId: 8,
    observaciones: '10 equipos recibidos. Revisados y en condiciones óptimas.',
  },
];