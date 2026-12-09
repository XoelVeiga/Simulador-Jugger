# Spec 017 — Expertise de arma

Estado: implementada

## Contexto y objetivo
Ahora todos los jugadores manejan su arma igual, salvo el estilo. Se quiere que cada jugador tenga un nivel de expertise con su arma, que afecte directamente al duelo (acierto, ritmo de golpeo y defensa). Por defecto, expertise media, para no alterar el equilibrio ya validado.

## Usuarios
Entrenadores que quieren representar jugadores más o menos expertos con su arma.

## Historias de usuario
- HU-1. Como entrenador, quiero marcar a mi kette como élite y a mi novato como básico.
- HU-2. Como analista, quiero ver cuánto pesa la expertise en un duelo.

## Requisitos funcionales
- RF-1: EL SISTEMA permite asignar un nivel de expertise por jugador.
- RF-2: EL SISTEMA ofrece 7 niveles: novato, aprendiz, básico, competente, avanzado, experto y élite.
- RF-3: EL NIVEL competente es el que se aplica por defecto.
- RF-4: LA EXPERTISE modifica el acierto al atacar.
- RF-5: LA EXPERTISE modifica el ritmo de golpeo (cooldown entre golpes).
- RF-6: LA EXPERTISE modifica la defensa (bloqueo).
- RF-7: EL EFECTO depende del arma equipada y solo se aplica a esa arma.
- RF-8: EL CORREDOR no tiene expertise de arma (no porta armas); la interfaz lo indica.
- RF-9: EL SISTEMA muestra el nivel elegido en la configuración del jugador.
- RF-10: CUANDO un jugador cambia de arma, EL SISTEMA mantiene su nivel de expertise.

## Requisitos no funcionales
- RNF-1: Con todos en expertise media, los resultados deben ser idénticos a los actuales.
- RNF-2: La diferencia entre niveles debe ser perceptible en duelos 1v1.
- RNF-3: Ningún nivel debe hacer invencible a un arma.

## Casos límite
- Expertise élite contra novato con la misma arma: debe notarse, pero no ser un 100 %.
- Corredor con expertise: se ignora.

## Fuera de alcance
- Aprender expertise con el tiempo (progresión).
- Expertise distinta por tipo de acción (ataque/defensa).

## Dudas abiertas
- Ninguna pendiente.

## Criterios de finalización
- Se puede elegir el nivel por jugador y afecta de forma medible al duelo.
- Todo en medio conserva el equilibrio validado.
