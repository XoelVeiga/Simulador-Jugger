# Spec 026 — Comparador A/B de experimentos

Estado: implementada
## Contexto y objetivo
El historial guarda experimentos, pero compararlos obliga a mirar filas sueltas. El comparador A/B pone dos experimentos lado a lado para ver diferencias de victorias, puntos y métricas.

## Usuarios
Analistas que comparan dos estrategias o dos configuraciones.

## Historias de usuario
- HU-1. Como analista, quiero elegir dos experimentos del historial y ver la diferencia directamente.
- HU-2. Como entrenador, quiero saber qué configuración gana y por qué.

## Requisitos funcionales
- RF-1: EL SISTEMA permite elegir dos experimentos del historial (A y B).
- RF-2: EL SISTEMA muestra lado a lado: partidos, victorias, porcentaje e intervalo, puntos medios y ganador.
- RF-3: EL SISTEMA muestra la diferencia de las métricas principales: posesión, puntos por posesión, duración del punto, pineos dobles, remadas y dominio territorial.
- RF-4: EL SISTEMA indica qué experimento tiene mejor porcentaje de victorias.
- RF-5: SI no hay al menos dos experimentos, EL SISTEMA avisa.
- RF-6: EL COMPARADOR usa los datos ya calculados, sin volver a simular.

## Requisitos no funcionales
- RNF-1: La comparación se actualiza al elegir cualquiera de los dos experimentos.
- RNF-2: La tabla es legible en el panel lateral y en pantallas estrechas.
- RNF-3: No altera el historial ni el último lote.

## Casos límite
- Mismo experimento en A y B: la diferencia es cero y se indica.
- Experimentos con distinto número de partidas: los porcentajes son comparables; los totales no.
- Experimentos con distinta duración: se advierte de que no son directamente comparables.

## Fuera de alcance
- Significación estadística entre dos proporciones.
- Comparación de más de dos experimentos a la vez.

## Criterios de finalización
- Se eligen dos experimentos y aparece una tabla comparativa completa.
- La diferencia de victorias y métricas se calcula correctamente.
- El comparador no modifica el historial.
