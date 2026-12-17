# MyEnglishJourney - Development Plan

## 1. Objetivo del proyecto

Desarrollar una aplicación web para aprender inglés mediante lecciones estructuradas, ejercicios interactivos y seguimiento del progreso.

El desarrollo se realizará de forma incremental, aplicando buenas prácticas de programación, arquitectura frontend y testing automatizado.

## 2. Tecnologías

- React
- JavaScript
- Vite
- CSS Modules
- React Router
- LocalStorage
- Vitest
- React Testing Library
- Playwright

Las dependencias se instalan en la fase donde se necesitan, no antes (ver regla 2).

## 3. Fases de desarrollo

Leyenda: `[x]` completado, `[ ]` pendiente.

### Fase 1: Preparación del proyecto
- [x] Crear el proyecto React utilizando Vite.
- [x] Instalar las dependencias iniciales.
- [x] Configurar Git y crear el repositorio.
- [x] Ejecutar el proyecto localmente.
- [x] Comprender la estructura inicial de React y Vite.

Criterio de finalización: `npm run dev` levanta la aplicación en el navegador y `npm run build` termina sin errores.

**Estado: completada.**

### Fase 2: Arquitectura frontend y base de testing
- [x] Definir la estructura de carpetas (documentada en la sección 6 del `README.md`).
- [x] Aplicar Feature-Based Architecture (reglas de dependencia en el `README.md`).
- [x] Limpiar la plantilla demo de Vite y mover `App.jsx` a `src/app/`.
- [x] Decidir la solución de estilos: CSS Modules, con variables globales en `styles/`.
- [x] Crear las carpetas necesarias hasta la Fase 3 (`components/ui`, `components/layout`, `pages`, `features/dashboard`, `services`, `styles`). El resto (`lessons`, `exercises`, `progress`, `hooks`, `utils`) se crea en su fase.
- [x] Configurar el alias `@` → `src` en `vite.config.js`.
- [x] Crear componentes reutilizables básicos: `Button`, `Card` y `Layout`.
- [x] Separar páginas, funcionalidades y servicios (`HomePage` → `features/dashboard` → `components/ui`; `services/` queda preparada para la Fase 6).
- [x] Configurar Vitest y React Testing Library, con pruebas de ejemplo.
- [x] Añadir los scripts `npm test` y `npm run test:watch`.
- [ ] Comprender la responsabilidad de cada módulo (tarea personal: explicar con tus palabras el recorrido `HomePage` → `WelcomeMessage` → `Card`).

Criterio de finalización: la estructura está creada y documentada, y `npm run build`, `npm run lint` y `npm test` terminan sin errores.

**Estado: casi completada.** Verificado: `build`, `lint` y `test` (6 pruebas) sin errores. Solo falta la tarea personal de comprensión.

### Fase 3: Dashboard
- [ ] Instalar y configurar React Router.
- [ ] Crear la pantalla principal.
- [ ] Mostrar un mensaje de bienvenida.
- [ ] Mostrar el objetivo diario de estudio (con datos fijos de ejemplo; los datos reales llegan en la Fase 6).
- [ ] Mostrar el acceso al curso de inglés.
- [ ] Crear navegación entre pantallas.
- [ ] Diseño responsive (se usará principalmente desde el móvil) y accesible: HTML semántico, navegación por teclado y contraste suficiente.
- [ ] Pruebas de los componentes del dashboard y de la navegación.

Criterio de finalización: el usuario ve el dashboard y puede navegar entre las pantallas existentes; las pruebas pasan.

### Fase 4: Módulo de lecciones
- [ ] Definir el contenido del MVP: 2 o 3 lecciones (por ejemplo, Fundamentos del inglés, Presente simple y Pasado simple) y el formato de datos de una lección (objetivo, explicación, ejemplos).
- [ ] Organizar el contenido en archivos de datos dentro de `features/lessons/data/`.
- [ ] Crear el listado de lecciones.
- [ ] Mostrar el objetivo de cada lección.
- [ ] Mostrar explicaciones gramaticales.
- [ ] Mostrar ejemplos en inglés con traducciones al español.
- [ ] Pruebas del listado y del detalle de lección.

Criterio de finalización: el usuario puede abrir una lección y estudiar su contenido; las pruebas pasan.

### Fase 5: Módulo de ejercicios
Alcance del MVP: dos tipos de ejercicio, **opción múltiple** y **completar huecos**. Otros tipos (ordenar palabras, etc.) quedan para después.

