import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeamBuilderComponent } from './team-builder.component';
import { TeamService } from './team.service';
import { TypeAnalyzer } from '../../core/utils/type-analyzer.util';
import { signal } from '@angular/core';
import { vi } from 'vitest';

describe('TeamBuilderComponent', () => {
  let component: TeamBuilderComponent;
  let fixture: ComponentFixture<TeamBuilderComponent>;
  let teamSpy: any;

  beforeEach(async () => {
    teamSpy = {
      teams: signal([]),
      createTeam: vi.fn(),
      deleteTeam: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [TeamBuilderComponent],
      providers: [
        { provide: TeamService, useValue: teamSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TeamBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call createTeam when requested', () => {
    component.createNewTeam('Mi Team');
    expect(teamSpy.createTeam).toHaveBeenCalledWith('Mi Team');
  });
});
