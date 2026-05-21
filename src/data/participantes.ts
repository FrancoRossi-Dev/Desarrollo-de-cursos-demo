import { seed } from './seeds/participantes';

export interface Participante {
  id: number;
  funcionarioId: number; // FK → FuncionarioUTE
}

const participantes: Participante[] = [...seed];

export function getParticipantes(): Participante[] {
  return participantes;
}

export function getParticipantesByFuncionario(funcionarioId: number): Participante[] {
  return participantes.filter((p) => p.funcionarioId === funcionarioId);
}
