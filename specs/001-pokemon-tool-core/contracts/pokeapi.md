# Contrato de API Externa: PokeAPI

**Endpoint Base Oficial**: `https://pokeapi.co/api/v2/`

El cliente HTTP integrado en Angular consumirá estos endpoints de solo lectura. Para cumplir con las reglas del proyecto (tipado estricto, reactividad Signal-based), las respuestas crudas de la API se parsearán a interfaces estandarizadas y los Observables `HttpClient` se transformarán inmediatamente a Signals.

## Endpoints Integrados

### 1. Listado Base (Para búsqueda rápida)
- **Ruta**: `GET /pokemon?limit=2000`
- **Propósito**: Obtener la lista completa de nombres y URLs para alimentar el autocompletado y búsqueda difusa en memoria (caché).
- **Contrato Esperado**:
  ```typescript
  {
    count: number;
    results: { name: string; url: string }[];
  }
  ```

### 2. Detalles del Pokémon
- **Ruta**: `GET /pokemon/{id-or-name}`
- **Propósito**: Nutrir la vista detallada y el Team Builder.
- **Contrato Esperado**: Devuelve estadísticas (`stats`), tipos (`types`), habilidades (`abilities`), dimensiones y enlaces a sprites oficiales.

### 3. Cadena Evolutiva
- **Ruta**: `GET /pokemon-species/{id}` → extrae `evolution_chain.url` → `GET /evolution-chain/{id}`
- **Propósito**: Dibujar el árbol de evolución completo en la tarjeta detallada.

### 4. Relaciones de Tipo (Efectividad)
- **Ruta**: `GET /type/{id-or-name}`
- **Propósito**: Extraer los arreglos `damage_relations` para alimentar el motor de cálculo del Simulador de Batalla y el análisis de debilidades del Team Builder.

> Nota: Debido a los límites de cuota de las APIs públicas, es mandatorio que toda respuesta exitosa (código 200) pase directamente a ser serializada en IndexedDB para evitar llamadas redundantes a la misma URL.
