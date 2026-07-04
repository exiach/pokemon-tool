import { TestBed } from '@angular/core/testing';
import { PokedexService } from './pokedex.service';
import { PokeApiService, PokeApiListResponse } from '../../../core/api/pokeapi.service';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('PokedexService', () => {
  let service: PokedexService;
  let pokeApiSpy: any;

  beforeEach(() => {
    const spy = { getPokemonList: vi.fn() };
    
    TestBed.configureTestingModule({
      providers: [
        PokedexService,
        { provide: PokeApiService, useValue: spy }
      ]
    });
    service = TestBed.inject(PokedexService);
    pokeApiSpy = TestBed.inject(PokeApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load initial pokemon list and transform it properly', async () => {
    const mockResponse: PokeApiListResponse = {
      count: 1,
      next: null,
      previous: null,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' }
      ]
    };
    pokeApiSpy.getPokemonList.mockReturnValue(of(mockResponse));

    await service.loadInitialData();

    expect(pokeApiSpy.getPokemonList).toHaveBeenCalled();
    const list = service.pokemonList();
    expect(list.length).toBe(1);
    expect(list[0].id).toBe(1);
    expect(list[0].name).toBe('bulbasaur');
    expect(list[0].spriteUrl).toContain('1.png');
  });

  it('should filter pokemon list based on search query signal', async () => {
    const mockResponse: PokeApiListResponse = {
      count: 2,
      next: null,
      previous: null,
      results: [
        { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
        { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' }
      ]
    };
    pokeApiSpy.getPokemonList.mockReturnValue(of(mockResponse));
    
    await service.loadInitialData();
    
    service.setSearchQuery('ivy');
    const filtered = service.filteredPokemonList();
    
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe('ivysaur');
  });
});
