import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PokeApiListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
}

// We map raw API types to avoid using 'any'
export interface PokeApiRawDetail {
  id: number;
  name: string;
  types: { type: { name: string } }[];
  sprites: { front_default: string };
  stats: { base_stat: number; stat: { name: string } }[];
  abilities: { ability: { name: string } }[];
  height: number;
  weight: number;
}

export interface PokeApiRegionListResponse {
  count: number;
  results: { name: string; url: string }[];
}

export interface PokeApiRegionDetail {
  id: number;
  name: string;
  locations: { name: string; url: string }[];
  main_generation: { name: string; url: string };
}

@Injectable({
  providedIn: 'root'
})
export class PokeApiService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';
  private http = inject(HttpClient);

  public getPokemonList(limit: number = 2000, offset: number = 0): Observable<PokeApiListResponse> {
    return this.http.get<PokeApiListResponse>(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`);
  }

  public getPokemonDetail(idOrName: string | number): Observable<PokeApiRawDetail> {
    return this.http.get<PokeApiRawDetail>(`${this.baseUrl}/pokemon/${idOrName}`);
  }

  public getRegionList(): Observable<PokeApiRegionListResponse> {
    return this.http.get<PokeApiRegionListResponse>(`${this.baseUrl}/region`);
  }

  public getRegionDetail(idOrName: string | number): Observable<PokeApiRegionDetail> {
    return this.http.get<PokeApiRegionDetail>(`${this.baseUrl}/region/${idOrName}`);
  }
}
