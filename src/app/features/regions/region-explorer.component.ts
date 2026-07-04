import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RegionService } from './region.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ListboxModule } from 'primeng/listbox';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-region-explorer',
  standalone: true,
  imports: [CommonModule, RouterModule, ProgressSpinnerModule, CardModule, ButtonModule, ListboxModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="region-container p-4">
      <h1 class="mb-4">Explorador de Regiones</h1>
      
      <div *ngIf="regionService.isLoading()" class="flex justify-content-center my-6">
        <p-progressSpinner></p-progressSpinner>
      </div>
      
      <div class="grid" *ngIf="!regionService.isLoading()">
        <div class="col-12 md:col-4">
          <p-card header="Regiones">
            <p-listbox [options]="regionService.regions()" optionLabel="name" optionValue="name"
                       [(ngModel)]="selectedName" (onChange)="onRegionSelect($event.value)"
                       [listStyle]="{'max-height': '500px'}">
            </p-listbox>
          </p-card>
        </div>
        
        <div class="col-12 md:col-8">
          <p-card *ngIf="regionService.selectedRegion() as region" [header]="region.name | titlecase">
            <h3 class="mt-0">Generación Principal</h3>
            <p class="capitalize">{{ region.main_generation.name.replace('-', ' ') }}</p>
            
            <h3>Localizaciones ({{ region.locations.length }})</h3>
            <div class="flex flex-wrap gap-2">
              <div *ngFor="let loc of region.locations" class="p-2 surface-100 border-round text-sm capitalize">
                {{ loc.name.replace('-', ' ') }}
              </div>
            </div>
          </p-card>
          
          <div *ngIf="!regionService.selectedRegion()" class="flex align-items-center justify-content-center h-full text-500 p-5 surface-ground border-round">
            Selecciona una región para ver sus detalles.
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .region-container { max-width: 1200px; margin: 0 auto; }
  `]
})
export class RegionExplorerComponent implements OnInit {
  public regionService = inject(RegionService);
  public selectedName: string | null = null;

  ngOnInit() {
    this.regionService.loadRegions();
  }

  public onRegionSelect(name: string) {
    if (name) {
      this.regionService.selectRegion(name);
    }
  }
}
