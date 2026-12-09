# Spec 013 — Pineo doble (2P)

Estado: implementada (retrospectiva)

## Contexto y objetivo
El doble pineo de los duales es una regla, pero existe otra situación táctica: un jugador mantiene el pineo de un rival mientras un compañero amenaza a otro caído cercano, listo para golpearlo en cuanto se levante. Esa coordinación da ventaja al equipo que la ejecuta.

## Usuarios
Entrenadores que quieren que sus equipos coordinen pineos y analistas que revisan el control de bajas.

## Historias de usuario
- HU-1. Como entrenador, quiero que mi equipo aproveche el momento de levantada de dos rivales.
- HU-2. Como rival, quiero decidir si ataco al que me amenaza, escapo o sigo con lo mío.

## Requisitos funcionales
- RF-1: EL SISTEMA detecta un pineo doble cuando un jugador amenaza a un caído cercano mientras un compañero suyo mantiene un pineo cerca.
- RF-2: EL SISTEMA no permite que dos jugadores pinen al mismo caído.
- RF-3: CUANDO el amenazado se levanta, EL SISTEMA da al amenazante un golpe de ventaja.
- RF-4: EL GOLPE DE VENTAJA reduce el bloqueo y aumenta el acierto.
- RF-5: AL LEVANTARSE, EL SISTEMA hace que el rival elija entre atacar al amenazante, escapar o seguir con otras tareas.
- RF-6: LA DECISIÓN depende del estilo del jugador y de la distancia.
- RF-7: EL SISTEMA muestra el pineo doble con un tether naranja y la etiqueta 2P.
- RF-8: EL SISTEMA marca con un anillo naranja a quien amenaza.

## Requisitos no funcionales
- RNF-1: El pineo doble no debe romper el determinismo.
- RNF-2: No debe producir bloqueos de jugadores caídos.

## Casos límite
- El amenazado se levanta fuera de alcance: la ventaja se pierde.
- El amenazante cae antes de la levantada: no hay ventaja.
- Dos amenazantes para el mismo caído: solo uno.

## Fuera de alcance
- El doble pineo reglamentario de los duales (ya cubierto en 002).

## Criterios de finalización
- Se observan pineos dobles en partido y la ventaja se aplica de forma verificable.
- La animación los distingue del pineo normal.
