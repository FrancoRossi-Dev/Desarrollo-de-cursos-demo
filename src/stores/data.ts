import { persistentAtom } from '@nanostores/persistent';

export type PersonaRole = 'managerDesarrollo' | 'tecnicoDesarrollo' | 'tecnicoFormacion';
import { seed as txSeed } from '../data/seeds/transacciones';
import { seed as pgSeed } from '../data/seeds/procesosGestion';
import { seed as ocSeed } from '../data/seeds/objetosCompra';
import type { Transaccion } from '../data/transacciones';
import type { ProcesoGestion } from '../data/procesosGestion';
import type { ObjetoCompra } from '../data/objetosCompra';
import type { HojaServicio, EntradaMercancia } from '../data/documentos';

export const $activePersonaRole = persistentAtom<PersonaRole>(
  'ute:activePersonaRole',
  'managerDesarrollo',
);

export const $activeUserName = persistentAtom<string>(
  'ute:activeUserName',
  'Rossi Vázquez, Franco',
);

export const $activeFuncionarioId = persistentAtom<number>(
  'ute:activeFuncionarioId',
  1,
  { encode: String, decode: Number },
);

export const $transacciones = persistentAtom<Transaccion[]>(
  'ute:transacciones',
  [...txSeed] as Transaccion[],
  { encode: JSON.stringify, decode: JSON.parse },
);

export const $procesosGestion = persistentAtom<ProcesoGestion[]>(
  'ute:procesosGestion',
  [...pgSeed] as ProcesoGestion[],
  { encode: JSON.stringify, decode: JSON.parse },
);

export const $objetosCompra = persistentAtom<ObjetoCompra[]>(
  'ute:objetosCompra',
  [...ocSeed] as ObjetoCompra[],
  { encode: JSON.stringify, decode: JSON.parse },
);

export const $recentTxIds = persistentAtom<number[]>(
  'ute:recentTxIds',
  [],
  { encode: JSON.stringify, decode: JSON.parse },
);

export function resetDemoData() {
  $transacciones.set([...txSeed] as Transaccion[]);
  $procesosGestion.set([...pgSeed] as ProcesoGestion[]);
  $objetosCompra.set([...ocSeed] as ObjetoCompra[]);
  $recentTxIds.set([]);
}

export function addTransaccion(tx: Omit<Transaccion, 'id'>): Transaccion {
  const all = $transacciones.get();
  const newId = Math.max(0, ...all.map((t) => t.id)) + 1;
  const newTx = { ...tx, id: newId } as Transaccion;
  $transacciones.set([...all, newTx]);
  $recentTxIds.set([...$recentTxIds.get(), newId]);
  return newTx;
}

export function updateTransaccion(id: number, patch: Partial<Omit<Transaccion, 'id'>>) {
  $transacciones.set($transacciones.get().map((t) => (t.id === id ? { ...t, ...patch } : t)));
}

export function updateTransaccionObservaciones(id: number, nota: string) {
  const tx = $transacciones.get().find((t) => t.id === id);
  if (!tx) return;
  const existing = tx.observaciones ?? '';
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dated = `[${dd}/${mm}] ${nota}`;
  updateTransaccion(id, { observaciones: existing ? `${existing}\n${dated}` : dated });
}

export function addProcesoGestion(pg: Omit<ProcesoGestion, 'id'>): ProcesoGestion {
  const all = $procesosGestion.get();
  const newId = Math.max(0, ...all.map((p) => p.id)) + 1;
  const newPg = { ...pg, id: newId } as ProcesoGestion;
  $procesosGestion.set([...all, newPg]);
  return newPg;
}

export function cancelTransaccion(txId: number) {
  $procesosGestion.set(
    $procesosGestion.get().map((pg) => (pg.transaccionId === txId ? { ...pg, estadoId: 6 } : pg)),
  );
  $recentTxIds.set($recentTxIds.get().filter((id) => id !== txId));
}

export function aprobarTransaccion(txId: number, nroCompra: number, obs?: string) {
  $procesosGestion.set(
    $procesosGestion.get().map((pg) =>
      pg.transaccionId === txId
        ? { ...pg, estadoId: 4, nroCompra, ...(obs ? { observacionesGestion: obs } : {}) }
        : pg,
    ),
  );
}

export function rechazarTransaccion(txId: number, obs?: string) {
  $procesosGestion.set(
    $procesosGestion.get().map((pg) =>
      pg.transaccionId === txId
        ? { ...pg, estadoId: 5, ...(obs ? { observacionesGestion: obs } : {}) }
        : pg,
    ),
  );
}

export function addObjetoCompraToStore(obj: Omit<ObjetoCompra, 'id'>): ObjetoCompra {
  const all = $objetosCompra.get();
  const newId = Math.max(0, ...all.map((o) => o.id)) + 1;
  const newObj = { ...obj, id: newId } as ObjetoCompra;
  $objetosCompra.set([...all, newObj]);
  return newObj;
}

export function updateObjetoCompra(id: number, patch: Record<string, unknown>) {
  $objetosCompra.set(
    $objetosCompra.get().map((o) => (o.id === id ? ({ ...o, ...patch } as ObjetoCompra) : o)),
  );
}

export const $hojasServicio = persistentAtom<HojaServicio[]>(
  'ute:hojasServicio',
  [],
  { encode: JSON.stringify, decode: JSON.parse },
);

export const $entradasMercancia = persistentAtom<EntradaMercancia[]>(
  'ute:entradasMercancia',
  [],
  { encode: JSON.stringify, decode: JSON.parse },
);

export function addHojaServicio(hs: Omit<HojaServicio, 'id'>): HojaServicio {
  const all = $hojasServicio.get();
  const newId = Math.max(0, ...all.map((h) => h.id)) + 1;
  const newHs = { ...hs, id: newId };
  $hojasServicio.set([...all, newHs]);
  return newHs;
}

export function addEntradaMercancia(em: Omit<EntradaMercancia, 'id'>): EntradaMercancia {
  const all = $entradasMercancia.get();
  const newId = Math.max(0, ...all.map((e) => e.id)) + 1;
  const newEm = { ...em, id: newId };
  $entradasMercancia.set([...all, newEm]);
  return newEm;
}
