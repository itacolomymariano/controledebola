import { MuralScope } from './mural.model';

export interface MuralLocationCount {
  label: string;
  count: number;
}

export interface MuralLocationMember {
  userId: string;
  apelido: string;
  avatarUrl?: string;
  primaryPosition?: string;
  age?: number | null;
  city: string;
  neighborhood: string;
}

export interface MuralParticipantLocationStats {
  total: number;
  byState: MuralLocationCount[];
  byCity: MuralLocationCount[];
  byNeighborhood: MuralLocationCount[];
  /** Ausente no Cloud antigo. Lista para o drill-down de cidade e bairro. */
  members?: MuralLocationMember[];
}

export type MuralParticipantStatsScope = MuralScope;

export function emptyMuralParticipantLocationStats(): MuralParticipantLocationStats {
  return {
    total: 0,
    byState: [],
    byCity: [],
    byNeighborhood: [],
    members: [],
  };
}
