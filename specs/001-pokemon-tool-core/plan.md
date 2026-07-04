# Plan de Implementación: pokemon-tool-core

**Rama**: `001-pokemon-tool-core` | **Fecha**: 2026-07-03 | **Especificación**: [spec.md](file:///Users/danielcanqui/Projects/Pruebas/pokemon-tool/pokemon-tool/specs/001-pokemon-tool-core/spec.md)

**Entrada**: Especificación de la funcionalidad desde `/specs/001-pokemon-tool-core/spec.md`

## Resumen

La aplicación "pokemon-tool" será una plataforma moderna (Angular 22) que consumirá la PokeAPI. Contará con Pokédex, Team Builder, Simulador de Batallas, Quiz, Colección y Explorador de Regiones, con un enfoque estricto en UX amigable, diseño responsivo, y código de alta calidad sin usar el tipo `any`. Todo el código respetará los principios establecidos en la constitución (Signals, OnPush, Zoneless, SASS, cero comentarios).

## Contexto Técnico

**Lenguaje/Versión**: TypeScript (Última versión disponible, Strict mode, `noImplicitAny: true`)

**Dependencias Principales**: Angular 22 (Zoneless, Standalone, Signals), PrimeNG (Para interfaces amigables y accesibles), SASS

**Almacenamiento**: IndexedDB (para caché local, favoritos, equipos y colecciones)

**Testing**: Framework de testing unitario compatible con Signals (TDD obligatorio)

**Plataforma Objetivo**: Navegador Web (Desktop y Mobile Responsivo, preparativos para PWA)

**Metas de Rendimiento**: Interacciones instantáneas en filtrado y construcción de equipos, aprovechando el renderizado granular de Signals.

**Restricciones**: TypeScript Estricto (CERO uso de `any`), Política de Cero Comentarios (código autoexplicativo), RxJS restringido (uso exclusivo de Signals para la reactividad de la app).

## Verificación de Constitución (Constitution Check)

*ESTADO: Aprobado.*
- **I. Código Limpio y DRY**: Confirmado.
- **II. Angular 22, PrimeNG, Zoneless, Standalone, OnPush**: Confirmado.
- **III. Estilos con SASS**: Confirmado.
- **IV. Componentes Reutilizables**: Confirmado (Arquitectura atómica).
- **V. Reactividad con Signals**: Confirmado (Formularios y estado global).
- **VI. TDD**: Confirmado.
- **VII. Sin Comentarios**: Confirmado.
- **VIII. Idioma Español**: Confirmado.

## Estructura del Proyecto

### Documentación (esta funcionalidad)

```text
specs/001-pokemon-tool-core/
├── plan.md              # Este archivo
├── research.md          # Decisiones técnicas y reglas de UX
├── data-model.md        # Entidades estrictas de TypeScript
├── quickstart.md        # Pasos de validación
└── contracts/           # Contratos de integración externa (PokeAPI)
```

### Código Fuente (raíz del repositorio)

```text
src/
├── app/
│   ├── core/
│   │   ├── api/        # Cliente HTTP para PokeAPI (tipado estricto)
│   │   ├── services/   # IndexedDB & Estado Global (Signals)
│   │   └── models/     # Interfaces TS estrictas
│   ├── shared/
│   │   ├── components/ # Wrappers atómicos de PrimeNG
│   │   ├── pipes/
│   │   └── utils/
│   └── features/
│       ├── pokedex/
│       ├── teambuilder/
│       ├── simulator/
│       ├── quiz/
│       ├── collection/
│       └── regions/
├── assets/
└── styles/             # Arquitectura base SASS
```

**Decisión Arquitectónica**: Arquitectura basada en características (Feature-based), separando `core` para lógica global inyectable y `shared` para componentes UI atómicos reutilizables. Esto asegura un código DRY y mantenible.

## Plan de Verificación

### Pruebas Automatizadas (TDD)
- Las pruebas unitarias deben validar la lógica de estado y mutación de los Signals en servicios y componentes, asegurando que las reglas de negocio (ej. validaciones del equipo) funcionan correctamente antes de implementar el render.

### Verificación Manual
- Validar el entorno estricto de TypeScript; el proceso de construcción fallará si se detecta cualquier uso de `any`.
- Navegar por la aplicación comprobando que la UX es fluida e intuitiva gracias a los componentes de PrimeNG.
- Inspeccionar el Change Detection para confirmar que OnPush y Zoneless están funcionando, reduciendo los ciclos de actualización al mínimo necesario.
