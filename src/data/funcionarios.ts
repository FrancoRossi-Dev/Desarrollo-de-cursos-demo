import { seed } from './seeds/funcionarios';

export type FuncionarioRole = 'tecnicoFormacion' | 'tecnicoDesarrollo' | 'managerDesarrollo' | 'autoridad';

export interface FuncionarioUTE {
  id: number;
  numeroUnico: number;
  nombreCompleto: string;
  email: string;
  unidadId: number;
  role: FuncionarioRole;
  areaFormacionId?: number; // only for role === 'tecnicoDesarrollo'
}

const funcionarios: FuncionarioUTE[] = [...seed];

export async function getFuncionarios(): Promise<FuncionarioUTE[]> {
  return funcionarios;
}

export function getFuncionarioById(id: number): FuncionarioUTE | undefined {
  return funcionarios.find((f) => f.id === id);
}

export async function getTecnicosDesarrollo(): Promise<FuncionarioUTE[]> {
  return funcionarios.filter((f) => f.role === 'tecnicoDesarrollo');
}

export function getManagersDesarrollo(): FuncionarioUTE[] {
  return funcionarios.filter((f) => f.role === 'managerDesarrollo');
}
