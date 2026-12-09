# Spec 009 — Pineo táctico y visual

Estado: implementada (retrospectiva)

## Contexto y objetivo
En v2 se pinea nada más derribar, desperdiciando el tiempo de pin mientras la cuenta del rival sigue bajando. La teoría dice que se pinea cuando el rival va a levantarse, para usar ese tiempo en otras cosas. Además el pineo no se distinguía visualmente.

## Usuarios
Analistas que revisan el campo y entrenadores que quieren un modelo de control de bajas.

## Historias de usuario
- HU-1. Como analista, quiero ver quién pinea a quién en la animación.
- HU-2. Como entrenador, quiero que mis jugadores aprovechen el tiempo antes de pinear.

## Requisitos funcionales
- RF-1: EL SISTEMA solo inicia el pineo cuando al caído le quedan 3 piedras o menos (o ya está en pie esperando).
- RF-2: EL SISTEMA asigna el pineo a un único jugador por caído.
- RF-3: EL SISTEMA ordena a quién pinear por letalidad y distancia.
- RF-4: EL SISTEMA mantiene el kette sin poder pinear y a los duales con doble pineo.
- RF-5: EL SISTEMA muestra el caído pineado en ámbar con la etiqueta PIN.
- RF-6: EL SISTEMA dibuja un tether discontinuo entre el pinador y el pineado.
- RF-7: CUANDO un caído está a punto de levantarse, EL SISTEMA hace que los pinadores disponibles se le acerquen.

## Requisitos no funcionales
- RNF-1: El pineo no debe prolongar un partido indefinidamente.
- RNF-2: La visualización no debe ralentizar la animación.

## Casos límite
- Dos pinadores disponibles para el mismo caído: solo uno lo pinea.
- Caído con tiempo de pineo agotado: no puede volver a ser pineado en esa caída.

## Fuera de alcance
- Pineo doble (llega en 013).

## Criterios de finalización
- Los pineos empiezan con penalización 2-3, no al derribar.
- La animación muestra PIN y el tether.
