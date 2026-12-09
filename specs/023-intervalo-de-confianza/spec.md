# Spec 023 — Intervalo de confianza del porcentaje de victorias

Estado: implementada
## Contexto y objetivo
Con 30 partidos, un 55-45 puede ser simple ruido. Mostrar solo el porcentaje invita a sacar conclusiones falsas. Se añade un intervalo de confianza de Wilson al 95 %, adecuado para proporciones con muestras pequeñas.

## Usuarios
Entrenadores y analistas que comparan estrategias y necesitan saber si una diferencia es real.

## Historias de usuario
- HU-1. Como analista, quiero saber si la diferencia entre dos estrategias supera el ruido.
- HU-2. Como entrenador, quiero una lectura rápida del margen de error.

## Requisitos funcionales
- RF-1: EL SISTEMA calcula el intervalo de Wilson al 95 % para el porcentaje de victorias de cada equipo.
- RF-2: EL SISTEMA muestra el porcentaje y su intervalo junto a las victorias del lote.
- RF-3: EL SISTEMA muestra también el intervalo en el historial de experimentos.
- RF-4: SI no hay partidos, EL SISTEMA no muestra intervalo.
- RF-5: EL intervalo se calcula sobre victorias, no sobre empates.

## Requisitos no funcionales
- RNF-1: El cálculo no altera el resultado del lote.
- RNF-2: La representación es legible en una línea y no rompe el diseño.
- RNF-3: Funciona con cualquier número de partidos entre 1 y 300.

## Casos límite
- 0 victorias o 100 % de victorias: el intervalo no debe salir de [0, 100].
- Un solo partido: el intervalo será muy ancho; se muestra igualmente.
- Todos los partidos empatados: el intervalo de victorias es 0-0 y se indica aparte.

## Fuera de alcance
- Test estadístico formal entre dos proporciones (se puede añadir después).
- Intervalos para el resto de métricas.

## Criterios de finalización
- El porcentaje de victorias se acompaña de su intervalo de Wilson al 95 %.
- Con 30 partidos y 18 victorias el intervalo mostrado coincide con el cálculo manual.
- El historial conserva el intervalo de cada experimento.
