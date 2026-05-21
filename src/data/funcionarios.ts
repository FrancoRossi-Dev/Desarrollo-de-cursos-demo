import { seed } from './seeds/funcionarios';

export type FuncionarioRole = 'funcionario' | 'tecnico' | 'tecnicoDesarrollo' | 'autoridad';

export interface FuncionarioUTE {
  id: number;
  numeroUnico: number;
  nombreCompleto: string;
  email: string;
  unidadId: number;
  role: FuncionarioRole;
  areaFormacionId?: number; // only for role === 'tecnico'
}

const funcionarios: FuncionarioUTE[] = [...seed];

export function getFuncionarios(): FuncionarioUTE[] {
  return funcionarios;
}

export function getFuncionarioById(id: number): FuncionarioUTE | undefined {
  return funcionarios.find((f) => f.id === id);
}

export function getTecnicos(includeTodos = false): FuncionarioUTE[] {
  const tecnicos = funcionarios.filter((f) => f.role === 'tecnico');
  if (!includeTodos) return tecnicos;
  return [
    { id: 0, numeroUnico: 0, nombreCompleto: 'Todos', email: '', unidadId: 0, role: 'tecnico' },
    ...tecnicos,
  ];
}

export function getTecnicosDesarrollo(): FuncionarioUTE[] {
  return funcionarios.filter((f) => f.role === 'tecnicoDesarrollo');
}
