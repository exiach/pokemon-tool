export interface PokemonBase {
  id: number;
  name: string;
  types: string[];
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
  evolutionChainId: number | null;
}

export interface TypeEffectiveness {
  typeName: string;
  doubleDamageFrom: string[];
  halfDamageFrom: string[];
  noDamageFrom: string[];
  doubleDamageTo: string[];
  halfDamageTo: string[];
  noDamageTo: string[];
}
