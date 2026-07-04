import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollectionService } from './collection.service';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, InputNumberModule, FormsModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="collection-container p-4">
      <h1 class="mb-4">Mi Colección</h1>
      
      <div class="grid">
        <div class="col-12 md:col-6">
          <p-card header="Progreso General">
            <div *ngIf="collectionService.progress() as prog">
              <div class="flex justify-content-between mb-2 font-bold">
                <span>Atrapados: {{ prog.caughtCount }} / {{ prog.total }}</span>
                <span>{{ prog.percentage | number:'1.0-2' }}%</span>
              </div>
              <p-progressBar [value]="prog.percentage" [showValue]="false"></p-progressBar>
              
              <div class="mt-4 flex justify-content-between align-items-center">
                <span>Variocolor (Shinies) Encontrados:</span>
                <span class="font-bold text-xl text-yellow-500">{{ prog.shinyCount }} <i class="pi pi-star-fill"></i></span>
              </div>
            </div>
          </p-card>
        </div>
        
        <div class="col-12 md:col-6">
          <p-card header="Gestión Rápida">
            <p>Añade rápidamente un Pokémon por ID a tu colección.</p>
            <div class="p-inputgroup mb-3">
              <span class="p-inputgroup-addon">#</span>
              <p-inputNumber [(ngModel)]="quickId" placeholder="ID del Pokémon" [min]="1" [max]="1025"></p-inputNumber>
              <button type="button" pButton icon="pi pi-check" label="Atrapar" (click)="catchQuick()"></button>
            </div>
            
            <button type="button" pButton icon="pi pi-star" label="Marcar como Shiny" class="p-button-warning w-full" (click)="shinyQuick()"></button>
          </p-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .collection-container { max-width: 1200px; margin: 0 auto; }
  `]
})
export class CollectionComponent {
  public collectionService = inject(CollectionService);
  public quickId: number | null = null;

  public catchQuick(): void {
    if (this.quickId) {
      this.collectionService.toggleCaught(this.quickId);
    }
  }

  public shinyQuick(): void {
    if (this.quickId) {
      this.collectionService.toggleShiny(this.quickId);
    }
  }
}
