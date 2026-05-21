import { seed } from './seeds/centrosTecnicos';

export interface CentroTecnico {
  id: number;
  nombre: string;
  direccion: string;
}

const centrosTecnicos: CentroTecnico[] = [...seed];

export function getCentrosTecnicos(): CentroTecnico[] {
  return centrosTecnicos;
}

export function getCentroById(id: number): CentroTecnico | undefined {
  return centrosTecnicos.find((c) => c.id === id);
}
