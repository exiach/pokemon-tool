import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataViewModule } from 'primeng/dataview';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PokedexService } from './services/pokedex.service';

@Component({
  selector: 'app-pokedex-list',
  standalone: true,
  imports: [CommonModule, RouterModule, DataViewModule, InputTextModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pokedex-container">
      <div class="header">
        <h1>Pokédex</h1>
        <span class="p-input-icon-left">
          <i class="pi pi-search"></i>
          <input pInputText type="text" placeholder="Buscar Pokémon..." (input)="onSearch($event)" />
        </span>
      </div>

      @if (pokedex.isLoading()) {
        <div class="loading-state">
          <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>
          <p>Cargando Pokédex...</p>
        </div>
      } @else {
        <p-dataView #dv [value]="pokedex.filteredPokemonList()" [paginator]="true" [rows]="20" layout="grid">
          <ng-template #grid let-pokemon>
            <div class="grid grid-nogutter">
              <div class="col-12 sm:col-6 md:col-4 xl:col-3 p-2" *ngFor="let p of pokemon">
                <div class="pokemon-card p-4 border-1 surface-border border-round flex flex-column align-items-center cursor-pointer" [routerLink]="['/pokedex', p.name]">
                  <img [src]="p.spriteUrl" [alt]="p.name" class="w-9 shadow-2 border-round" loading="lazy" />
                  <div class="text-2xl font-bold mt-3 capitalize">{{ p.name }}</div>
                  <div class="text-500 font-semibold mb-2">#{{ p.id | number:'3.0-0' }}</div>
                </div>
              </div>
            </div>
          </ng-template>
        </p-dataView>
      }
    </div>
  `,
  styles: [`
    .pokedex-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .pokemon-card {
      transition: transform 0.2s;
      background-color: var(--surface-card);
    }
    .pokemon-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4rem;
    }
  `]
})
export class PokedexListComponent implements OnInit {
  public pokedex = inject(PokedexService);

  public ngOnInit(): void {
    this.pokedex.loadInitialData();
  }

  public onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.pokedex.setSearchQuery(target.value);
  }
}
