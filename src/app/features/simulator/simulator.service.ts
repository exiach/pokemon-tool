import { Injectable } from '@angular/core';
import { PokeApiRawDetail } from '../../core/api/pokeapi.service';
import { TypeAnalyzer } from '../../core/utils/type-analyzer.util';

export interface BattleResult {
  winner: PokeApiRawDetail | null;
  log: string[];
  scoreA: number;
  scoreB: number;
}

@Injectable({
  providedIn: 'root'
})
export class SimulatorService {

  public simulateBattle(pkmA: PokeApiRawDetail, pkmB: PokeApiRawDetail): BattleResult {
    const log: string[] = [];
    
    // Calcula las debilidades
    const typesA = pkmA.types.map(t => t.type.name);
    const typesB = pkmB.types.map(t => t.type.name);
    
    const weaknessA = TypeAnalyzer.calculateWeaknesses(typesA);
    const weaknessB = TypeAnalyzer.calculateWeaknesses(typesB);

    // Encuentra el mejor ataque de A contra B (qué tipo de A le hace más daño a B)
    let bestMultiplierA = 0;
    for (const tA of typesA) {
      if (weaknessB[tA] > bestMultiplierA) {
        bestMultiplierA = weaknessB[tA];
      }
    }
    
    let bestMultiplierB = 0;
    for (const tB of typesB) {
      if (weaknessA[tB] > bestMultiplierB) {
        bestMultiplierB = weaknessA[tB];
      }
    }

    log.push(`${pkmA.name} tiene un multiplicador máximo de x${bestMultiplierA || 1} contra ${pkmB.name}`);
    log.push(`${pkmB.name} tiene un multiplicador máximo de x${bestMultiplierB || 1} contra ${pkmA.name}`);

    const statTotalA = pkmA.stats.reduce((sum, s) => sum + s.base_stat, 0);
    const statTotalB = pkmB.stats.reduce((sum, s) => sum + s.base_stat, 0);

    const scoreA = statTotalA * (bestMultiplierA || 1);
    const scoreB = statTotalB * (bestMultiplierB || 1);

    log.push(`Puntaje de combate de ${pkmA.name}: ${scoreA}`);
    log.push(`Puntaje de combate de ${pkmB.name}: ${scoreB}`);

    let winner = null;
    if (scoreA > scoreB) {
      winner = pkmA;
      log.push(`¡${pkmA.name} es el ganador!`);
    } else if (scoreB > scoreA) {
      winner = pkmB;
      log.push(`¡${pkmB.name} es el ganador!`);
    } else {
      log.push(`¡Es un empate!`);
    }

    return { winner, log, scoreA, scoreB };
  }
}
