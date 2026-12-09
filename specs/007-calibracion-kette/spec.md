# Spec 007 — Calibración del kette

Estado: implementada (retrospectiva)

## Contexto y objetivo
El kette ganaba prácticamente el 100 % de los duelos 1v1: la cadena no tenía punto débil al cuerpo a cuerpo y el rival nunca llegaba a su alcance. El objetivo es que sea el mejor duelista, pero no invencible: ~75 % de victorias contra un jugador normal y ~65 % contra uno especializado en cazarlo.

## Usuarios
Analistas que comparan armas y entrenadores que preparan estrategias anti-kette.

## Historias de usuario
- HU-1. Como analista, quiero que el kette sea dominante pero que un especialista pueda ganarle.
- HU-2. Como entrenador, quiero que el antiquete tenga una ventaja real contra la cadena.

## Requisitos funcionales
- RF-1: EL SISTEMA aplica a la kette la pérdida de eficacia cuando el rival está demasiado dentro de su alcance (la cadena necesita espacio).
- RF-2: EL SISTEMA permite golpes al borde del alcance con probabilidad decreciente en función de la distancia.
- RF-3: EL ANTIQUETE recibe una ventaja al atacar y defender contra el kette.
- RF-4: EL SISTEMA mantiene el resto de armas con opciones de entrar al cuerpo a cuerpo.
- RF-5: EL SISTEMA registra en la validación la tasa de victoria del kette contra cada arma.

## Requisitos no funcionales
- RNF-1: Media de victorias del kette contra oponente normal: 70-80 %.
- RNF-2: Media de victorias del kette contra antiquete: 60-70 %.
- RNF-3: La matriz de armas 5v5 debe quedar sin un arma dominante.

## Casos límite
- Duelo contra escudo, el arma más defensiva: el kette debe seguir ganando más de la mitad.
- Duelo contra duales: el kette no debe ser imparable.

## Fuera de alcance
- Cambiar las reglas de combate más allá de la distancia y la ventaja del antiquete.

## Criterios de finalización
- Medido con N≥60 por arma: ~76 % contra normal y ~66 % contra antiquete.
- El escudo no domina la matriz de equipo.
