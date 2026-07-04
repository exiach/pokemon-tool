import { TestBed } from '@angular/core/testing';
import { RegionService } from './region.service';
import { PokeApiService, PokeApiRegionListResponse, PokeApiRegionDetail } from '../../core/api/pokeapi.service';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('RegionService', () => {
  let service: RegionService;
  let pokeApiSpy: any;

  beforeEach(() => {
    pokeApiSpy = {
      getRegionList: vi.fn(),
      getRegionDetail: vi.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        RegionService,
        { provide: PokeApiService, useValue: pokeApiSpy }
      ]
    });
    service = TestBed.inject(RegionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load regions list', async () => {
    const mockList: PokeApiRegionListResponse = {
      count: 2,
      results: [{ name: 'kanto', url: '' }, { name: 'johto', url: '' }]
    };
    pokeApiSpy.getRegionList.mockReturnValue(of(mockList));

    await service.loadRegions();
    expect(pokeApiSpy.getRegionList).toHaveBeenCalled();
    expect(service.regions().length).toBe(2);
    expect(service.regions()[0].name).toBe('kanto');
  });

  it('should select a region and load its details', async () => {
    const mockDetail: PokeApiRegionDetail = {
      id: 1,
      name: 'kanto',
      locations: [{ name: 'pallet-town', url: '' }],
      main_generation: { name: 'generation-i', url: '' }
    };
    pokeApiSpy.getRegionDetail.mockReturnValue(of(mockDetail));

    await service.selectRegion('kanto');
    expect(pokeApiSpy.getRegionDetail).toHaveBeenCalledWith('kanto');
    expect(service.selectedRegion()?.name).toBe('kanto');
    expect(service.selectedRegion()?.locations.length).toBe(1);
  });
});
