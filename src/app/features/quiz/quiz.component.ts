import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizService, QuizState } from './quiz.service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, ProgressBarModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="quiz-container p-4">
      <h1 class="text-center mb-5">Minijuego: ¿Quién es ese Pokémon?</h1>
      
      <!-- ESTADO: IDLE -->
      <div *ngIf="quizService.state() === stateIdle" class="text-center">
        <p-card>
          <i class="pi pi-question-circle text-6xl text-primary mb-3"></i>
          <h2>¡Pon a prueba tus conocimientos!</h2>
          <p class="text-500 mb-4">Adivina el tipo correcto del Pokémon en 30 segundos.</p>
          <button pButton label="Comenzar Juego" icon="pi pi-play" class="p-button-lg" (click)="quizService.startGame()"></button>
        </p-card>
      </div>
      
      <!-- ESTADO: JUGANDO -->
      <div *ngIf="quizService.state() === statePlaying">
        <div class="flex justify-content-between align-items-center mb-4">
          <div class="text-2xl font-bold text-primary">Puntaje: {{ quizService.score() }}</div>
          <div class="text-xl font-bold" [ngClass]="{'text-red-500': quizService.timeLeft() <= 10}">
            <i class="pi pi-clock"></i> {{ quizService.timeLeft() }}s
          </div>
        </div>
        
        <p-progressBar [value]="(quizService.timeLeft() / 30) * 100" [showValue]="false" class="mb-5"></p-progressBar>
        
        <p-card *ngIf="quizService.currentQuestion() as question" styleClass="shadow-4">
          <div class="text-center mb-5">
            <h2 class="text-3xl capitalize">¿Qué tipo es {{ question.pokemonName }}?</h2>
          </div>
          
          <div class="grid">
            <div class="col-12 md:col-6" *ngFor="let opt of question.options">
              <button pButton [label]="opt" class="w-full p-button-outlined p-button-lg" (click)="quizService.submitAnswer(opt)"></button>
            </div>
          </div>
        </p-card>
      </div>

      <!-- ESTADO: FINISHED -->
      <div *ngIf="quizService.state() === stateFinished" class="text-center">
        <p-card>
          <i class="pi pi-trophy text-6xl text-yellow-500 mb-3"></i>
          <h2>¡Tiempo Terminado!</h2>
          <p class="text-xl mb-4">Tu puntaje final es: <strong>{{ quizService.score() }}</strong></p>
          <button pButton label="Jugar de Nuevo" icon="pi pi-refresh" class="p-button-lg" (click)="quizService.startGame()"></button>
        </p-card>
      </div>
    </div>
  `,
  styles: [`
    .quiz-container { max-width: 800px; margin: 0 auto; }
  `]
})
export class QuizComponent {
  public quizService = inject(QuizService);
  
  // Exponer el enum a la plantilla
  public stateIdle = QuizState.Idle;
  public statePlaying = QuizState.Playing;
  public stateFinished = QuizState.Finished;
}
