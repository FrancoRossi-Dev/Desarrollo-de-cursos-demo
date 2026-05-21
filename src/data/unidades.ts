import { seed } from './seeds/unidades';

export interface UnidadUTE {
  id: number;
  nombre: string;
  centroCosto: number;
}

const unidades: UnidadUTE[] = [...seed];

export function getUnidades(): UnidadUTE[] {
  return unidades;
}

export function getUnidadById(id: number): UnidadUTE | undefined {
  return unidades.find((u) => u.id === id);
}
