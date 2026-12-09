# Spec 003 — Kiting y distancia óptima de combate

Estado: implementada (retrospectiva)

## Contexto y objetivo
En v2 los jugadores peleaban a la distancia que salía, sin aprovechar el alcance de su arma. La teoría del Jugger distingue entre el área de efecto propia y la rival: conviene golpear desde dentro del alcance propio pero fuera del rival. Esta spec introduce ese comportamiento (kiting).

## Usuarios
Analistas que comparan armas y entrenadores que quieren ver si el estilo de distancia funciona.

## Historias de usuario
- HU-1. Como analista, quiero que cada arma busque su distancia para que la comparación refleje su alcance real.
- HU-2. Como entrenador, quiero que el kette mantenga la distancia para entender por qué domina el duelo.

## Requisitos funcionales
- RF-1: EL SISTEMA calcula una distancia ideal según el alcance del arma propia y el de la rival.
- RF-2: MIENTRAS un arma es más larga que la rival, EL SISTEMA la mantiene a distancia de ataque y orbita.
- RF-3: MIENTRAS un arma es más corta, EL SISTEMA busca entrar en el cuerpo a cuerpo.
- RF-4: CUANDO un atacante golpea desde fuera del alcance del rival, EL SISTEMA reduce el bloqueo del defensor.
- RF-5: CUANDO un arma larga pelea demasiado cerca, EL SISTEMA reduce su eficacia.
- RF-6: EL SISTEMA hace que las armas cortas aceleren al entrar y que retroceder cueste más a las cortas.
- RF-7: EL SISTEMA evita que un jugador se quede acorralado en la banda: invierte la órbita y empuja hacia el centro.
- RF-8: EL SISTEMA da al kette el mejor control de distancia.

## Requisitos no funcionales
- RNF-1: El kette debe ganar la mayoría de los duelos 1v1, pero no de forma absoluta.
- RNF-2: El escudo no debe volverse invencible en equipo.
- RNF-3: El movimiento no debe producir bloqueos ni jugadores fuera del campo.

## Casos límite
- Empate de alcance entre dos armas: se usa una distancia intermedia.
- Rival pegado (distancia casi 0): se evita la división por cero.

## Fuera de alcance
- Roles y decisiones de equipo.
- Remada y lanzamiento.

## Criterios de finalización
- Cada arma se comporta según su alcance en el duelo.
- El kette domina el 1v1 y el resto de armas conserva opciones.
- Sin regresiones de bloqueo o equidad.
