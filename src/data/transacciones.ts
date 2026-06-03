import { seed } from './seeds/transacciones';

export interface Transaccion {
  id: number;
  fechaIngreso: string;              // DD/MM/YYYY
  fechaNecesidad: string;            // DD/MM/YYYY
  areaId: number;                    // FK → AreaFormacion (área solicitante)
  solicitanteId: number;             // FK → FuncionarioUTE
  tecnicoId: number;                 // FK → FuncionarioUTE (role='tecnicoDesarrollo')
  justificacionGasto: string;
  justificacionUnicoProveedor?: string;
  autorizadoPor?: string;
  datosAdjuntos?: string[];
  observaciones?: string;
}

const transacciones: Transaccion[] = [...seed];

export function getTransacciones(): Transaccion[] {
  return transacciones;
}

export function getTransaccionById(id: number): Transaccion | undefined {
  return transacciones.find((t) => t.id === id);
}

export function getTransaccionesByTecnico(tecnicoId: number): Transaccion[] {
  return transacciones.filter((t) => t.tecnicoId === tecnicoId);
}
