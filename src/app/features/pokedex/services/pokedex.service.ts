import { Injectable, inject, signal, computed } from '@angular/core';
import { PokeApiService } from '../../../core/api/pokeapi.service';
import { PokemonBase } from '../../../core/models/pokemon.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokedexService {
  private api = inject(PokeApiService);

  private readonly _pokemonList = signal<PokemonBase[]>([]);
  public readonly pokemonList = this._pokemonList.asReadonly();
  
  public readonly isLoading = signal<boolean>(false);
  public readonly searchQuery = signal<string>('');

  public readonly filteredPokemonList = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const list = this._pokemonList();
    
    if (!query) {
      return list;
    }
    
    return list.filter(p => p.name.includes(query) || p.id.toString() === query);
  });

  public async loadInitialData(): Promise<void> {
    if (this._pokemonList().length > 0) return;
    
    this.isLoading.set(true);
    try {
      const response = await firstValueFrom(this.api.getPokemonList(151)); // Gen 1 por defecto por rendimiento
      const mapped: PokemonBase[] = response.results.map(r => {
        const urlParts = r.url.split('/');
        const idStr = urlParts[urlParts.length - 2];
        const id = parseInt(idStr, 10);
        return {
          id,
          name: r.name,
          types: [], // Tipos requieren detail fetch individual o usar GraphQL, se ignoran por ahora en listado
          spriteUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
        };
      });
      this._pokemonList.set(mapped);
    } catch (error) {
      console.error('Error loading pokemon list', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  public setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }
}
