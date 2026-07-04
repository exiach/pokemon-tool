import { TestBed } from '@angular/core/testing';
import { TeamService } from './team.service';
import { StorageService } from '../../core/services/storage.service';
import { Team } from '../../core/models/user-data.model';
import { vi } from 'vitest';

describe('TeamService', () => {
  let service: TeamService;
  let storageSpy: any;

  beforeEach(() => {
    storageSpy = {
      get: vi.fn().mockResolvedValue([]),
      set: vi.fn().mockResolvedValue(undefined)
    };

    TestBed.configureTestingModule({
      providers: [
        TeamService,
        { provide: StorageService, useValue: storageSpy }
      ]
    });
    service = TestBed.inject(TeamService);
  });

  it('should create and load initial teams', async () => {
    expect(service).toBeTruthy();
    
    // Default get() mock is []
    await service.loadTeams();
    expect(storageSpy.get).toHaveBeenCalledWith('teams', 'all');
    expect(service.teams().length).toBe(0);
  });

  it('should add a new team', async () => {
    await service.createTeam('Mi Equipo');
    expect(service.teams().length).toBe(1);
    expect(service.teams()[0].name).toBe('Mi Equipo');
    expect(storageSpy.set).toHaveBeenCalled();
  });

  it('should delete a team', async () => {
    await service.createTeam('Team 1');
    const teamId = service.teams()[0].id;
    await service.deleteTeam(teamId);
    
    expect(service.teams().length).toBe(0);
  });
});
