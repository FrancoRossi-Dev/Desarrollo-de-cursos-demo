import { seed } from './seeds/empresas';

export interface EmpresaContacto {
  nombre: string;
  tel?: number;
  email?: string;
}

export interface Empresa {
  id: number;
  nombre: string;
  rut: number;
  esProveedora: boolean;
  contacto?: EmpresaContacto;
}

const empresas: Empresa[] = [...seed];

export async function getEmpresas(): Promise<Empresa[]> {
  return empresas;
}

export function getEmpresaById(id: number): Empresa | undefined {
  return empresas.find((e) => e.id === id);
}

export function getProveedoras(): Empresa[] {
  return empresas.filter((e) => e.esProveedora);
}
