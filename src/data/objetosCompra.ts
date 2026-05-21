import { seed } from './seeds/objetosCompra';

interface ObjetoCompraBase {
  id: number;
  nombre: string;
  iva: boolean;
  costoTotal: number;                // raw number — format in template with toLocaleString('es-UY')
  transaccionId: number;             // FK → Transaccion
  nroCompra?: number;
  empresaId?: number;                // FK → Empresa (undefined = sin proveedor externo)
  participanteIds?: number[];        // FK → Participante[]
}

export interface CursoObj extends ObjetoCompraBase {
  tipo: 'curso';
  codCurso: number;
  cantidadHoras: number;
  numeroParticipantes: number;
}

export interface MaterialObj extends ObjetoCompraBase {
  tipo: 'material';
  cantidad: number;
  centroTecnicoId?: number;          // FK → CentroTecnico
}

export interface ImpresionObj extends ObjetoCompraBase {
  tipo: 'impresion';
  cantidad: number;
  enlaceUrl: string;
}

export interface AlmuerzoObj extends ObjetoCompraBase {
  tipo: 'almuerzo';
  codCurso?: number;
  lugar: string;
  fechaIngreso: string;              // DD/MM/YYYY
  fechaEgreso: string;               // DD/MM/YYYY
}

export interface AlojamientoObj extends ObjetoCompraBase {
  tipo: 'alojamiento';
  fechaIngreso: string;              // DD/MM/YYYY
  fechaEgreso: string;               // DD/MM/YYYY
}

export type ObjetoCompra = CursoObj | MaterialObj | ImpresionObj | AlmuerzoObj | AlojamientoObj;
export type ObjetoCompraTipo = ObjetoCompra['tipo'];

const objetosCompra: ObjetoCompra[] = [...seed];

let nextId = Math.max(...objetosCompra.map((o) => o.id)) + 1;

export function getObjetosCompra(): ObjetoCompra[] {
  return objetosCompra;
}

export function getObjetoById(id: number): ObjetoCompra | undefined {
  return objetosCompra.find((o) => o.id === id);
}

export function getObjetosByTipo<T extends ObjetoCompraTipo>(
  tipo: T,
): Extract<ObjetoCompra, { tipo: T }>[] {
  return objetosCompra.filter((o): o is Extract<ObjetoCompra, { tipo: T }> => o.tipo === tipo);
}

export function getObjetosByTransaccion(transaccionId: number): ObjetoCompra[] {
  return objetosCompra.filter((o) => o.transaccionId === transaccionId);
}

export function isCurso(o: ObjetoCompra): o is CursoObj {
  return o.tipo === 'curso';
}

export function isMaterial(o: ObjetoCompra): o is MaterialObj {
  return o.tipo === 'material';
}

export function isAlmuerzo(o: ObjetoCompra): o is AlmuerzoObj {
  return o.tipo === 'almuerzo';
}

// ── Mutations (server-side module state; reflected in getObjetosCompra()) ──

export function addObjetoCompra(item: Omit<ObjetoCompra, 'id'>): ObjetoCompra {
  const nuevo = { ...item, id: nextId++ } as ObjetoCompra;
  objetosCompra.push(nuevo);
  return nuevo;
}

export function updateObjetoCompra(
  id: number,
  patch: Partial<Omit<ObjetoCompra, 'id' | 'tipo'>>,
): ObjetoCompra | undefined {
  const idx = objetosCompra.findIndex((o) => o.id === id);
  if (idx === -1) return undefined;
  objetosCompra[idx] = { ...objetosCompra[idx], ...patch } as ObjetoCompra;
  return objetosCompra[idx];
}

export function deleteObjetoCompra(id: number): boolean {
  const idx = objetosCompra.findIndex((o) => o.id === id);
  if (idx === -1) return false;
  objetosCompra.splice(idx, 1);
  return true;
}
