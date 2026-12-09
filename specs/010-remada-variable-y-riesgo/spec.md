# Spec 010 — Remada variable y riesgo al remar

Estado: implementada (retrospectiva)

## Contexto y objetivo
La remada movía el jugg una distancia fija y siempre hacia delante. En la realidad el golpe es muy variable: a veces apenas lo mueve y a veces lo manda lejos, hacia un lado o incluso hacia atrás. Además, remar con un rival encima expone al remador.

## Usuarios
Analistas que quieren ver un juego de jugg más realista y entrenadores que deciden cuándo remar.

## Historias de usuario
- HU-1. Como analista, quiero ver la dirección e intensidad aproximada de cada remada.
- HU-2. Como entrenador, quiero que mis jugadores no remen si hay un rival pegado, salvo los agresivos.

## Requisitos funcionales
- RF-1: CUANDO un jugador rema, EL SISTEMA desplaza el jugg una magnitud aleatoria entre un toque mínimo y varios metros.
- RF-2: LA DIRECCIÓN de la remada es mayoritariamente hacia delante, con casos laterales y alguno hacia atrás.
- RF-3: EL SISTEMA muestra una flecha con el último desplazamiento del jugg.
- RF-4: SI un rival no corredor está muy cerca del remador, ENTONCES EL SISTEMA reduce la probabilidad de remar.
- RF-5: LA PROBABILIDAD de arriesgarse depende del estilo: agresivo y presión arriesgan más; defensivo y apoyo, menos.
- RF-6: LA REMADA se sesga hacia un pineo cercano si existe, para pinear y controlar el jugg a la vez.
- RF-7: SIN pineo, LA REMADA se orienta a la zona media hacia la base rival, no a los extremos del campo.

## Requisitos no funcionales
- RNF-1: El jugg nunca debe salir del campo.
- RNF-2: La visualización de la flecha debe ser breve y no acumularse.

## Casos límite
- Remada junto a la banda: se recorta dentro del campo.
- Remador sin ninguna opción segura: puede no remar.

## Fuera de alcance
- Elegir la dirección de la remada de forma determinista.

## Criterios de finalización
- Se observan desplazamientos pequeños, grandes, laterales y hacia atrás.
- Con un enemigo encima se rema menos, y más en estilos agresivos.
