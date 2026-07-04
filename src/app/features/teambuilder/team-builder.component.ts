import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DragDropModule } from 'primeng/dragdrop';
import { InputTextModule } from 'primeng/inputtext';
import { TeamService } from './team.service';
import { Team, TeamMember } from '../../core/models/user-data.model';
import { TypeAnalyzer } from '../../core/utils/type-analyzer.util';

@Component({
  selector: 'app-team-builder',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, CardModule, DragDropModule, InputTextModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="team-container">
      <div class="flex justify-content-between align-items-center mb-4">
        <h1>Constructor de Equipos</h1>
        <div class="p-inputgroup w-20rem">
          <input type="text" pInputText placeholder="Nuevo equipo..." #teamName (keyup.enter)="createNewTeam(teamName.value); teamName.value=''" />
          <button type="button" pButton icon="pi pi-plus" (click)="createNewTeam(teamName.value); teamName.value=''"></button>
        </div>
      </div>

      <div class="grid">
        <div class="col-12" *ngFor="let team of teamService.teams()">
          <p-card [header]="team.name" styleClass="mb-4 shadow-2">
            <div class="flex justify-content-between mb-3">
              <span class="text-500 text-sm">Creado: {{ team.createdAt | date }}</span>
              <p-button icon="pi pi-trash" severity="danger" [text]="true" (click)="teamService.deleteTeam(team.id)"></p-button>
            </div>
            
            <div class="team-slots grid">
              <!-- Render 6 slots -->
              <div class="col-4 md:col-2 p-2" *ngFor="let slot of [1,2,3,4,5,6]">
                <div class="slot border-2 border-dashed border-round surface-border flex align-items-center justify-content-center h-8rem"
                     pDroppable="pokemon" (onDrop)="dropPokemon($event, team.id, slot)">
                  
                  <!-- Slot Content -->
                  <ng-container *ngIf="getMember(team, slot) as member; else emptySlot">
                    <div class="text-center">
                      <img [src]="member.pokemon.spriteUrl" [alt]="member.pokemon.name" class="w-4rem" />
                      <div class="text-sm font-bold capitalize">{{ member.pokemon.name }}</div>
                    </div>
                  </ng-container>
                  <ng-template #emptySlot>
                    <span class="text-400">Slot {{ slot }}</span>
                  </ng-template>

                </div>
              </div>
            </div>

            <!-- Análisis de debilidades -->
            <div class="mt-4 p-3 surface-ground border-round" *ngIf="team.members.length > 0">
              <h3 class="mt-0">Análisis del Equipo</h3>
              <div class="flex gap-2 flex-wrap">
                <div class="p-2 border-round bg-red-100 text-red-900" *ngFor="let weak of analyzeWeaknesses(team)">
                  Débil a <strong>{{ weak.type | uppercase }}</strong> ({{ weak.count }}x)
                </div>
                <div *ngIf="analyzeWeaknesses(team).length === 0" class="text-green-600 font-bold">
                  ¡Equipo perfectamente balanceado frente a debilidades mayores!
                </div>
              </div>
            </div>

          </p-card>
        </div>

        <div class="col-12 text-center p-6 text-500" *ngIf="teamService.teams().length === 0">
          <i class="pi pi-users text-6xl mb-3"></i>
          <p class="text-xl">No tienes equipos creados. Crea uno para comenzar.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .team-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .slot { transition: background-color 0.2s; }
    .slot.p-draggable-enter { background-color: var(--surface-hover); }
  `]
})
export class TeamBuilderComponent {
  public teamService = inject(TeamService);

  public createNewTeam(name: string): void {
    if (name.trim()) {
      this.teamService.createTeam(name.trim());
    }
  }

  public getMember(team: Team, slot: number): TeamMember | undefined {
    return team.members.find(m => m.slotId === slot);
  }

  public dropPokemon(event: any, teamId: string, slotId: number): void {
    // Implementación Drag & Drop pendiente de la integración con la lista de Pokedex
    // event.dragData contendría el PokemonBase
  }

  public analyzeWeaknesses(team: Team): { type: string, count: number }[] {
    const typesArray = team.members.map(m => m.pokemon.types);
    const analysis = TypeAnalyzer.analyzeTeamCoverage(typesArray);
    
    // Convertir objeto de debilidades a un array ordenado para renderizar
    return (Object.entries(analysis.weaknesses) as [string, number][])
      .filter(([_, count]) => count > 0)
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count);
  }
}
