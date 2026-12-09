# Spec 011 — Velocidades regulables

Estado: implementada (retrospectiva)

## Contexto y objetivo
Los datos de equipos top sitúan los picos en 22-27 km/h para corredores y 16-21 km/h para jugadores armados. La velocidad del motor debía reflejar esos rangos y poder regularse.

## Usuarios
Analistas y entrenadores que quieren ajustar la simulación a su nivel de juego.

## Historias de usuario
- HU-1. Como entrenador, quiero fijar la velocidad de mi corredor y de mis jugadores armados.
- HU-2. Como analista, quiero que las velocidades por defecto estén dentro de los rangos observados.

## Requisitos funcionales
- RF-1: EL SISTEMA ofrece un control para la velocidad del corredor en km/h.
- RF-2: EL SISTEMA ofrece un control para la velocidad media de los jugadores armados en km/h.
- RF-3: LOS VALORES por defecto son 23,4 km/h (corredor) y 18,3 km/h (armados).
- RF-4: LAS VELOCIDADES por arma mantienen su proporción respecto a la media armada.
- RF-5: EL SISTEMA aplica las velocidades al crear cada partido.

## Requisitos no funcionales
- RNF-1: Con los valores por defecto, la velocidad por arma queda dentro de 16-21 km/h (armados) y la del corredor en 22-27 km/h.
- RNF-2: Las velocidades son picos máximos, no una velocidad constante garantizada.

## Casos límite
- Valor fuera de rango o vacío: se usa el valor por defecto.
- Velocidad muy baja: el partido sigue terminando.

## Fuera de alcance
- Modelar aceleración o fatiga.

## Criterios de finalización
- Los dos controles cambian el ritmo del partido.
- Los valores por defecto reproducen las velocidades validadas.
