import { Injectable, inject, signal } from '@angular/core';
import { PokeApiService, PokeApiRegionDetail } from '../../core/api/pokeapi.service';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegionService {
  private api = inject(PokeApiService);

  private readonly _regions = signal<{name: string, url: string}[]>([]);
  public readonly regions = this._regions.asReadonly();

  private readonly _selectedRegion = signal<PokeApiRegionDetail | null>(null);
  public readonly selectedRegion = this._selectedRegion.asReadonly();

  public readonly isLoading = signal<boolean>(false);

  public async loadRegions(): Promise<void> {
    this.isLoading.set(true);
    try {
      const response = await firstValueFrom(this.api.getRegionList());
      this._regions.set(response.results);
    } catch (e) {
      console.error('Error loading regions', e);
    } finally {
      this.isLoading.set(false);
    }
  }

  public async selectRegion(nameOrId: string | number): Promise<void> {
    this.isLoading.set(true);
    try {
      const detail = await firstValueFrom(this.api.getRegionDetail(nameOrId));
      this._selectedRegion.set(detail);
    } catch (e) {
      console.error('Error loading region details', e);
    } finally {
      this.isLoading.set(false);
    }
  }
}
