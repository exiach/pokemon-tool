import { Injectable, inject, signal, computed } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';

export interface PokemonCollection {
  caught: number[];
  shinies: number[];
}

@Injectable({
  providedIn: 'root'
})
export class CollectionService {
  private storage = inject(StorageService);
  private readonly TOTAL_POKEMON = 1025; // Update as needed

  private readonly _collection = signal<PokemonCollection>({ caught: [], shinies: [] });
  public readonly collection = this._collection.asReadonly();

  public readonly progress = computed(() => {
    const coll = this._collection();
    return {
      caughtCount: coll.caught.length,
      shinyCount: coll.shinies.length,
      total: this.TOTAL_POKEMON,
      percentage: (coll.caught.length / this.TOTAL_POKEMON) * 100
    };
  });

  constructor() {
    this.loadCollection();
  }

  public async loadCollection(): Promise<void> {
    try {
      const stored = await this.storage.get<PokemonCollection>('collection', 'my-collection');
      if (stored) {
        this._collection.set(stored);
      }
    } catch (e) {
      console.error('Error loading collection', e);
    }
  }

  public async toggleCaught(id: number): Promise<void> {
    this._collection.update(coll => {
      const isCaught = coll.caught.includes(id);
      return {
        ...coll,
        caught: isCaught ? coll.caught.filter(pId => pId !== id) : [...coll.caught, id]
      };
    });
    await this.saveCollection();
  }

  public async toggleShiny(id: number): Promise<void> {
    this._collection.update(coll => {
      const isShiny = coll.shinies.includes(id);
      return {
        ...coll,
        shinies: isShiny ? coll.shinies.filter(pId => pId !== id) : [...coll.shinies, id]
      };
    });
    await this.saveCollection();
  }

  private async saveCollection(): Promise<void> {
    await this.storage.set('collection', this._collection());
  }
}
