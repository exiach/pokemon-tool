# Guía de Validación Rápida (Quickstart)

## 1. Validación de Prerrequisitos (TS Estricto y Angular v22)
Asegúrese de que el entorno de desarrollo cumple las políticas del proyecto antes de compilar:
```bash
node -v # >= 20.x
npm -v # >= 10.x
```
Verifique en `tsconfig.json` la presencia de:
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true
  }
}
```

## 2. Inicialización
```bash
npm install
npm start
```
La aplicación compilará. Si existe un solo bloque que devuelva un tipo `any` implícito o haya errores de tipado, el linter y el compilador abortarán la ejecución.

## 3. Pruebas de Cumplimiento de Funcionalidad y UX
Con la aplicación corriendo en `http://localhost:4200`:

1. **Prueba de Pokédex y Signals**: Escriba "lucario" en la barra de búsqueda. La lista debe filtrarse instantáneamente. Inspeccione las herramientas de desarrollo de Angular para confirmar que no hubo ciclos innecesarios de `zone.js` (comprobando el estado Zoneless).
2. **Prueba de UX (PrimeNG)**: Navegue hacia el Team Builder. El sistema debe responder fluidamente y con animaciones al arrastrar o añadir miembros al equipo. La UI no debe "congelarse" al recalcular estadísticas.
3. **Prueba de Caché / Modo Offline**: Desactive su conexión a internet (offline tab en Network Tools). Vuelva a cargar la aplicación y abra la página de "lucario" visitada previamente. El contenido debe renderizarse leyendo directamente de IndexedDB.
4. **Prueba de Responsividad**: Cambie la vista a "Móvil (320px ancho)". Los menús deben colapsar en formato hamburguesa y los componentes (grids de Pokédex) deben fluir a una sola columna de manera estética.
