# Tareas de Implementación: pokemon-tool-core

**Rama**: `001-pokemon-tool-core`
**Documentos Base**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md)

## Estrategia de Implementación
Entregaremos valor incremental comenzando con la configuración estricta y la conexión a la PokeAPI. El MVP (Minimum Viable Product) consiste en completar la Fase 1, 2 y 3 (Pokédex Inteligente), asegurando que los patrones Zoneless y Signals funcionen correctamente antes de avanzar a los módulos más complejos.

---

## Phase 1: Configuración Inicial (Setup)
*Objetivo: Preparar el entorno Angular v22 con reglas estrictas, Zoneless y PrimeNG.*

- [x] T001 Inicializar proyecto Angular v22 (`ng new pokemon-tool`) e instalar dependencias PrimeNG y SASS.
- [x] T002 Configurar `tsconfig.json` con `"strict": true` y `"noImplicitAny": true`.
- [x] T003 Configurar aplicación como Zoneless (`provideExperimentalZonelessChangeDetection()`) en `src/app/app.config.ts`.
- [x] T004 Configurar estructura SASS global y tema PrimeNG en `src/styles/styles.scss`.
- [x] T005 Crear cascarón de servicio de almacenamiento local IndexedDB en `src/app/core/services/storage.service.ts`.
- [x] T005b Implementar `ThemeService` y toggle visual para soporte Claro/Oscuro usando PrimeNG en `src/app/core/services/theme.service.ts`.

## Phase 2: Base Fundacional (Foundational)
*Objetivo: Tipos de datos estrictos y conexión base con PokeAPI. (Bloqueante para historias)*

- [x] T006 [P] Escribir pruebas unitarias iniciales para la API base en `src/app/core/api/pokeapi.service.spec.ts`.
- [x] T007 Definir todas las interfaces estandarizadas en `src/app/core/models/pokemon.model.ts` (PokemonBase, PokemonDetail).
- [x] T008 Definir interfaces para los equipos y colecciones en `src/app/core/models/user-data.model.ts` (Team, CollectionEntry).
- [x] T009 Implementar el cliente HTTP `PokeApiService` consumiendo la API de forma estricta en `src/app/core/api/pokeapi.service.ts`.

## Phase 3: Pokédex Inteligente (US1)
*Objetivo: Buscar, filtrar y ver detalles exhaustivos de Pokémon.*
*Prueba Independiente: Buscar "Pikachu", cargar su vista detallada instantáneamente y desconectar la red para verificar persistencia en caché local.*

- [x] T010 [US1] Escribir pruebas unitarias (TDD) para el estado del catálogo en `src/app/features/pokedex/services/pokedex.service.spec.ts`.
- [x] T011 [US1] Implementar `PokedexService` usando Signals para cachear la lista base en `src/app/features/pokedex/services/pokedex.service.ts`.
- [x] T012 [P] [US1] Escribir tests para el componente de listado en `src/app/features/pokedex/pokedex-list.component.spec.ts`.
- [x] T013 [P] [US1] Escribir tests para el componente de detalles en `src/app/features/pokedex/pokedex-detail.component.spec.ts`.
- [x] T014 [US1] Implementar UI de listado y filtros (DataView de PrimeNG, OnPush) en `src/app/features/pokedex/pokedex-list.component.ts`.
- [x] T015 [US1] Implementar UI de detalles (evoluciones, stats) en `src/app/features/pokedex/pokedex-detail.component.ts`.

## Phase 4: Constructor de Equipos (US2)
*Objetivo: Crear, guardar y analizar equipos de 6 Pokémon.*
*Prueba Independiente: Crear un equipo, añadir 6 miembros y verificar que el motor recalcula las debilidades sin latencia.*

- [x] T016 [US2] Escribir pruebas para el motor de debilidades de tipos en `src/app/core/utils/type-analyzer.util.spec.ts`.
- [x] T017 [US2] Implementar motor estricto de relaciones de tipos en `src/app/core/utils/type-analyzer.util.ts`.
- [x] T018 [US2] Escribir pruebas para el servicio de equipos en `src/app/features/teambuilder/team.service.spec.ts`.
- [x] T019 [US2] Implementar `TeamService` (Signals atadas a IndexedDB) en `src/app/features/teambuilder/team.service.ts`.
- [x] T020 [P] [US2] Implementar UI de construcción de equipos (Drag & Drop, OnPush) en `src/app/features/teambuilder/team-builder.component.ts`.

## Phase 5: Explorador de Regiones (US3)
*Objetivo: Navegar datos por regiones (Kanto, Johto, etc.).*

- [x] T021 [US3] Implementar pruebas y servicio `RegionService` en `src/app/features/regions/region.service.ts`.
- [x] T022 [US3] Implementar componente de exploración visual de región en `src/app/features/regions/region-explorer.component.ts`.

## Phase 6: Colección Pokémon (US4)
*Objetivo: Marcar atrapados y shinys, calcular progreso.*

- [x] T023 [US4] Implementar pruebas y `CollectionService` gestionando el registro local en `src/app/features/collection/collection.service.ts`.
- [x] T024 [US4] Implementar interfaz de progreso y coleccionables en `src/app/features/collection/collection.component.ts`.

## Phase 7: Quiz Pokémon (US5)
*Objetivo: Minijuegos interactivos (temporizador, puntuación).*

- [x] T025 [US5] Implementar pruebas lógicas del juego en `src/app/features/quiz/quiz.service.spec.ts`.
- [x] T026 [US5] Implementar `QuizService` para el temporizador y estado de sesión en `src/app/features/quiz/quiz.service.ts`.
- [x] T027 [US5] Implementar componente interactivo de minijuegos en `src/app/features/quiz/quiz.component.ts`.

## Phase 8: Comparador y Simulador de Batalla (US6)
*Objetivo: Comparación directa y simulación basada en stats.*

- [x] T028 [US6] Implementar algoritmo de simulación (TDD) en `src/app/features/simulator/simulator.service.spec.ts`.
- [x] T029 [US6] Implementar servicio de simulación y comparación matemática en `src/app/features/simulator/simulator.service.ts`.
- [x] T030 [US6] Construir interfaz visual comparativa en `src/app/features/simulator/battle-simulator.component.ts`.

## Dependencias de Historias
- [US1] (Pokédex) requiere Fase 2 (Core/PokeAPI).
- [US2], [US3], [US4], [US5], [US6] dependen estrechamente de que [US1] esté funcional (ya que necesitan buscar/seleccionar Pokémon base).
- Es seguro desarrollar las US2, US3, y US4 de forma paralela una vez finalizada la US1.

## Ejemplos de Ejecución Paralela
- Después de T005, dos agentes podrían crear simultáneamente `type-analyzer.util.ts` (T017) y `storage.service.ts` (IndexedDB logic).
- Dentro de [US1], los tests y maquetado visual de `pokedex-list.component.ts` pueden desarrollarse aislados del `pokedex-detail.component.ts` (T012, T013, T014, T015).
