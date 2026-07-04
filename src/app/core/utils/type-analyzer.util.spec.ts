import { TypeAnalyzer } from './type-analyzer.util';

describe('TypeAnalyzer', () => {
  it('should calculate weakness for a single type correctly', () => {
    // Water is weak to Electric and Grass, resists Fire, Water, Ice, Steel
    const weaknesses = TypeAnalyzer.calculateWeaknesses(['water']);
    expect(weaknesses['electric']).toBe(2);
    expect(weaknesses['grass']).toBe(2);
    expect(weaknesses['fire']).toBe(0.5);
  });

  it('should calculate dual type weakness correctly', () => {
    // Charizard: Fire / Flying
    // Weak to: Water (2x), Electric (2x), Rock (4x)
    // Resists: Bug (0.25x), Grass (0.25x), Fighting (0.5x), Steel (0.5x), Fire (0.5x), Fairy (0.5x)
    // Immune to: Ground (0)
    const charizardWeaknesses = TypeAnalyzer.calculateWeaknesses(['fire', 'flying']);
    expect(charizardWeaknesses['rock']).toBe(4);
    expect(charizardWeaknesses['water']).toBe(2);
    expect(charizardWeaknesses['electric']).toBe(2);
    expect(charizardWeaknesses['bug']).toBe(0.25);
    expect(charizardWeaknesses['ground']).toBe(0);
  });

  it('should calculate team coverage correctly', () => {
    // A team with Pikachu (Electric) and Squirtle (Water)
    // Team weaknesses count: Electric (1), Grass (1), Ground (1)
    const teamCoverage = TypeAnalyzer.analyzeTeamCoverage([
      ['electric'],
      ['water']
    ]);

    expect(teamCoverage.weaknesses['ground']).toBe(1);
    expect(teamCoverage.weaknesses['grass']).toBe(1);
    expect(teamCoverage.weaknesses['electric']).toBe(1);

    // No one is weak to Fire
    expect(teamCoverage.weaknesses['fire']).toBe(0);
  });
});
