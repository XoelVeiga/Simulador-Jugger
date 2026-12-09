# Spec 019 — Flanqueo y orientación

Estado: implementada

## Contexto y objetivo
Todos los golpes valían igual independientemente de por dónde llegaran. En el Jugger real, atacar por la espalda o por el lado ciego es mucho más eficaz: el rival no ve venir el golpe ni puede bloquearlo. Además, quien se arrincona contra la banda se expone a que le rodeen: los rivales pueden mantener el flanqueo o aprovechar para un 2v1.

## Usuarios
Entrenadores que quieren que sus jugadores se coloquen bien, y analistas que revisan por qué se pierde un duelo.

## Historias de usuario
- HU-1. Como atacante, quiero rodear al rival para golpearle por la espalda.
- HU-2. Como defensor, quiero girarme para encarar la amenaza.
- HU-3. Como entrenador, quiero que un 2v1 bien colocado valga más que dos ataques frontales.

## Requisitos funcionales
- RF-1: EL SISTEMA da a cada jugador una orientación (hacia dónde mira).
- RF-2: EL JUGADOR gira hacia su amenaza más cercana con una velocidad de giro limitada.
- RF-3: SI no hay amenaza cerca, ENTONCES mira hacia la base rival o hacia donde se mueve.
- RF-4: EL SISTEMA calcula el flanqueo según el ángulo entre la orientación del defensor y la posición del atacante: 0 de frente, 1 por la espalda.
- RF-5: CUANDO mayor es el flanqueo, MÁS reduce el bloqueo del defensor.
- RF-6: CUANDO mayor es el flanqueo, MÁS aumenta el acierto del atacante.
- RF-7: SI el atacante golpea por la espalda (flanqueo alto), ENTONCES EL SISTEMA garantiza un acierto prácticamente total.
- RF-8: EL ATACANTE orbita hacia el lado ciego cuando el rival lo está encarando.
- RF-9: EL SISTEMA no cambia el flanqueo en un 1v1 donde ambos se encaran.
- RF-10: CON dos atacantes, el defensor solo puede encarar a uno: el otro recibe ventaja de flanqueo (2v1).
- RF-11: EL SISTEMA muestra la orientación de cada jugador en la animación.
- RF-12: CUANDO se resuelve un duelo, EL SISTEMA muestra un texto flotante durante 3 piedras: «gana» con el color del equipo ganador o «dobles» si caen los dos.

## Requisitos no funcionales
- RNF-1: La equidad con equipos idénticos se mantiene en el rango validado.
- RNF-2: La calibración del kette 1v1 (~76 % / ~66 %) no debe degradarse.

## Casos límite
- Dos rivales exactamente opuestos: el defensor elige uno y el otro obtiene flanqueo.
- Jugador contra la banda: no puede retroceder; el flanqueo sigue aplicándose.
- Golpe lateral: la ventaja es intermedia, no máxima.
- Jugador caído: no tiene orientación relevante.

## Fuera de alcance
- Modelar el campo de visión con conos de visión y oclusión.
- Penalizaciones por golpear a un rival que no mira.

## Criterios de finalización
- Se observa una ventaja clara al atacar por detrás.
- El 2v1 rinde más que antes del cambio.
- La matriz de armas y la equidad no se rompen.
