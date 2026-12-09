# Spec 006 — Duraciones y velocidades de reproducción configurables

Estado: implementada (retrospectiva)

## Contexto y objetivo
La reproducción animada iba demasiado rápido para analizar jugadas y solo había una duración práctica. Se amplía la duración del partido y se añaden velocidades lentas y rápidas.

## Usuarios
Analistas que revisan jugadas y entrenadores que comparan partidos cortos y largos.

## Historias de usuario
- HU-1. Como analista, quiero reproducir a velocidad muy lenta para ver los detalles.
- HU-2. Como entrenador, quiero probar partidos de 5 a 15 minutos.

## Requisitos funcionales
- RF-1: EL SISTEMA permite elegir duración de 5, 7, 8, 10, 12 o 15 minutos.
- RF-2: EL SISTEMA permite elegir velocidad de animación de 0,1×, 0,25×, 0,5×, 1×, 2× o 4×.
- RF-3: CUANDO se cambia la velocidad durante la reproducción, EL SISTEMA aplica el nuevo valor.
- RF-4: EL SISTEMA muestra el tiempo y el marcador durante la reproducción.
- RF-5: EL SISTEMA mantiene el determinismo del partido independientemente de la velocidad de animación.

## Requisitos no funcionales
- RNF-1: A velocidades altas la animación no debe saltarse pasos esenciales del motor.
- RNF-2: La interfaz debe seguir en español.

## Casos límite
- Duración muy corta con condición de victoria alta: el partido acaba por tiempo.
- Velocidad 0,1×: la animación avanza muy despacio pero no se bloquea.

## Fuera de alcance
- Timeline con retroceso (llega después).
- Cambiar la duración con un partido ya empezado.

## Criterios de finalización
- Todas las duraciones y velocidades funcionan y se pueden combinar.
- La reproducción sigue siendo fluida a 4×.
