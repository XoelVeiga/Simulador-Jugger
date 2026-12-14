# MEMORY.md

## Estado
- v3 activa y funcional: `jugger_simulador_v3.html` (motor + interfaz + Canvas en un archivo).
  v1/v2 conservadas como referencia. Python de consola como alternativa.
- Specs 001-037 implementadas. Suite `tests/` ejecutable con `node --test` (27 tests en verde).
- Combate/kiting: cadena vulnerable al cuerpo a cuerpo; golpe al borde del alcance con
  probabilidad reducida. Kette 1v1: 73,6 % normal y 62 % contra antiquete (referencia 76/64).
- Armas (una posición cambiada): kette 96 %, Q-tip/mandoble/stab 47-49 %, duales/escudo ~30 %.
  Estilos 32-62 % (apoyo el mejor, presión el peor). Equidad ~50/50. Método en README.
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
- Repliegue (037, del usuario): inferioridad de equipo o local, kiteando hasta la base.
  Cuentan solo armados. Se queda 0,1 m fuera del golpe (arma + 0,55 + 0,1) y reacciona al
  momento; en duelo 80 % de velocidad. Medido contra no replegarse: 53 % / 73 % / 53 % según
  armas (antes 41 / 59 / 19). El usuario espera +10-15: solo se cumple sin kette.
- Los dos ajustes solo funcionan juntos (por separado ~43 %).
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
- Un solo umbral para entrar y salir de un estado hace temblar (órbita, patrulla): usar
  histéresis o zona muerta. Medir vaivén (inversiones de dirección entre pasos).
- Verlo en navegador: `playwright-cli` bloquea `file://`; servir una copia con
  `python -m http.server --bind 127.0.0.1`.
- No usar `p.role==='corredor'`: el corredor se identifica con `p.runner`.
- No calibrar con N=30: ruido ±8-15 %. Usar N≥60 por arma.
- No tocar v1/v2 salvo que se pida.
- No añadir dependencias ni módulos ES; todo desde `file://`.
- Cuidado con el signo del desplazamiento radial en `combatMove`.
- El pineo temprano desperdicia el tiempo de pin.
- No procesar jugadores en estado `bench` (reservas) como activos.

## Pendiente
- `makeRng` con semillas consecutivas da casi el mismo primer número (velocidad del corredor
  del Eq1): medir equidad con semillas separadas (45-54 % así). No cambiarlo sin decidirlo:
  altera los partidos de las semillas guardadas.
- Atraer a propósito la atención del rival (idea del usuario) no está modelado.
- `.opencode/commands/feature.md` menciona `@1Especification.md`, que no existe.

## Registro de cambios
- 2026-12-14: nadie supera su velocidad máxima en combate; el remador de fuera vuelve a entrar.
- 2026-12-14: corregidos los temblores de órbita en combate y patrulla del corredor.
- 2026-12-14: repliegue contado desde el golpe rival y con reacción inmediata.
- 2026-12-14: repliegue en inferioridad (spec 037).
- 2026-12-14: organización como JuggerForge: `CLAUDE.md` nuevo, flujo SDD dentro de
  `AGENTS.md` y fuera `.agents/` (las skills generales son las globales del usuario).
