import { seed } from './seeds/areasFormacion';

export interface AreaFormacion {
  id: number;
  nombre: string;
}

const areasFormacion: AreaFormacion[] = [...seed];

export async function getAreas(): Promise<AreaFormacion[]> {
  return areasFormacion;
}

export function getAreaById(id: number): AreaFormacion | undefined {
  return areasFormacion.find((a) => a.id === id);
}
