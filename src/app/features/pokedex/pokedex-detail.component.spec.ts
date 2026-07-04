import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokedexDetailComponent } from './pokedex-detail.component';
import { PokeApiService } from '../../core/api/pokeapi.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('PokedexDetailComponent', () => {
  let component: PokedexDetailComponent;
  let fixture: ComponentFixture<PokedexDetailComponent>;
  let pokeApiSpy: any;

  beforeEach(async () => {
    pokeApiSpy = { getPokemonDetail: vi.fn() };
    pokeApiSpy.getPokemonDetail.mockReturnValue(of({
      id: 25,
      name: 'pikachu',
      types: [{ type: { name: 'electric' } }],
      sprites: { front_default: '25.png' },
      stats: [
        { base_stat: 35, stat: { name: 'hp' } },
        { base_stat: 55, stat: { name: 'attack' } },
        { base_stat: 40, stat: { name: 'defense' } },
        { base_stat: 50, stat: { name: 'special-attack' } },
        { base_stat: 50, stat: { name: 'special-defense' } },
        { base_stat: 90, stat: { name: 'speed' } }
      ],
      abilities: [{ ability: { name: 'static' } }],
      height: 4,
      weight: 60
    }));

    await TestBed.configureTestingModule({
      imports: [PokedexDetailComponent],
      providers: [
        { provide: PokeApiService, useValue: pokeApiSpy },
        {
          provide: ActivatedRoute,
          useValue: { params: of({ id: 'pikachu' }) }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PokedexDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and load details', () => {
    expect(component).toBeTruthy();
    expect(pokeApiSpy.getPokemonDetail).toHaveBeenCalledWith('pikachu');
    const detail = component.pokemon();
    expect(detail?.name).toBe('pikachu');
  });

  it('should initialize chart data correctly', () => {
    const data = component.chartData();
    expect(data?.labels).toEqual(['HP', 'Attack', 'Defense', 'Sp. Atk', 'Sp. Def', 'Speed']);
    expect(data?.datasets[0].data).toEqual([35, 55, 40, 50, 50, 90]);
  });
});
