# CLAUDE.md — Simulador de Estrategias de Jugger

Simulador visual de Jugger en HTML, CSS y JavaScript puros, para comparar estrategias.
Interfaz y documentación en español.

> **Regla de este archivo**: mantenlo corto, **máximo 200 líneas**. Aquí solo va lo
> imprescindible y los punteros; el detalle vive en `AGENTS.md`, `docs/` y `specs/`.
> Si al editarlo se supera el límite, resume o mueve contenido antes de añadir más.

## Lee antes de empezar

- `MEMORY.md` — estado actual, decisiones y errores a evitar.
- `docs/constitution.md` — principios innegociables.
- La spec activa en `specs/NNN-nombre/spec.md`.
- `README.md` — reglas del juego y validaciones, antes de tocar el motor.
- Reglas completas de trabajo: @AGENTS.md

## Lo esencial

- La spec manda: nada fuera de la spec activa; si falta una decisión, pregunta.
- Versión activa: `jugger_simulador_v3.html`. No toques v1 ni v2 salvo que se pida.
- Tiene que abrirse con doble clic (`file://`): sin frameworks, build, módulos ES ni `fetch`
  a archivos locales.
- El motor no toca el DOM, y la misma semilla y configuración dan el mismo partido.

## Comandos

- Tests: `node --test` (desde la raíz; no hay npm ni build).
- Probar la interfaz: abrir `jugger_simulador_v3.html` en el navegador.

## Al terminar una tarea

- Valida la sintaxis de los bloques `<script>` y pasa los tests.
- Actualiza `MEMORY.md` (máx. ~50 líneas).
- Resume qué has cambiado y qué decisiones debe revisar el usuario.
