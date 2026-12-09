# Spec 005 — Remada, persecución y lanzamiento del jugg

Estado: implementada (retrospectiva)

## Contexto y objetivo
Si el corredor cae o está lejos del jugg, el equipo no debe abandonarlo: otro jugador lo golpea para acercarlo (remar). Además, cuando el corredor rival lleva el jugg hay que perseguirlo sin abandonar la línea, y cuando el corredor propio está acorralado debe lanzar el jugg en vez de morir con él.

## Usuarios
Entrenadores y analistas que quieren un modelo de juego en equipo, no solo de duelos.

## Historias de usuario
- HU-1. Como entrenador, quiero que mi equipo siga moviendo el jugg aunque el corredor caiga.
- HU-2. Como analista, quiero ver quién persigue al portador rival y quién sigue pineando.

## Requisitos funcionales
- RF-1: CUANDO el corredor no puede ir a por el jugg, EL SISTEMA asigna un remador por equipo.
- RF-2: EL REMADOR se coloca detrás del jugg y lo golpea para desplazarlo.
- RF-3: EL SISTEMA muestra visualmente al remador asignado.
- RF-4: CUANDO el corredor rival lleva el jugg, EL SISTEMA asigna un solo perseguidor por equipo.
- RF-5: EL SISTEMA prefiere al kette como perseguidor por su alcance.
- RF-6: EL SISTEMA hace que el resto del equipo siga combatiendo y pineando.
- RF-7: CUANDO el corredor lleva el jugg y está acorralado, EL SISTEMA lo lanza.
- RF-8: EL LANZAMIENTO prioriza un compañero vivo que pueda pinear, luego un compañero vivo, luego uno a punto de levantarse y, si no, el campo rival lo más lejos posible.
- RF-9: EL SISTEMA evita lanzar si el corredor rival puede interceptar la trayectoria o la caída.
- RF-10: SOLO un corredor puede atrapar el jugg en el aire.

## Requisitos no funcionales
- RNF-1: La asignación de remador y perseguidor no debe producir bloqueos.
- RNF-2: La remada debe ser visible en la reproducción animada.

## Casos límite
- No hay remador libre: el jugg se queda quieto hasta que alguien pueda.
- Lanzamiento sin compañero válido: se lanza al campo rival.

## Fuera de alcance
- Variabilidad del desplazamiento de la remada (llega después).
- Riesgo de remar con un rival cerca (llega después).

## Criterios de finalización
- Con el corredor caído, el jugg se mueve hacia la base rival.
- El portador rival es perseguido por un solo jugador.
- El corredor lanza en vez de morir acorralado.
