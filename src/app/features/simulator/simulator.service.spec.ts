import { TestBed } from '@angular/core/testing';
import { SimulatorService } from './simulator.service';
import { PokeApiRawDetail } from '../../core/api/pokeapi.service';

describe('SimulatorService', () => {
  let service: SimulatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SimulatorService]
    });
    service = TestBed.inject(SimulatorService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should compare two pokemon and determine a winner based on stats and types', () => {
    const charizard: PokeApiRawDetail = {
      id: 6,
      name: 'charizard',
      types: [{ type: { name: 'fire' } }, { type: { name: 'flying' } }],
      stats: [
        { stat: { name: 'hp' }, base_stat: 78 },
        { stat: { name: 'attack' }, base_stat: 84 },
        { stat: { name: 'defense' }, base_stat: 78 },
        { stat: { name: 'special-attack' }, base_stat: 109 },
        { stat: { name: 'special-defense' }, base_stat: 85 },
        { stat: { name: 'speed' }, base_stat: 100 }
      ],
      sprites: { front_default: '' },
      abilities: [],
      height: 10,
      weight: 100
    };

    const blastoise: PokeApiRawDetail = {
      id: 9,
      name: 'blastoise',
      types: [{ type: { name: 'water' } }],
      stats: [
        { stat: { name: 'hp' }, base_stat: 79 },
        { stat: { name: 'attack' }, base_stat: 83 },
        { stat: { name: 'defense' }, base_stat: 100 },
        { stat: { name: 'special-attack' }, base_stat: 85 },
        { stat: { name: 'special-defense' }, base_stat: 105 },
        { stat: { name: 'speed' }, base_stat: 78 }
      ],
      sprites: { front_default: '' },
      abilities: [],
      height: 10,
      weight: 100
    };

    const result = service.simulateBattle(charizard, blastoise);
    expect(result).toBeDefined();
    // Blastoise is Water (2x vs Fire, resists Fire), so it should win in this simulated logic
    expect(result.winner?.name).toBe('blastoise');
  });
});
