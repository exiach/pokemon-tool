import { TestBed } from '@angular/core/testing';
import { CollectionService } from './collection.service';
import { StorageService } from '../../core/services/storage.service';
import { vi } from 'vitest';

describe('CollectionService', () => {
  let service: CollectionService;
  let storageSpy: any;

  beforeEach(() => {
    storageSpy = {
      get: vi.fn().mockResolvedValue(null),
      set: vi.fn().mockResolvedValue(undefined)
    };

    TestBed.configureTestingModule({
      providers: [
        CollectionService,
        { provide: StorageService, useValue: storageSpy }
      ]
    });
    service = TestBed.inject(CollectionService);
  });

  it('should initialize empty collection if no data', async () => {
    await service.loadCollection();
    expect(service.collection().caught.length).toBe(0);
    expect(service.collection().shinies.length).toBe(0);
  });

  it('should toggle caught status', async () => {
    await service.toggleCaught(1);
    expect(service.collection().caught.includes(1)).toBe(true);
    expect(storageSpy.set).toHaveBeenCalled();

    await service.toggleCaught(1);
    expect(service.collection().caught.includes(1)).toBe(false);
  });

  it('should toggle shiny status', async () => {
    await service.toggleShiny(25);
    expect(service.collection().shinies.includes(25)).toBe(true);

    await service.toggleShiny(25);
    expect(service.collection().shinies.includes(25)).toBe(false);
  });

  it('should calculate progress correctly', () => {
    service.toggleCaught(1);
    service.toggleCaught(2);
    // Supposing total pokemon = 151
    expect(service.progress().caughtCount).toBe(2);
    expect(service.progress().percentage).toBeCloseTo((2/1025)*100, 1);
  });
});
