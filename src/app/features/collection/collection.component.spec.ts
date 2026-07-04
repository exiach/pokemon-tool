import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollectionComponent } from './collection.component';
import { CollectionService } from './collection.service';
import { signal } from '@angular/core';
import { vi } from 'vitest';

describe('CollectionComponent', () => {
  let component: CollectionComponent;
  let fixture: ComponentFixture<CollectionComponent>;
  let collectionSpy: any;

  beforeEach(async () => {
    collectionSpy = {
      collection: signal({ caught: [1, 2], shinies: [2] }),
      progress: signal({ caughtCount: 2, shinyCount: 1, total: 1025, percentage: 0.19 }),
      toggleCaught: vi.fn(),
      toggleShiny: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [CollectionComponent],
      providers: [
        { provide: CollectionService, useValue: collectionSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CollectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
