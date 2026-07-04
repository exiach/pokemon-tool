import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SimulatorService, BattleResult } from './simulator.service';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-battle-simulator',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="simulator-container p-4">
      <h1 class="text-center mb-5">Simulador de Batalla</h1>
      
      <div class="grid">
        <div class="col-12 md:col-5">
          <p-card header="Contendiente 1">
            <p class="text-500">Selección de Pokémon pendiente de integrar...</p>
            <!-- Mock visual -->
            <div class="text-center">
              <i class="pi pi-user text-6xl text-300"></i>
            </div>
          </p-card>
        </div>
        
        <div class="col-12 md:col-2 flex align-items-center justify-content-center">
          <p-button label="VS" severity="danger" [rounded]="true" size="large"></p-button>
        </div>
        
        <div class="col-12 md:col-5">
          <p-card header="Contendiente 2">
            <p class="text-500">Selección de Pokémon pendiente de integrar...</p>
            <div class="text-center">
              <i class="pi pi-user text-6xl text-300"></i>
            </div>
          </p-card>
        </div>
      </div>
      
      <div class="mt-5" *ngIf="battleResult() as result">
        <p-card header="Resultados de la Batalla">
          <div class="text-center mb-4">
            <h2 *ngIf="result.winner" class="text-green-500">🏆 ¡Gana {{ result.winner.name | titlecase }}! 🏆</h2>
            <h2 *ngIf="!result.winner" class="text-yellow-500">¡Empate!</h2>
          </div>
          <ul class="list-none p-0 m-0 border-top-1 surface-border">
            <li *ngFor="let line of result.log" class="p-3 border-bottom-1 surface-border">
              {{ line }}
            </li>
          </ul>
        </p-card>
      </div>
    </div>
  `,
  styles: [`
    .simulator-container { max-width: 1000px; margin: 0 auto; }
  `]
})
export class BattleSimulatorComponent {
  public simulator = inject(SimulatorService);
  public battleResult = signal<BattleResult | null>(null);
  
  // Lógica de UI se alimentaría con selecciones reales
}
