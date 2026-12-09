# Spec 022 — Exportación de resultados por partido

Estado: implementada
## Contexto y objetivo
El CSV actual solo resume el lote. Para analizar distribuciones, rachas o correlaciones hace falta una fila por partido, y un JSON completo que conserve la configuración y las métricas de cada simulación.

## Usuarios
Analistas que llevan los datos a una hoja de cálculo o a un cuaderno de análisis.

## Historias de usuario
- HU-1. Como analista, quiero una fila por partido para estudiar la dispersión y no solo la media.
- HU-2. Como investigador, quiero un JSON con configuración, resultado y métricas de cada partido para reproducirlo.

## Requisitos funcionales
- RF-1: EL SISTEMA conserva el resumen de cada partido del último lote (semilla, marcador, ganador, tiempo y métricas).
- RF-2: EL SISTEMA permite exportar un CSV con una fila por partido.
- RF-3: EL SISTEMA permite exportar un JSON con la configuración de ambos equipos, las opciones, el agregado y los partidos.
- RF-4: EL CSV incluye al menos: índice, semilla, puntos de cada equipo, ganador, duración, posesión, puntos por posesión, duración media del punto, pineos dobles, remadas y dominio territorial.
- RF-5: EL JSON incluye las versiones y la fecha de generación.
- RF-6: LA exportación no altera el lote ni vuelve a simular.

## Requisitos no funcionales
- RNF-1: Los archivos se descargan con `Blob` y funcionan desde `file://`.
- RNF-2: Un lote de 300 partidos no debe generar un archivo inmanejable (se guarda solo el resumen).
- RNF-3: Los nombres de archivo indican lote y fecha.

## Casos límite
- Sin lote ejecutado: la exportación avisa y no descarga nada.
- Partidos empatados: el ganador se escribe como `empate`.
- Decimales: se usa coma o punto de forma consistente con el CSV existente (punto).

## Fuera de alcance
- Exportar la telemetría paso a paso de cada jugador.
- Subida automática a la nube.

## Criterios de finalización
- Tras un lote, se descargan `jugger_partidos.csv` y `jugger_lote.json`.
- El CSV tiene exactamente una fila por partido más la cabecera.
- El JSON se puede volver a leer y contiene todos los partidos del lote.
