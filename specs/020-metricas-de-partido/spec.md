# Spec 020 — Métricas de partido

Estado: implementada

## Contexto y objetivo
El simulador solo muestra victorias y puntos. Para analizar estrategias hacen falta métricas de proceso: cómo se mueven, cómo pelean, cómo controlan el jugg y si el pineo es táctico. Se eligen 9 métricas de las propuestas; el mapa de calor se descartó después por petición del usuario.

## Usuarios
Entrenadores y analistas que comparan estrategias y quieren datos, no solo el marcador.

## Historias de usuario
- HU-1. Como analista, quiero comparar dos estrategias por métricas además del resultado.
- HU-2. Como entrenador, quiero exportar los datos para analizarlos fuera.

## Requisitos funcionales
- RF-1 (10): DESCARTADO por el usuario: no se incluye mapa de calor.
- RF-2 (11): EL SISTEMA cuenta los duelos ganados y perdidos por arma.
- RF-3 (14): EL SISTEMA cuenta los pineos dados y recibidos por jugador.
- RF-4 (16): EL SISTEMA cuenta los pineos dobles producidos.
- RF-5 (18): EL SISTEMA acumula la posesión del jugg por equipo.
- RF-6 (22): EL SISTEMA cuenta las remadas y su desplazamiento total.
- RF-7 (25): EL SISTEMA calcula la duración media de los puntos.
- RF-8 (26): EL SISTEMA calcula los puntos por posesión de cada equipo.
- RF-9 (27): EL SISTEMA acumula el tiempo en superioridad numérica y los puntos marcados durante ella.
- RF-10 (28): EL SISTEMA calcula un índice de dominio territorial (tiempo en campo rival menos tiempo en campo propio).
- RF-11: EL SISTEMA agrega las métricas de todas las simulaciones de un lote.
- RF-12: EL SISTEMA muestra las métricas del lote en la interfaz.
- RF-13: EL SISTEMA permite exportar las métricas del lote a CSV.
- RF-14: LAS MÉTRICAS se reinician con cada nuevo lote, no con cada punto.

## Requisitos no funcionales
- RNF-1: Las métricas no alteran la simulación ni el determinismo.
- RNF-2: Calcular métricas no debe ralentizar visiblemente un lote de 300 partidos.
- RNF-3: Con la configuración por defecto, el motor mantiene su equilibrio validado.

## Casos límite
- Partido que termina por tiempo: el último punto no cuenta como punto marcado, pero el tiempo sí.
- Posesión compartida o jugg en el aire: no suma posesión a nadie.
- Superioridad numérica empatada: no suma ventana.
- Remada sin desplazamiento (bloqueada): cuenta la remada, no el desplazamiento.

## Fuera de alcance
- Extraer estas métricas de vídeos reales (se hará con la herramienta externa de análisis de vídeo).
- Gráficas por métrica (en esta versión solo tabla y CSV).

## Criterios de finalización
- Las 9 métricas aparecen tras un lote y coinciden con un cálculo manual de un partido de prueba.
- El CSV se descarga con una fila por métrica agregada.
- Sin métricas activas, la simulación es idéntica a la anterior.
