import { Injectable, signal } from '@angular/core';

export enum QuizState {
  Idle,
  Playing,
  Finished
}

export interface QuizQuestion {
  pokemonName: string;
  correctAnswer: string;
  options: string[];
}

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  public state = signal<QuizState>(QuizState.Idle);
  public score = signal<number>(0);
  public timeLeft = signal<number>(30);
  public currentQuestion = signal<QuizQuestion | null>(null);

  private timerInterval: any;

  private pokemonDatabase = [
    { name: 'bulbasaur', type: 'Grass/Poison' },
    { name: 'charmander', type: 'Fire' },
    { name: 'squirtle', type: 'Water' },
    { name: 'pikachu', type: 'Electric' },
    { name: 'gengar', type: 'Ghost/Poison' }
  ];

  public startGame(): void {
    this.state.set(QuizState.Playing);
    this.score.set(0);
    this.timeLeft.set(30);
    this.nextQuestion();

    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    this.timerInterval = setInterval(() => {
      this.timeLeft.update(t => t - 1);
      if (this.timeLeft() <= 0) {
        this.stopGame();
      }
    }, 1000);
  }

  public stopGame(): void {
    this.state.set(QuizState.Finished);
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  public submitAnswer(answer: string): boolean {
    if (this.state() !== QuizState.Playing) return false;

    const q = this.currentQuestion();
    if (!q) return false;

    const correct = q.correctAnswer === answer;
    if (correct) {
      this.score.update(s => s + 10);
    }
    
    this.nextQuestion();
    return correct;
  }

  private nextQuestion(): void {
    const randomPokemon = this.pokemonDatabase[Math.floor(Math.random() * this.pokemonDatabase.length)];
    
    // Generar opciones falsas (simplificado)
    const allTypes = ['Grass/Poison', 'Fire', 'Water', 'Electric', 'Ghost/Poison', 'Psychic', 'Rock', 'Ground'];
    const options = new Set<string>();
    options.add(randomPokemon.type);
    
    while (options.size < 4) {
      const randomType = allTypes[Math.floor(Math.random() * allTypes.length)];
      options.add(randomType);
    }

    this.currentQuestion.set({
      pokemonName: randomPokemon.name,
      correctAnswer: randomPokemon.type,
      options: Array.from(options).sort(() => Math.random() - 0.5) // Shuffle
    });
  }
}
