import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BattleSimulatorComponent } from './battle-simulator.component';
import { SimulatorService } from './simulator.service';
import { vi } from 'vitest';

describe('BattleSimulatorComponent', () => {
  let component: BattleSimulatorComponent;
  let fixture: ComponentFixture<BattleSimulatorComponent>;
  let simulatorSpy: any;

  beforeEach(async () => {
    simulatorSpy = {
      simulateBattle: vi.fn().mockReturnValue({ winner: null, log: [], scoreA: 0, scoreB: 0 })
    };

    await TestBed.configureTestingModule({
      imports: [BattleSimulatorComponent],
      providers: [
        { provide: SimulatorService, useValue: simulatorSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BattleSimulatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
