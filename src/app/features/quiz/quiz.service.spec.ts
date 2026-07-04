import { TestBed } from '@angular/core/testing';
import { QuizService, QuizState } from './quiz.service';
import { vi } from 'vitest';

describe('QuizService', () => {
  let service: QuizService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [QuizService]
    });
    service = TestBed.inject(QuizService);
    // Mock random logic or just test state transitions
  });

  afterEach(() => {
    service.stopGame();
  });

  it('should initialize correctly', () => {
    expect(service.state()).toBe(QuizState.Idle);
    expect(service.score()).toBe(0);
    expect(service.timeLeft()).toBe(30);
  });

  it('should start a game', () => {
    service.startGame();
    expect(service.state()).toBe(QuizState.Playing);
    expect(service.score()).toBe(0);
  });

  it('should increase score on correct answer', () => {
    service.startGame();
    // Assuming we can mock correct answers
    const question = service.currentQuestion();
    if (question) {
      service.submitAnswer(question.correctAnswer);
      expect(service.score()).toBe(10);
    }
  });

  it('should not increase score on incorrect answer', () => {
    service.startGame();
    const question = service.currentQuestion();
    if (question) {
      service.submitAnswer('WrongAnswer123');
      expect(service.score()).toBe(0);
    }
  });

  it('should end game', () => {
    service.startGame();
    service.stopGame();
    expect(service.state()).toBe(QuizState.Finished);
  });
});
