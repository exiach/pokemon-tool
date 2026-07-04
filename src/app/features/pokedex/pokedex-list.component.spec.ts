import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PokedexListComponent } from './pokedex-list.component';
import { PokedexService } from './services/pokedex.service';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

describe('PokedexListComponent', () => {
  let component: PokedexListComponent;
  let fixture: ComponentFixture<PokedexListComponent>;
  let pokedexSpy: any;

  beforeEach(async () => {
    pokedexSpy = {
      loadInitialData: vi.fn(),
      setSearchQuery: vi.fn(),
      filteredPokemonList: signal([{ id: 1, name: 'bulbasaur', spriteUrl: '1.png', types: [] }]),
      isLoading: signal(false)
    };

    await TestBed.configureTestingModule({
      imports: [PokedexListComponent],
      providers: [
        { provide: PokedexService, useValue: pokedexSpy },
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PokedexListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadInitialData on init', () => {
    expect(pokedexSpy.loadInitialData).toHaveBeenCalled();
  });

  it('should update search query in service when typed', () => {
    component.onSearch({ target: { value: 'chu' } } as unknown as Event);
    expect(pokedexSpy.setSearchQuery).toHaveBeenCalledWith('chu');
  });
});
