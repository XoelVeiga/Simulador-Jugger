# Spec 018 — Salida del campo

Estado: implementada

## Contexto y objetivo
El reglamento contempla que el jugg salga del campo y que los jugadores puedan salir a por él, pero en el simulador todo está recluido al rectángulo de juego. Se quiere poder salir del campo (con margen visual alrededor) y que salir tenga un coste: 5 piedras. Estratégicamente el corredor puede usarlo para escapar del kette: muere de 5 en lugar de 8.

## Usuarios
Entrenadores que quieren usar el borde del campo como recurso táctico y analistas que revisan situaciones límite.

## Historias de usuario
- HU-1. Como corredor, quiero salir del campo para evitar que el kette me derribe y servir solo 5 piedras.
- HU-2. Como analista, quiero ver el margen exterior y entender cuándo penaliza.

## Requisitos funcionales
- RF-1: EL SISTEMA dibuja un margen exterior alrededor del campo de juego.
- RF-2: EL SISTEMA permite a los jugadores moverse por el margen exterior.
- RF-3: SI un jugador permanece fuera del campo más de un tiempo breve, ENTONCES EL SISTEMA lo derriba con una penalización de 5 piedras.
- RF-4: LA penalización por salir es 5 piedras aunque quien te persiguiera fuera el kette.
- RF-5: CUANDO un jugador que lleva el jugg sale del campo, EL SISTEMA deja el jugg dentro o en el borde y el corredor lo suelta al ser penalizado.
- RF-6: EL SISTEMA vuelve a colocar al jugador penalizado dentro del campo al levantarse.
- RF-7: EL SISTEMA muestra visualmente la zona exterior.
- RF-8: EL SISTEMA permite a los jugadores volver al campo antes de que se agote el margen de tiempo sin penalización.
- RF-9: EL SISTEMA permite que el jugg salga del campo; CUANDO un jugador lo saca, recibe 5 piedras de penalización.
- RF-10: SI el jugg está fuera, ENTONCES el corredor puede salir del campo a cogerlo sin ser penalizado.
- RF-11: DESPUÉS de coger el jugg fuera, EL CORREDOR debe volver al campo por el camino más corto.
- RF-12: EL SISTEMA no penaliza al corredor mientras devuelve el jugg recogido fuera.
- RF-13: EL SISTEMA muestra el jugg fuera dentro del margen exterior.

## Requisitos no funcionales
- RNF-1: El margen exterior no altera el tamaño reglamentario del campo de juego.
- RNF-2: Salir no debe romper el determinismo ni bloquear el punto.
- RNF-3: El equilibrio por defecto se mantiene en los rangos ya validados.

## Casos límite
- Ambos corredores salen a la vez: cada uno se lleva su penalización.
- El jugg sale del campo por una remada: debe volver al juego.
- El jugador vuelve justo al borde: no se penaliza si está dentro.

## Fuera de alcance
- Arbitraje real de la posesión del jugg fuera del campo.
- Expulsiones.

## Criterios de finalización
- Se puede salir y volver al campo; permanecer fuera penaliza con 5.
- El kette no puede forzar una penalización de 8 en la salida.
- El campo visible conserva sus 40 × 20 m.
