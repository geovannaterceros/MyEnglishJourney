# MyEnglishJourney

### My personal English learning journey

**1. Descripcion del projecto**

MyStudyEnglish es una aplicación web desarrollada con React que tiene como objetivo apoyar el aprendizaje del idioma inglés mediante lecciones estructuradas, ejercicios interactivos y seguimiento del progreso.

La aplicación busca facilitar el aprendizaje de gramática inglesa mediante explicaciones claras, ejemplos traducidos al español, ejercicios progresivos y retroalimentación sobre los errores.

El proyecto también servirá como práctica de desarrollo frontend, arquitectura de software y testing automatizado.

**2. Objetivos**
- Aprender gramatica inglesa de forma progresiva.
- Comprender las estructuras mediante explicaciones y ejemplos.
- Practicar con ejercios interactivos.
- Identificar y corregir errores.
- Registrar los días de estudio y el avance personal.
- Incorporar pruebas automatizadas para verificar el funcionamiento de la aplicación.
- Practicar listening y speaking en futuras versiones.

**3. Funcionalidades principales**
##### Primera versión (MVP)

- Panel principal de aprendizaje.
- Curso de fundamentos de inglés.
- Lecciones de gramática.
- Ejemplos en ingles.
- Ejercicios interactivos.
- Corrección y explicación de respuestas.
- Explicación de respuestas incorrectas.
- Registro del progreso mediante almacenamiento local.

##### Funcionalidades futuras

- Vocabulario y expresiones cotidianas.
- Listening y comprension auditiva.
- Speaking y pronunciacion.
- Conversiones en inglés.
- Repaso personalizado según los errores.
- Integración de herramientas de inteligencia artificial.

**4. Estructura de las lecciones**

Cada lección tendrá las siguientes etapas:

1. Objetivo de aprendizaje.
2. Explicacion de la gramática.
3. Ejemplos con traducción.
4. Ejercicios guiados.
5. Ejercicios individuales.
6. Aplicación práctica.
7. Evaluación y registro de resultados.

**5. Temas de aprendizaje**

- Fundamentos del ingles.
- Presente simple y continuo.
- Pasado simple.
- Futuro.
- Construcción de preguntas.
- Negaciones y respuestas.
- Vocabulario cotidiano.
- Listening y speaking.

**6. Arquitectura frontend**

Se utilizará una arquitectura basada en funcionalidades (Feature-Based Architecture) para organizar el código según las responsabilidades de cada módulo.

Estructura propuesta (`frontend/src/`):

```
src/
├── app/                    # Configuración global: App, rutas, providers
├── assets/                 # Imágenes e íconos (se crea cuando haga falta)
├── test/                   # Configuración de Vitest (setup.js)
├── components/
│   ├── ui/                 # Componentes reutilizables sin lógica de dominio
│   └── layout/             # Header, navegación, estructura de pantalla
├── features/
│   ├── dashboard/          # Bienvenida, objetivo diario, resumen de avance
│   ├── lessons/            # Lecciones, explicaciones, ejemplos y sus datos
│   ├── exercises/          # Ejercicios, validación y puntuación
│   └── progress/           # Resultados, tiempo de estudio, LocalStorage
│       (cada feature: components/, data/, hooks/, utils/, services/, index.js)
├── pages/                  # Una página por ruta; componen features y layout
├── services/               # Acceso a recursos compartidos (LocalStorage, API)
├── hooks/                  # Hooks genéricos reutilizables
├── utils/                  # Funciones puras compartidas
├── styles/                 # Estilos y variables globales
└── main.jsx                # Punto de entrada
```

Reglas de dependencia:

- Las features no se importan entre sí directamente.
- `components/` y `services/` no importan de `features/`.
- `pages/` y `app/` pueden importar de cualquier capa.

Esta estructura podrá evolucionar conforme se incorporen nuevas funcionalidades.

**7. Tecnologías**

#### Fronted
- React
- HTML5
- CSS3 (CSS Modules + variables CSS globales)
- JavaScript
- LocalStorage
- React Router

#### Almcenamiento
- Localstorage

#### Testing
- Vitest
- React Testing Library
- Playwright(pruebas E2E)

#### Herramientas de desarrollo
- Visual Studio Code
- Git y GitHub
- Herramientas de inteligencia artificial como asistentes de desarrollo.

Las tecnologías adicionales se incorporarán conforme avance el proyecto.

**8. Metodología de desarrollo**

El proyecto se desarrollará de manera incremental: 

1. Diseño de la arquitectura.
2. Implementación de funcionalidades pequeñas.
3. Desarrollo de pruebas automatizadas.
4. Corrección y validación.
5. Integración de funcionalidades.

Se utilizán herramientas de inteligencia artificial como asistentes durante la planificación, desarrollo y aprendizaje.

**9. Estado del proyecto**

En planificación y diseño.



