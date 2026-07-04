import { PokemonBase } from './pokemon.model';

export type TeamSlot = 1 | 2 | 3 | 4 | 5 | 6;

export interface TeamMember {
  slotId: TeamSlot;
  pokemon: PokemonBase;
  nickname?: string;
}

export interface Team {
  id: string; // UUID
  name: string;
  description: string;
  members: TeamMember[];
  createdAt: number;
  updatedAt: number;
}

export interface CollectionEntry {
  pokemonId: number;
  captured: boolean;
  isShiny: boolean;
  notes?: string;
}

export interface CollectionProgress {
  regionName: string;
  totalCaptured: number;
  totalAvailable: number;
}

export type QuizMode = 'guess-who' | 'guess-type' | 'guess-cry';

export interface QuizSession {
  id: string;
  mode: QuizMode;
  score: number;
  maxStreak: number;
  timeSpentMs: number;
  playedAt: number;
}
