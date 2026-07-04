import { Component, ChangeDetectionStrategy, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ChartModule } from 'primeng/chart';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { PokeApiService, PokeApiRawDetail } from '../../core/api/pokeapi.service';

@Component({
  selector: 'app-pokedex-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ChartModule, ButtonModule, ProgressSpinnerModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="detail-container">
      <div class="mb-4">
        <p-button icon="pi pi-arrow-left" label="Volver" routerLink="/pokedex" styleClass="p-button-text"></p-button>
      </div>

      @if (isLoading()) {
        <div class="flex justify-content-center py-6">
          <p-progressSpinner></p-progressSpinner>
        </div>
      } @else if (pokemon()) {
        <div class="grid">
          <div class="col-12 md:col-6 text-center">
            <h1 class="capitalize text-5xl mb-2">{{ pokemon()?.name }} <span class="text-500">#{{ pokemon()?.id | number:'3.0-0' }}</span></h1>
            
            <div class="flex justify-content-center gap-2 mb-4">
              <span *ngFor="let t of pokemon()?.types" class="type-badge capitalize px-3 py-1 border-round" [ngClass]="'bg-' + t.type.name">
                {{ t.type.name }}
              </span>
            </div>
            
            <img [src]="pokemon()?.sprites?.front_default" [alt]="pokemon()?.name" class="pokemon-image w-8 shadow-4 border-round-xl bg-white mb-4" />
            
            <div class="flex justify-content-center gap-4 text-xl">
              <div><strong>Altura:</strong> {{ (pokemon()?.height || 0) / 10 }}m</div>
              <div><strong>Peso:</strong> {{ (pokemon()?.weight || 0) / 10 }}kg</div>
            </div>
          </div>
          
          <div class="col-12 md:col-6">
            <div class="surface-card p-4 shadow-2 border-round">
              <h2 class="text-center mt-0 mb-4">Estadísticas Base</h2>
              <p-chart type="radar" [data]="chartData()" [options]="chartOptions"></p-chart>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .detail-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .pokemon-image {
      image-rendering: pixelated;
    }
    /* Clases de colores básicos para tipos, se extenderían en styles.scss globales si fuese necesario */
    .bg-electric { background-color: #fbd100; color: #000; }
    .bg-fire { background-color: #ff9c54; color: #fff; }
    .bg-water { background-color: #4d90d5; color: #fff; }
    .bg-grass { background-color: #63bb5b; color: #fff; }
    .type-badge { font-weight: bold; }
  `]
})
export class PokedexDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(PokeApiService);

  public isLoading = signal(true);
  public pokemon = signal<PokeApiRawDetail | null>(null);

  public chartData = computed(() => {
    const p = this.pokemon();
    if (!p) return null;

    const statsMap: Record<string, string> = {
      'hp': 'HP',
      'attack': 'Attack',
      'defense': 'Defense',
      'special-attack': 'Sp. Atk',
      'special-defense': 'Sp. Def',
      'speed': 'Speed'
    };

    const labels = p.stats.map(s => statsMap[s.stat.name] || s.stat.name);
    const data = p.stats.map(s => s.base_stat);

    const isDarkMode = document.documentElement.classList.contains('dark-theme');
    const textColor = isDarkMode ? '#rgba(255, 255, 255, 0.87)' : '#495057';
    const borderColor = isDarkMode ? '#4ade80' : '#42A5F5';
    const backgroundColor = isDarkMode ? 'rgba(74, 222, 128, 0.2)' : 'rgba(66, 165, 245, 0.2)';

    return {
      labels,
      datasets: [
        {
          label: 'Estadísticas',
          backgroundColor,
          borderColor,
          pointBackgroundColor: borderColor,
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: borderColor,
          data
        }
      ]
    };
  });

  public chartOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(128, 128, 128, 0.2)' },
        grid: { color: 'rgba(128, 128, 128, 0.2)' },
        pointLabels: { color: 'var(--text-color)' },
        ticks: { backdropColor: 'transparent', color: 'var(--text-color-secondary)' },
        suggestedMin: 0,
        suggestedMax: 150
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  public ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadDetail(id);
      }
    });
  }

  private loadDetail(id: string): void {
    this.isLoading.set(true);
    this.api.getPokemonDetail(id).subscribe({
      next: (data) => {
        this.pokemon.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
