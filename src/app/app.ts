import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenubarModule, ButtonModule],
  template: `
    <p-menubar [model]="items">
      <ng-template pTemplate="start">
        <div class="flex align-items-center gap-2 mr-4">
          <i class="pi pi-bolt text-2xl text-primary"></i>
          <span class="font-bold text-xl text-primary">PokéTool</span>
        </div>
      </ng-template>
      <ng-template pTemplate="end">
        <p-button [icon]="themeService.isDarkMode() ? 'pi pi-sun' : 'pi pi-moon'" 
                  [rounded]="true" 
                  [text]="true" 
                  (click)="themeService.toggleTheme()">
        </p-button>
      </ng-template>
    </p-menubar>
    
    <div class="p-4" style="max-width: 1200px; margin: 0 auto;">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: []
})
export class App {
  public themeService = inject(ThemeService);
  
  public items: MenuItem[] = [
    { label: 'Pokédex', icon: 'pi pi-search', routerLink: '/pokedex' },
    { label: 'Equipos', icon: 'pi pi-users', routerLink: '/teams' },
    { label: 'Regiones', icon: 'pi pi-map', routerLink: '/regions' },
    { label: 'Colección', icon: 'pi pi-th-large', routerLink: '/collection' },
    { label: 'Minijuego', icon: 'pi pi-play', routerLink: '/quiz' },
    { label: 'Simulador', icon: 'pi pi-chart-bar', routerLink: '/simulator' }
  ];
}
