# Plan 037

- `jugger_simulador_v3.html`, motor:
  - `fallbackObjective(p)`: devuelve el repliegue o `null` (RF-1, RF-4, RF-5, RF-6).
  - `fallbackMove(p,o,dt)`: retroceso según la urgencia (RF-2).
  - `objective` y `step` los consultan; `step` antes del remador y del pineo (RF-3, RF-5).
- Interfaz: etiqueta en `describeObjective` (RF-7).
- Tests en `tests/engine.test.js`.

Decisión: movimiento propio en vez de `combatMove`, porque este se acerca cuando el rival
está lejos y el repliegue no debe avanzar (alternativa descartada).
