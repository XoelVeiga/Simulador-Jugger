# Spec 025 — Marcadores de eventos en la timeline

Estado: implementada
## Contexto y objetivo
La timeline permite moverse por el partido, pero no dice dónde ocurrió lo interesante. Se añaden marcas de puntos, pineos, luchas de corredores, remadas, faltas y jugg de oro para saltar a la jugada relevante.

## Usuarios
Analistas que revisan partidos y entrenadores que explican jugadas concretas.

## Historias de usuario
- HU-1. Como analista, quiero saltar al momento exacto de un punto o un pineo.
- HU-2. Como entrenador, quiero ver de un vistazo la densidad de eventos del partido.

## Requisitos funcionales
- RF-1: EL MOTOR registra eventos con tiempo, tipo, equipo y posición: punto, derribo, pineo, pineo doble, remada, lucha, falta y jugg de oro.
- RF-2: EL SISTEMA dibuja una franja de marcadores sobre la barra de la timeline.
- RF-3: CADA tipo de evento tiene un color identificable.
- RF-4: AL hacer clic en un marcador, EL SISTEMA salta a ese instante del partido.
- RF-5: EL SISTEMA permite filtrar los tipos de evento visibles.
- RF-6: LOS MARCADORES se recalculan al retroceder o reiniciar el partido.
- RF-7: EL registro de eventos no altera el determinismo.

## Requisitos no funcionales
- RNF-1: La franja se dibuja en un canvas y se adapta al ancho del panel.
- RNF-2: Un partido con cientos de remadas no debe degradar la animación.
- RNF-3: Los eventos se guardan en memoria; no se persisten.

## Casos límite
- Dos eventos en el mismo instante: se dibujan solapados y el clic salta a ese instante.
- Partido sin eventos (recién empezado): la franja queda vacía.
- Evento más allá de la duración: no se dibuja.

## Fuera de alcance
- Reproducción automática de solo los eventos.
- Exportar la lista de eventos.

## Criterios de finalización
- La timeline muestra marcas de al menos puntos, pineos, luchas y remadas.
- Hacer clic en una marca mueve el partido a ese tiempo.
- Los filtros ocultan y muestran tipos sin afectar al partido.
