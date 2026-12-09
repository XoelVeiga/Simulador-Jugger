# Spec 002 — Motor continuo v2 (reglamento, piedras y pineos)

Estado: implementada (retrospectiva)

## Contexto y objetivo
Sustituir el combate simplificado por un motor de tiempo continuo basado en el reglamento 7.0: piedras de 1,5 s, penalizaciones, pineos, armas con alcance real y composición de equipo válida. El simulador debía servir para comparar estrategias con fidelidad razonable.

## Usuarios
Entrenadores y analistas que quieren resultados creíbles por jugador y por arma.

## Historias de usuario
- HU-1. Como analista, quiero configurar cada jugador (arma, estilo, carril) para medir combinaciones concretas.
- HU-2. Como entrenador, quiero que las reglas de piedras, pineos y penalizaciones se respeten para que los resultados sean comparables al juego real.

## Requisitos funcionales
- RF-1: EL SISTEMA modela el tiempo en piedras de 1,5 s.
- RF-2: CUANDO un jugador es derribado, EL SISTEMA le aplica 5 piedras de penalización; 8 si lo derriba el kette.
- RF-3: EL SISTEMA permite pinear a un rival caído; el kette no puede pinear; los duales pueden pinear a 2 a la vez.
- RF-4: MIENTRAS un jugador está caído, EL SISTEMA no le permite moverse ni atacar y no acumula más impactos.
- RF-5: EL SISTEMA modela las armas kette, mandoble, Q-tip, stab, escudo y duales con alcance propio.
- RF-6: EL SISTEMA valida la composición: 1 corredor obligatorio, máximo 1 kette, el resto libre.
- RF-7: SOLO el corredor puede coger, llevar y lanzar el jugg; el resto lo mueve golpeándolo.
- RF-8: SOLO el corredor puede marcar punto.
- RF-9: CUANDO se marca, EL SISTEMA reinicia la posición de jugadores y jugg.
- RF-10: EL SISTEMA termina el partido por tiempo o por la condición de victoria configurada.
- RF-11: EL SISTEMA permite configurar número de simulaciones y duración antes de cada experimento.
- RF-12: EL SISTEMA muestra gráficas de victorias y puntos, e historial de experimentos.
- RF-13: EL SISTEMA reparte jugadores por carriles en la salida.
- RF-14: EL SISTEMA conserva v1 en un archivo aparte y entrega v2 como nueva versión.

## Requisitos no funcionales
- RNF-1: Sin dependencias; ejecutable en navegador desde `file://`.
- RNF-2: Interfaz en español.
- RNF-3: Equipos idénticos deben dar ~50/50 (sin sesgo de lado).
- RNF-4: Todos los partidos terminan (sin bloqueos por pineos).

## Casos límite
- Jugador pineado cuando su penalización llega a 0: no se levanta hasta despinear.
- Pineo indefinido: existe un tope de tiempo para evitar bloqueos.
- Corredor derribado mientras lleva el jugg: el jugg queda libre en su posición.

## Fuera de alcance
- Kiting y distancia óptima por arma.
- Roles tácticos y remada planificada.
- Calibración contra datos reales.

## Criterios de finalización
- Partidos completos y reproducibles sin bloqueos.
- Equidad ~50/50 con equipos idénticos.
- Matriz de armas y estilos dentro de rangos razonables, documentadas en el README.
