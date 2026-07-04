# Modelo de Datos: pokemon-tool-core

Se define el esquema estricto (TypeScript, sin uso de `any`) para el almacenamiento, caché, y gestión de estado local de la plataforma.

## Entidad Pokemon (Caché Pokédex y Búsqueda)
```typescript
export interface PokemonBase {
  id: number;
  name: string;
  types: string[]; // e.g., ["fire", "flying"]
  spriteUrl: string;
}

export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface PokemonDetail extends PokemonBase {
  stats: PokemonStats;
  abilities: string[];
  height: number;
  weight: number;
  evolutionChainId: number;
}
```

## Entidad Team (Constructor de Equipos)
```typescript
export interface TeamMember {
  slotId: 1 | 2 | 3 | 4 | 5 | 6;
  pokemon: PokemonBase;
  nickname?: string;
  // Campos futuros como EVs/IVs irían aquí
}

export interface Team {
  id: string; // Identificador UUID
  name: string;
  description: string;
  members: TeamMember[];
  createdAt: number; // Timestamp
  updatedAt: number; // Timestamp
}
```

## Entidad CollectionEntry (Colección Personal)
```typescript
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
```

## Entidad QuizSession (Historial de Minijuegos)
```typescript
export type QuizMode = 'guess-who' | 'guess-type' | 'guess-cry';

export interface QuizSession {
  id: string;
  mode: QuizMode;
  score: number;
  maxStreak: number;
  timeSpentMs: number;
  playedAt: number; // Timestamp
}
```

## Entidad TypeEffectiveness (Cálculo de Daños y Sinergias)
```typescript
export interface TypeEffectiveness {
  typeName: string;
  doubleDamageFrom: string[];
  halfDamageFrom: string[];
  noDamageFrom: string[];
  doubleDamageTo: string[];
  halfDamageTo: string[];
  noDamageTo: string[];
}
```
