# Spec 014 — Timeline del partido visual

Estado: implementada (retrospectiva)

## Contexto y objetivo
La reproducción solo permitía ver el partido hacia delante. Para analizar una jugada había que esperar o recargar. Se quiere una timeline que permita pausar, reanudar, retroceder y avanzar.

## Usuarios
Analistas que revisan jugadas concretas y entrenadores que explican una situación.

## Historias de usuario
- HU-1. Como analista, quiero pausar y retroceder 5 segundos para revisar una jugada.
- HU-2. Como entrenador, quiero saltar a un minuto concreto del partido.

## Requisitos funcionales
- RF-1: EL SISTEMA ofrece pausa y reanudación durante la reproducción.
- RF-2: EL SISTEMA ofrece retroceder y avanzar 5 segundos.
- RF-3: EL SISTEMA ofrece una barra temporal para saltar a cualquier instante.
- RF-4: EL SISTEMA muestra el tiempo actual y actualiza la barra mientras se reproduce.
- RF-5: CUANDO se retrocede, EL SISTEMA reconstruye el estado exacto del partido en ese instante.
- RF-6: CUANDO el partido ha terminado, el botón de reproducción permite repetirlo.

## Requisitos no funcionales
- RNF-1: El determinismo por semilla garantiza que retroceder lleve al mismo estado.
- RNF-2: Saltar hacia atrás no debe congelar la interfaz.

## Casos límite
- Retroceder al inicio (t=0).
- Saltar al final sin haber reproducido todo.
- Pausar y cambiar la velocidad: se aplica al reanudar.

## Fuera de alcance
- Guardar la timeline entre recargas de página.
- Editar el pasado del partido.

## Criterios de finalización
- Pausa, ±5 s, barra temporal y repetición funcionan.
- Volver a un instante reproduce exactamente el mismo estado.
