# MyEnglishJourney - Development Plan

**1. Objetivo del proyecto**

Desarrollar una aplicacion web para aprender inglés mediante lecciones estructuradas, ejercicios interactivos y seguimiento del progreso.

El desarrollo se realizará de forma incremental, aplicacion buenas prácticas de programación, arquitectura frontend y testing automatizado. 

**2.Tecnologías**

- React
- Javascript
- Vite
- CSS
- React Router
- LocalStorage
- Vitest
- React Testing Library
- Playwright

**3.Fases de desarrollo**

#### Fase 1: Preparacion del proyecto
- Crear el proyecto React utilizando Vite.
- Instalar las dependencias iniciales.
- Configurar Git y crear el repositorio.
- Ejecutar el proyecto localmente.
- Comprender la estructura inicial de React y Vite.

Criterio de finalizacion: La aplicacion React se ejecuta correctamente en el navegador.

#### Fase 2: Arquitectura frontend
- Definir la estructura de carpetas.
- Aplicar Feature-Based Architecture.
- Crear componentes reutilizables.
- Separar páginas, funcionalidades y servicios.
- Comprender la responsabilidad de cada módulo.

#### Fase 3: Dashboard
- Crear la pantalla principal.
- Mostrar un mensaje de bienvenida.
- Mostrar el objetivo diario de estudio.
- Mostrar el acceso al curso de ingles.
- Crear navegación entre pantallas.

#### Fase 4: Módulo de lecciones
- Crear el listado de lecciones.
- Mostrar el objetivo de cada lección.
- Mostrar explicaciones gramaticales.
- Mostrar ejemplos en inglés con traducciones al español.
- Organizar el contenido en archivos de datos.

Criterio de finalización: El usuario puede abrir una elección y estudiar su contenido.

#### Fase 5: Módulo de ejercicios
- Crear ejercicios interactivos.
- Implementar selección y envío de respuestas.
- Validar respuestas correctas e incorrectas.
- Mostrar explicaciones de los errores.
- Calcular la puntuación.
- Permitir volver a intentar los ejercicios.

Criterio de finalización: El usuario puede completar ejercicios y recibir retroalimentación.

#### Fase 6: Seguimiento del progreso
- Guardar resultados de las lecciones.
- Registrar el tiempo de estudio.
- Guardar el progreso utilizando LocalStorage.
- Recuperar los datos al volver a abrir la aplicación.
- Mostrar el avance en el dashboard.

Criterio de finalización: El progreos se conserva después de recargar la aplicación.

#### Fase 7: Testing automatizado
- Configurar Vitest.
- Configurar React Testing Library.
- Crear pruebas para componentes.
- Probar eventos e interacciones.
- Probar lógica de validación de ejercicios.
- Probar el almacenamiento del progreso.
- Configurar Playwright.
- Crear pruebas E2E de los flujos principales.

Criterio de finalización: Las funcionalidades principales cuentan con pruebas automatizadas y estas se ejecutan correctamente.

#### Fase 8: Funcionalidades futuras
- Incorporar vocabulario.
- Incorporar listening.
- Incorporar speaking.
- Incorporar conversaciones.

### 4. Metodología de trabajo
- Desarrollar una funcionalidad a la vez.
- Comprender los conceptos antes de implementarlos.
- Crear pruebas para verificar el comportamiento.
- Utilizar Git para registrar los cambios.
- Documentar las decisiones técnicas importantes.
- Utilizar herramientas de IA como asistentes, sin depender de ellas para comprender el código.

### 5. Reglas del proyecto
1. No avanzar a una nueva funcionalidad sin verificar la anterior.
2. Evitar agregar dependencias innecesarias.
3. Mantener el código organizado y reutilizable.
4. Priorizar una primera version funcional antes de incorporar funcionalidades avanzadas.
5. Aprender y documentar los conceptos aplicados durante el desarrollo.

### 6. Estado Actual
Estado: Planificación.
Próximo objetivo: Completar la Fase 1 - Preparación del proyecto.

