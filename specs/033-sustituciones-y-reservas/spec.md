# Spec 033 — Sustituciones y reservas

Estado: implementada
## Contexto y objetivo
Los equipos reales llevan suplentes. Hoy la plantilla es fija de cinco. Se añade una reserva opcional por equipo que entra cuando un titular debe empezar abajo por falta grave.

## Usuarios
Entrenadores que quieren modelar plantillas reales y analistas que estudian el coste de las sanciones.

## Historias de usuario
- HU-1. Como entrenador, quiero añadir una reserva a mi equipo.
- HU-2. Como analista, quiero ver cómo una sanción grave obliga a usar la reserva.

## Requisitos funcionales
- RF-1: EL SISTEMA permite añadir una reserva opcional por equipo (sexto jugador).
- RF-2: LA RESERVA no juega mientras los cinco titulares estén disponibles.
- RF-3: CUANDO un titular debe empezar abajo el siguiente punto por falta grave, LA RESERVA ocupa su lugar y carril.
- RF-4: EL TITULAR sancionado descansa ese punto y vuelve a estar disponible después.
- RF-5: LA RESERVA puede ser cualquier arma de campo, incluida la kette, respetando el máximo de una kette por equipo.
- RF-6: EL SISTEMA muestra la reserva en la configuración y en el campo cuando entra.
- RF-7: LAS métricas de la reserva se acumulan a su equipo.
- RF-8: SIN reserva, EL SISTEMA mantiene el comportamiento actual (el sancionado empieza abajo).

## Requisitos no funcionales
- RNF-1: La reserva no altera el equilibrio cuando no se usa.
- RNF-2: El determinismo se mantiene.
- RNF-3: La plantilla sigue limitada a 5 jugadores en campo.

## Casos límite
- Dos titulares sancionados a la vez: solo hay una reserva; el otro empieza abajo.
- La reserva también comete falta grave: descansa el siguiente punto y vuelve el titular.
- Reserva con carril copiado del titular: se coloca en el mismo carril.
- El titular vuelve cuando la reserva descansa o al final del punto.

## Fuera de alcance
- Rotaciones tácticas voluntarias.
- Lesiones o fatiga.
- Más de una reserva por equipo.

## Criterios de finalización
- Se puede añadir y quitar una reserva por equipo.
- Una falta grave de un titular hace entrar a la reserva en su carril.
- Sin sanciones, la reserva no altera el partido.
