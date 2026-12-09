# MEMORY.md

## Estado
- v3 activa y funcional: `jugger_simulador_v3.html` (motor + interfaz + Canvas en un archivo).
  v1/v2 conservadas como referencia. Python de consola como alternativa.
- Specs 001-036 implementadas. Suite `tests/` ejecutable con `node --test` (11 tests en verde).
- Combate/kiting: cadena vulnerable al cuerpo a cuerpo; golpe al borde del alcance con
  probabilidad reducida. Kette gana ~76 % de 1v1 contra rival normal y ~64 % contra antiquete.
- Armas: matriz 29-71 %; duales marginales de forma individual. Estilos ~39-61 %.
  Equidad con equipos idénticos ~52/48.
- Roles armados: zonear, antiquete, escolta_kette, escolta_antikette, líbero.
  Corredor: solo `correr` y `apoyar`. Kette: solo `zonear` o `matar` (matar = rival de
  su línea, luego prioridad de pineo, pero para derribar). Zonear cubre 3 rivales en
  carril interior y 1 en exterior: en exterior conviene matar.
- Pineo tardío (≤3), un pinador por caído, tether ámbar + PIN; pineo doble naranja + 2P.
  El perseguidor asignado no suelta al corredor rival que lleva el jugg (manda sobre rol y distancia).
- Remada variable (0,4-8 m) con flecha y riesgo por estilo; riesgos de salida 5 piedras.
  Sin corredor propio, el remador orienta el jugg hacia un pineo y se planta a pinear.
- Carriles espejados; velocidades globales e individuales; expertise 7 niveles.
  Cada punto arranca en el borde del campo, repartidos por carriles.
- Timeline: pausa, ±5 s, barra, retroceso re-simulando y marcadores de eventos filtrables.
  El partido visual se reinicia solo al cambiar parámetros (equipos, reglas, semilla).
- Lucha de corredores (5.8): robos, aturdimiento 1 piedra y faltas (graves = abajo).
- Salida del campo con margen (fuera >0,8 s = 5 piedras; el jugg también puede salir);
  flanqueo por orientación; 2v1 favorecido.
- Métricas: duelos, pineos, posesión, remadas, punto medio, puntos/posesión, superioridad,
  territorio y faltas de arma; CSV agregado, CSV por partido y JSON del lote.
- Análisis: IC Wilson 95 %, comparador A/B, barrido de parámetros, torneo round-robin,
  importación de análisis de vídeo y selección de jugador en el campo.
- Escenarios en localStorage con export/import JSON y copia de equipo; Jugg de Oro
  configurable; reserva opcional (6.º jugador) por falta grave.
- v3.1: lotes troceados con progreso/cancelación; historial persistente (40) con export/borrado;
  semilla editable y reproducible; validación de configs/presets; IC de la diferencia en A/B
  (se refresca solo tras cada lote); PNG de campo/gráficas; atajos, aria y glosario.
- Rediseño visual v3.1: tema «cancha nocturna» (verde césped oscuro, tiza, oro del jugg),
  tipografía DIN (Bahnschrift) para títulos y marcadores, jerarquía de radios 18/12/9.

## Decisiones
- Un solo HTML estático, sin frameworks ni build, para abrirse con doble clic (`file://`).
- Determinismo por semilla: imprescindible para timeline y tests reproducibles.
- Distancia ideal de combate independiente de la actitud del rol.
- El corredor se mueve siempre; nunca se queda quieto.
- `swing` es cooldown en segundos: más alto = más lento.
- La kette no pinea ni rema bien: domina el duelo, no el partido.
- Tests cargan el primer `<script>` con `vm` y usan `node:test` (sin npm).
- Faltas de arma con probabilidad baja para no romper la calibración del kette.
- La reserva copia el carril del sancionado y no puede duplicar un kette activo.
- Los dos equipos arrancan con la misma configuración por defecto (`DEFAULT2=clone(DEFAULT1)`),
  para comparar cambios de un solo lado.

## Errores a evitar
- No usar `p.role==='corredor'`: el corredor se identifica con `p.runner`.
- No calibrar con N=30: ruido ±8-15 %. Usar N≥60 por arma.
- No tocar v1/v2 salvo que se pida.
- No añadir dependencias ni módulos ES; todo desde `file://`.
- Cuidado con el signo del desplazamiento radial en `combatMove`.
- El pineo temprano desperdicia el tiempo de pin.
- No procesar jugadores en estado `bench` (reservas) como activos.

## Verificación
- Sintaxis de los 3 bloques `<script>`: `new Function(bloque)` en Node.
- Suite del motor: `node --test` desde la raíz del proyecto.
- Arnés headless: cargar el primer bloque con `vm`, luego
  `vm.runInContext('globalThis.Match=Match;', ctx)`.
- Partido por defecto, equidad, kette, matriz de armas/estilos, corredor, pineo y remada.
  Ningún partido debe quedarse sin terminar.
