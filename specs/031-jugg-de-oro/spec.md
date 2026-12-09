# Spec 031 — Jugg de Oro y desempates

Estado: implementada
## Contexto y objetivo
El reglamento usa el Jugg de Oro para desempatar. Hoy, si el tiempo acaba en empate, el partido termina en tablas. Se añade un desempate a punto de oro configurable.

## Usuarios
Entrenadores que quieren resultados sin empates y analistas que reproducen partidos reales.

## Historias de usuario
- HU-1. Como entrenador, quiero que un empate se resuelva con el siguiente punto.
- HU-2. Como analista, quiero poder desactivarlo para conservar el comportamiento anterior.

## Requisitos funcionales
- RF-1: EL SISTEMA ofrece elegir entre terminar en empate o jugar Jugg de Oro.
- RF-2: SI el tiempo termina en empate y el desempate está activo, ENTONCES EL SISTEMA inicia un punto de oro.
- RF-3: DURANTE el Jugg de Oro, el primer punto decide el partido.
- RF-4: EL SISTEMA reinicia posiciones y jugg al empezar el Jugg de Oro.
- RF-5: EL SISTEMA muestra el estado de Jugg de Oro en el HUD y distingue el jugg visualmente.
- RF-6: EL SISTEMA registra un evento de Jugg de Oro en la timeline.
- RF-7: SI el desempate está desactivado, EL SISTEMA mantiene el empate.
- RF-8: EL TIEMPO del partido deja de contar durante el Jugg de Oro.

## Requisitos no funcionales
- RNF-1: El Jugg de Oro no puede durar indefinidamente sin un mecanismo de seguridad.
- RNF-2: No altera los partidos que terminan con ganador antes del tiempo.
- RNF-3: El resultado y las métricas siguen siendo deterministas.

## Casos límite
- Empate a cero al terminar: también se juega el punto de oro.
- Punto de oro con jugg fuera del campo: se aplican las reglas normales.
- Partido que termina por diferencia justo al agotarse el tiempo: no hay Jugg de Oro.

## Fuera de alcance
- Muerte súbita con reducción de jugadores.
- Jugg de Oro por diferencia de puntos (solo se usa al empatar por tiempo).

## Criterios de finalización
- Con desempate activo, un partido empatado a tiempo termina con un ganador.
- Con desempate desactivado, se conserva el empate.
- El HUD y la timeline indican el Jugg de Oro.
