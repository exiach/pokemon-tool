import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/pokedex', pathMatch: 'full' },
  { 
    path: 'pokedex', 
    loadComponent: () => import('./features/pokedex/pokedex-list.component').then(m => m.PokedexListComponent)
  },
  { 
    path: 'pokedex/:id', 
    loadComponent: () => import('./features/pokedex/pokedex-detail.component').then(m => m.PokedexDetailComponent)
  },
  {
    path: 'teams',
    loadComponent: () => import('./features/teambuilder/team-builder.component').then(m => m.TeamBuilderComponent)
  },
  {
    path: 'regions',
    loadComponent: () => import('./features/regions/region-explorer.component').then(m => m.RegionExplorerComponent)
  },
  {
    path: 'collection',
    loadComponent: () => import('./features/collection/collection.component').then(m => m.CollectionComponent)
  },
  {
    path: 'quiz',
    loadComponent: () => import('./features/quiz/quiz.component').then(m => m.QuizComponent)
  },
  {
    path: 'simulator',
    loadComponent: () => import('./features/simulator/battle-simulator.component').then(m => m.BattleSimulatorComponent)
  }
];
