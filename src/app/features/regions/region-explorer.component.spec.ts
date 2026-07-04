import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegionExplorerComponent } from './region-explorer.component';
import { RegionService } from './region.service';
import { signal } from '@angular/core';
import { PokeApiRegionDetail } from '../../core/api/pokeapi.service';
import { vi } from 'vitest';

describe('RegionExplorerComponent', () => {
  let component: RegionExplorerComponent;
  let fixture: ComponentFixture<RegionExplorerComponent>;
  let regionSpy: any;

  beforeEach(async () => {
    regionSpy = {
      regions: signal([{ name: 'kanto', url: '' }, { name: 'johto', url: '' }]),
      selectedRegion: signal<PokeApiRegionDetail | null>(null),
      isLoading: signal(false),
      loadRegions: vi.fn(),
      selectRegion: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [RegionExplorerComponent],
      providers: [
        { provide: RegionService, useValue: regionSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegionExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadRegions on init', () => {
    expect(regionSpy.loadRegions).toHaveBeenCalled();
  });

  it('should call selectRegion when a region is clicked', () => {
    component.onRegionSelect('kanto');
    expect(regionSpy.selectRegion).toHaveBeenCalledWith('kanto');
  });
});
