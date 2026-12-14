# Spec 037 — Repliegue en inferioridad

Estado: implementada

## Contexto y objetivo
Un jugador armado atacaba a cualquier rival a menos de 17 m aunque su equipo estuviera en
inferioridad. En el juego real se repliega kiteando para ganar tiempo hasta que sus
compañeros se levanten.

## Usuarios
Entrenadores que analizan cómo aguanta un equipo cuando va con menos jugadores.

## Historias de usuario
- HU-1. Como entrenador, quiero que mis jugadores en inferioridad se replieguen sin
  arriesgarse, para ganar tiempo.

## Definiciones
- Armado activo: jugador que no es corredor, está en pie y dentro del campo.
- Inferioridad de equipo: menos armados activos que el rival.
- Inferioridad local: a 7 m o menos hay más armados rivales que armados propios (contándose).
- Distancia de seguridad: 0,1 m fuera de lo que llega el golpe rival (alcance del arma
  + 0,55 m + 0,1 m). Decisión del usuario.
- Base: los últimos 3 m del campo propio.

## Requisitos funcionales
- RF-1: MIENTRAS un armado está en inferioridad (de equipo o local) con un rival armado a
  7 m o menos, EL SISTEMA lo repliega en vez de avanzar sobre el rival.
- RF-2: EL REPLIEGUE solo mueve al jugador cuando un rival entra en su distancia de
  seguridad, a velocidad plena en cuanto la invade 10 cm, y hacia su propia base.
- RF-3: SI un rival entra en su alcance, ENTONCES el jugador que se repliega golpea.
- RF-4: CUANDO llega a su base, EL SISTEMA deja de replegarlo y disputa los duelos.
- RF-5: SI está amenazado, ENTONCES suelta el pineo y se repliega; SI no lo está y el caído
  está a 7 m o menos y sin rival armado al lado, ENTONCES puede pinear o remar.
- RF-6: EL PERSEGUIDOR asignado sigue al corredor rival que lleva el jugg.
- RF-8: MIENTRAS un armado está en duelo (rival armado en pie a distancia de golpe de
  alguno de los dos), EL SISTEMA reduce su velocidad al 80 % (petición del usuario; el valor mantiene la calibración del kette).
- RF-7: LA FICHA del jugador muestra «Repliegue por inferioridad».

## Requisitos no funcionales
- RNF-1: Determinista para la misma semilla y configuración.
- RNF-2: La calibración del kette se mantiene en su rango.

## Casos límite
- Sin rivales armados cerca: comportamiento normal.
- Jugador que acaba de levantarse con un pineo doble encima: manda esa reacción.

## Fuera de alcance
- Cambiar el comportamiento del corredor (ya se repliega con el jugg).
- Atraer a propósito la atención del rival como táctica coordinada.
- Opciones en la interfaz para activar o ajustar el repliegue.

## Criterios de finalización
- `node --test` en verde y los 3 bloques `<script>` válidos.
- Equipos idénticos siguen cerca del 50 % y ningún partido queda sin terminar.

## Dudas abiertas
- Ninguna.
