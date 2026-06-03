import { hojasServicioSeed, entradasMercanciaSeed } from './seeds/documentos';

export interface AdjuntoMetadata {
  nombre: string;
  tamaño: number;
  tipo: string;
}

export interface HojaServicio {
  id: number;
  nroServicio: number;
  fechaSolicitud: string;            // DD/MM/YYYY
  cursoObjId: number;                // FK → ObjetoCompra (tipo='curso')
  adjunto?: AdjuntoMetadata;
}

export interface EntradaMercancia {
  id: number;
  nroComprobante: number;
  fechaIngreso: string;              // DD/MM/YYYY
  objetoCompraId: number;            // FK → ObjetoCompra (tipo='curso' or 'material')
  observaciones?: string;
  adjunto?: AdjuntoMetadata;
}

const hojasServicio: HojaServicio[] = [...hojasServicioSeed];
const entradasMercancia: EntradaMercancia[] = [...entradasMercanciaSeed];

export function getHojasServicio(): HojaServicio[] {
  return hojasServicio;
}

export function getEntradasMercancia(): EntradaMercancia[] {
  return entradasMercancia;
}
