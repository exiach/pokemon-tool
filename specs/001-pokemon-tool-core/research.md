# Investigación y Decisiones Técnicas: pokemon-tool-core

## 1. Experiencia de Usuario (UX) Amigable
**Decisión**: Uso intensivo de PrimeNG con temas SASS personalizados y feedback visual inmediato mediante Signals.
**Justificación**: Para cumplir estrictamente con la regla de "amigable UX", se requiere una librería robusta y accesible. PrimeNG ofrece componentes avanzados (DataViews, Dialogs, Charts, Skeletons) responsivos y listos para accesibilidad (WCAG). Se integrarán animaciones y estados de carga (Skeleton) para mitigar esperas de red y mantener al usuario inmerso.

## 2. Tipado Estricto (Cero `any`)
**Decisión**: Habilitar `strict: true` y `noImplicitAny: true` en el compilador, integrando un linter severo que marque error en cualquier coerción insegura.
**Justificación**: Regla fundamental solicitada. Asegura mantenibilidad, autocompletado y detección de errores en tiempo de compilación. Las respuestas de la PokeAPI se mapearán meticulosamente a interfaces TypeScript.

## 3. Arquitectura Angular 22: Zoneless, Signals, Standalone, OnPush
**Decisión**: 
- `provideExperimentalZonelessChangeDetection()` (o la API estable correspondiente en v22).
- Todos los componentes sin excepción usarán `standalone: true` y `changeDetection: ChangeDetectionStrategy.OnPush`.
- Estado local y global manejado exclusivamente con `signal()`, `computed()` y `effect()`. Formularios reactivos guiados por Signals.
**Justificación**: Cumplimiento del artículo II de la Constitución. Zoneless elimina el overhead de `zone.js`. OnPush + Signals garantiza actualizaciones de UI granulares, evitando cuellos de botella al filtrar más de 1000 Pokémon o recalcular sinergias de tipos en el Team Builder.

## 4. Almacenamiento Local Robusto (IndexedDB)
**Decisión**: Uso de una capa de abstracción sobre IndexedDB (ej. paquete local o nativo envuelto en inyectables) en lugar de LocalStorage.
**Justificación**: Los equipos, los historiales de Quiz, y sobre todo la caché extensa de la Pokédex requieren un medio asíncrono y de mayor capacidad para cumplir la meta de "funcionamiento parcial sin conexión" y latencia <500ms.
