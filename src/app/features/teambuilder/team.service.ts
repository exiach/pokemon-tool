import { Injectable, inject, signal } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';
import { Team, TeamMember } from '../../core/models/user-data.model';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private storage = inject(StorageService);
  
  private readonly _teams = signal<Team[]>([]);
  public readonly teams = this._teams.asReadonly();

  constructor() {
    this.loadTeams();
  }

  public async loadTeams(): Promise<void> {
    try {
      const stored = await this.storage.get<Team[]>('teams', 'all');
      if (stored) {
        this._teams.set(stored);
      }
    } catch (e) {
      console.error('Error loading teams', e);
    }
  }

  public async createTeam(name: string, description: string = ''): Promise<Team> {
    const newTeam: Team = {
      id: crypto.randomUUID(),
      name,
      description,
      members: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    
    this._teams.update(teams => [...teams, newTeam]);
    await this.saveTeams();
    return newTeam;
  }

  public async updateTeam(updatedTeam: Team): Promise<void> {
    updatedTeam.updatedAt = Date.now();
    this._teams.update(teams => teams.map(t => t.id === updatedTeam.id ? updatedTeam : t));
    await this.saveTeams();
  }

  public async deleteTeam(id: string): Promise<void> {
    this._teams.update(teams => teams.filter(t => t.id !== id));
    await this.saveTeams();
  }

  public async addMember(teamId: string, member: TeamMember): Promise<void> {
    const team = this._teams().find(t => t.id === teamId);
    if (!team) return;
    
    // Remove if slot is already occupied, then add new member
    const newMembers = [...team.members.filter(m => m.slotId !== member.slotId), member];
    const updatedTeam = { ...team, members: newMembers, updatedAt: Date.now() };
    
    this._teams.update(teams => teams.map(t => t.id === teamId ? updatedTeam : t));
    await this.saveTeams();
  }

  private async saveTeams(): Promise<void> {
    await this.storage.set('teams', this._teams());
  }
}
