<!--
Sync Impact Report:
- Version change: 1.2.0 -> 1.3.0
- Modified principles: Angular architecture constraints added (Zoneless, Standalone, OnPush).
- Added sections: N/A (expanded existing principle)
- Removed sections: N/A
- Templates requiring updates: ✅ None required (templates are abstract)
-->
# Constitución de pokemon-tool

## Principios Centrales

### I. Código Limpio y DRY
Mantener altos estándares de legibilidad y mantenibilidad del código. Evitar la duplicación de código a toda costa. La lógica y los componentes DEBEN abstraerse y reutilizarse siempre que sea posible.

### II. Arquitectura Angular 22 y PrimeNG
El proyecto DEBE construirse utilizando Angular 22 como framework principal y PrimeNG como librería de componentes UI. Además, se DEBEN cumplir estrictamente las siguientes reglas arquitectónicas de Angular:
- **Zoneless**: La aplicación debe configurarse para funcionar sin `zone.js` (zoneless por defecto).
- **Standalone**: Todos los componentes, directivas y pipes DEBEN ser `standalone` (sin NgModules).
- **OnPush**: Se DEBE utilizar `ChangeDetectionStrategy.OnPush` de forma obligatoria en todos los componentes.

### III. Estilos con SASS
Todos los estilos DEBEN escribirse utilizando SASS (`.scss`). Se debe evitar el CSS estándar en favor de las características de SASS para mayor mantenibilidad.

### IV. Componentes Reutilizables y Atómicos
Los componentes DEBEN construirse siguiendo los principios de diseño atómico. Deben ser altamente reutilizables, modulares y enfocados en una única responsabilidad.

### V. Reactividad con Signals
Se DEBEN utilizar Signals para toda la reactividad de la aplicación, incluyendo los formularios. El uso de `Observable` y `BehaviorSubject` de RxJS está ESTRICTAMENTE PROHIBIDO a menos que sea absolutamente necesario para interoperabilidad con librerías externas.

### VI. Desarrollo Guiado por Pruebas (TDD)
TDD es obligatorio. Las pruebas DEBEN escribirse antes que la implementación. Asegurar una cobertura de pruebas exhaustiva para toda la lógica.

### VII. Sin Comentarios en el Código
El código DEBE ser semántico y autoexplicativo. El uso de comentarios dentro del código base está ESTRICTAMENTE PROHIBIDO. Escribe código expresivo que no requiera comentarios explicativos.

### VIII. Idioma Español
Toda la documentación del proyecto (incluyendo especificaciones, planes y tareas) así como la interfaz de usuario de la aplicación y sus textos DEBEN estar en español.

## Stack Tecnológico

- **Framework:** Angular 22 (Zoneless, Standalone, OnPush)
- **Librería UI:** PrimeNG
- **Estilos:** SASS
- **Reactividad:** Angular Signals

## Flujo de Desarrollo

Todas las contribuciones de código DEBEN adherirse estrictamente a los principios centrales mencionados. El cumplimiento de TDD, la política de cero comentarios y las reglas arquitectónicas (Zoneless/OnPush/Standalone) será evaluado de forma estricta durante las revisiones de código.

## Gobernanza

Esta Constitución reemplaza todas las demás prácticas.
Las enmiendas requieren documentación, aprobación y un plan de migración si aplica.
Todos los PRs/revisiones deben verificar el cumplimiento de estas reglas.

**Versión**: 1.3.0 | **Ratificada**: 2026-07-03 | **Última Enmienda**: 2026-07-03