- [ ] Definir el formato de datos de un ejercicio (enunciado, opciones o respuesta esperada, explicación del error).
- [ ] Crear los ejercicios interactivos de los dos tipos.
- [ ] Implementar selección y envío de respuestas.
- [ ] Validar respuestas correctas e incorrectas (lógica pura en `features/exercises/utils/`).
- [ ] Mostrar explicaciones de los errores.
- [ ] Calcular la puntuación.
- [ ] Permitir volver a intentar los ejercicios.
- [ ] Pruebas de la lógica de validación, de la puntuación y de la interacción del usuario.

Criterio de finalización: el usuario puede completar los ejercicios de una lección y recibir retroalimentación; las pruebas pasan.

### Fase 6: Seguimiento del progreso
Esta fase tiene dos partes: primero el almacenamiento y después su visualización.

- [ ] Guardar resultados de las lecciones.
- [ ] Registrar el tiempo de estudio.
- [ ] Guardar el progreso utilizando LocalStorage (a través de un servicio en `services/`).
- [ ] Recuperar los datos al volver a abrir la aplicación.
- [ ] Mostrar el avance en el dashboard, reemplazando los datos de ejemplo de la Fase 3.
- [ ] Pruebas del servicio de almacenamiento y de la visualización del avance.

Criterio de finalización: el progreso se conserva después de recargar la aplicación; las pruebas pasan.

### Fase 7: Pruebas end-to-end y cobertura
Las pruebas unitarias y de componentes se escriben en cada fase. Esta fase se centra en el E2E y en revisar la cobertura.

- [ ] Configurar Playwright.
- [ ] Crear pruebas E2E de los flujos principales: abrir una lección, completar ejercicios y comprobar que el progreso persiste tras recargar.
- [ ] Revisar la cobertura de las pruebas existentes y completar los huecos.

Criterio de finalización: `npm test` y `npx playwright test` terminan sin fallos, y `npm run lint` y `npm run build` terminan sin errores.

### Fase 8: Funcionalidades futuras
- [ ] Incorporar vocabulario.
- [ ] Incorporar listening.
- [ ] Incorporar speaking.
- [ ] Incorporar conversaciones.

## 4. Metodología de trabajo
- Desarrollar una funcionalidad a la vez.
- Comprender los conceptos antes de implementarlos.
- Crear pruebas para verificar el comportamiento, junto con cada funcionalidad.
- Utilizar Git para registrar los cambios.
- Documentar las decisiones técnicas importantes (ver sección 7).
- Utilizar herramientas de IA como asistentes, sin depender de ellas para comprender el código.

## 5. Reglas del proyecto
1. No avanzar a una nueva funcionalidad sin verificar la anterior.
2. Evitar agregar dependencias innecesarias.
3. Mantener el código organizado y reutilizable.
4. Priorizar una primera versión funcional antes de incorporar funcionalidades avanzadas.
5. Aprender y documentar los conceptos aplicados durante el desarrollo.
6. Cuidar la accesibilidad y el diseño responsive desde el primer componente.

## 6. Estado actual
Estado: Fase 1 completada. Fase 2 casi completada (falta la tarea personal de comprensión).
Próximo objetivo: cerrar la Fase 2 y empezar la Fase 3 (Dashboard y React Router).

## 7. Decisiones técnicas

| Decisión | Motivo |
|---|---|
| Feature-Based Architecture, con `data/` dentro de cada feature | El contenido vive junto a quien lo usa. La estructura completa está en la sección 6 del `README.md`. |
| Las features no se importan entre sí | Evita acoplamiento; la composición se hace en `pages/` y `app/`. |
| CSS Modules para los estilos, con variables CSS globales en `styles/` | Viene incluido en Vite (sin dependencias), aísla los estilos por componente y obliga a practicar CSS real. |
| Alias `@` para `src/` | Evita rutas relativas largas (`../../../`) al anidar features. |
| Vitest y React Testing Library desde la Fase 2 | Permiten cumplir la metodología de probar cada funcionalidad al crearla. |
| Playwright se mantiene para las pruebas E2E | Se conserva como objetivo de aprendizaje, aunque supone una dependencia adicional (regla 2). Se instala solo en la Fase 7. |
| React Router se instala en la Fase 3 | Es cuando aparece la primera necesidad de navegación. |
| MVP con dos tipos de ejercicio | Acota el alcance de la Fase 5. |
