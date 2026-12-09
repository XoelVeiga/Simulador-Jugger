# AGENTS.md — Simulador de Estrategias de Jugger

Simulador visual de Jugger (reglamento español 7.0) para comparar estrategias y
estilos de juego. Textos de la interfaz en español. Es una herramienta de análisis:
debe poder abrirse con doble clic y funcionar sin servidor.

## Stack y estructura

- HTML, CSS y JavaScript puros: sin frameworks, librerías, npm, bundler ni build.
- `jugger_simulador_v3.html` es la versión activa: todo en un solo archivo (motor +
  interfaz + Canvas). `jugger_simulador_v2.html` y `jugger_simulador.html` se conservan
  como referencia histórica: no los toques salvo que se pida.
- `simulador_jugger.py` es una alternativa de consola en Python (por equipo, no por
  jugador).
- `Reglamento 7-0.pdf` es la referencia de reglas.
- Los arneses de prueba viven fuera del proyecto (Temp de opencode) y se ejecutan con
  Node + `vm`: son solo para desarrollo, no forman parte de la app.
- Debe funcionar abriendo el HTML con doble clic (`file://`): nada de módulos ES,
  `fetch` a archivos locales ni nada que requiera servidor.

## Modelo del motor (fácil equivocarse)

- Campo de 40 × 20 m; 1 piedra = 1,5 s. Partido de 5 a 15 min.
- Penalización: 5 piedras (8 si te derriba el kette).
- Pineo: inmoviliza a un caído; el kette no puede pinear; los duales pueden pinear a 2.
  Un mismo caído no puede ser pineado por dos jugadores a la vez.
- Se pinea cuando el rival va a levantarse (3 piedras o menos), no nada más derribar.
- Solo el corredor coge, lleva y lanza el jugg, y solo él marca. El resto lo mueve
  golpeándolo (remar).
- Los carriles se ven desde cada equipo: el L1 del equipo 2 es el de abajo.
- El corredor nunca se queda parado en la base: siempre persigue, acompaña o patrulla.
- Un partido es determinista para la misma semilla y configuración (necesario para la
  timeline).
- Velocidades en picos: corredores 22-27 km/h, armados 16-21 km/h; regulables.
- Se puede salir del campo (margen exterior): fuera más de 0,8 s = 5 piedras.
- Lucha de corredores: robos de jugg, aturdimiento de una piedra y faltas.
- Expertise de arma de 7 niveles (competente por defecto) y velocidad individual opcional.
- Flanqueo: la orientación importa; golpear por la espalda apenas se puede bloquear.

## Convenciones

- Textos de la interfaz en español.
- Código simple, nombres descriptivos y comentarios solo donde aporten.
- Cambios pequeños y enfocados; no reescribas lo que ya funciona.
- Mantén la estética existente (tema oscuro, paneles, Canvas).

## Forma de trabajar

- Haz solo lo que se pide: no añadas funcionalidades por tu cuenta.
- Antes de tocar el motor, revisa `README.md` para conocer reglas y validaciones.
- Al terminar, resume qué has cambiado y cualquier decisión que deba revisar el usuario.

## Specs (SDD)

- Constitución del proyecto: `docs/constitution.md`.
- Cada **característica nueva** vive en `specs/NNN-nombre/` y sigue el flujo spec → clarificación → plan → tareas → implementación → validación.
- Las **adaptaciones** o retoques sobre algo existente no abren spec nueva salvo que cambien el QUÉ de forma sustancial.
- Las specs 001-014 son retrospectivas: documentan lo ya hecho en orden cronológico (001 = v1).

## Memoria

- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones
  tomadas.
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su
  porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo a `AGENTS.md`.
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Comandos

- Validar sintaxis de los bloques `<script>` del HTML:
  `node -e "…new Function(bloque)…"` (ver `MEMORY.md`).
- Arneses headless: `node <script>.js` con `vm.runInContext` cargando el primer bloque.
- No hay npm ni build.

## Límites

- ✅ Siempre: mantener los textos en español y actualizar `MEMORY.md` al terminar.
- ✅ Siempre: validar la sintaxis de todos los bloques de script tras editar el HTML.
- ⚠️ Pregunta antes: crear archivos nuevos, añadir dependencias o cambiar reglas del juego.
- 🚫 Nunca: añadir frameworks, pasos de build o tocar las versiones v1/v2 sin pedirlo.

## Verificación

- Tras cada cambio: validar los 3 bloques `<script>` con `new Function`.
- Probar el motor con un arnés de Node (`vm`): partido por defecto, equidad con equipos
  idénticos, duelos y comportamientos concretos.
- Si el cambio afecta a la interfaz, abrir el HTML en el navegador (`file://`) y probar
  visualmente: configuración, animación, timeline y leyenda.
