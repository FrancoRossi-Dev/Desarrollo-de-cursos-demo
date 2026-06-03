import { seed } from './seeds/vencimientos';

export type UrgenciaNivel = 'inminente' | 'proximo' | 'lejano';

export interface Vencimiento {
  id: number;
  nombreServicio: string;
  nroCompra: number;
  areaId: number;
  tecnicoId: number;           // FK → FuncionarioUTE (role='tecnicoDesarrollo')
  fechaVencimiento: string; // 'DD/MM/YYYY'
  urgencia: UrgenciaNivel;
  controlado: boolean;
}

const vencimientos: Vencimiento[] = [...seed];

export function getVencimientos(): Vencimiento[] {
  return vencimientos;
}

export function getVencimientoById(id: number): Vencimiento | undefined {
  return vencimientos.find((v) => v.id === id);
}
