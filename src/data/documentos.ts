import { hojasServicioSeed, entradasMercanciaSeed } from './seeds/documentos';

export interface HojaServicio {
  id: number;
  nroServicio: number;
  fechaSolicitud: string;            // DD/MM/YYYY
  cursoObjId: number;                // FK → ObjetoCompra (tipo='curso')
}

export interface EntradaMercancia {
  id: number;
  nroComprobante: number;
  fechaIngreso: string;              // DD/MM/YYYY
  objetoCompraId: number;            // FK → ObjetoCompra (tipo='curso' or 'material')
}

const hojasServicio: HojaServicio[] = [...hojasServicioSeed];
const entradasMercancia: EntradaMercancia[] = [...entradasMercanciaSeed];

export function getHojasServicio(): HojaServicio[] {
  return hojasServicio;
}

export function getEntradasMercancia(): EntradaMercancia[] {
  return entradasMercancia;
}
