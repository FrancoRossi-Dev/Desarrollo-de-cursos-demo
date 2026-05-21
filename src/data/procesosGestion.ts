import { seed } from './seeds/procesosGestion';

export type EstadoNombre = 'pendiente' | 'en tratamiento' | 'aprobado' | 'rechazado';

export interface Estado {
  id: number;
  nombre: EstadoNombre;
}

export interface ProcesoGestion {
  id: number;
  transaccionId: number;             // FK → Transaccion
  estadoId: number;                  // FK → Estado
  tecnicoDesarrolloId: number;       // FK → FuncionarioUTE (role='tecnicoDesarrollo')
  autoridadId?: number;              // FK → FuncionarioUTE (role='autoridad')
  nroCompra?: number;
  estrategiaLiberacion?: string;
  observacionesGestion?: string;
}

const estados: Estado[] = [
  { id: 1, nombre: 'pendiente' },
  { id: 2, nombre: 'en tratamiento' },
  { id: 3, nombre: 'aprobado' },
  { id: 4, nombre: 'rechazado' },
];

const procesosGestion: ProcesoGestion[] = [...seed];

export function getEstados(): Estado[] {
  return estados;
}

export function getEstadoById(id: number): Estado | undefined {
  return estados.find((e) => e.id === id);
}

export function getProcesos(): ProcesoGestion[] {
  return procesosGestion;
}

export function getProcesoByTransaccion(transaccionId: number): ProcesoGestion | undefined {
  return procesosGestion.find((p) => p.transaccionId === transaccionId);
}
