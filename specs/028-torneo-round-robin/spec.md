# Spec 028 — Torneo round-robin entre escenarios

Estado: implementada
## Contexto y objetivo
Con varios escenarios guardados, la siguiente pregunta es cuál es el mejor en conjunto. El torneo enfrenta todos contra todos y ordena por victorias.

## Usuarios
Entrenadores que preparan una temporada y analistas que comparan arquetipos de equipo.

## Historias de usuario
- HU-1. Como entrenador, quiero un ranking de mis escenarios guardados.
- HU-2. Como analista, quiero que cada enfrentamiento se juegue en ambos lados para neutralizar el sesgo de lado.

## Requisitos funcionales
- RF-1: EL SISTEMA usa los escenarios guardados y la configuración actual como participante «Actual».
- RF-2: CADA pareja de participantes juega un número configurable de partidos en ambos sentidos (A como Eq1 y A como Eq2).
- RF-3: EL SISTEMA acumula victorias, empates, derrotas y puntos a favor/en contra.
- RF-4: EL SISTEMA ordena la clasificación por victorias y, a igualdad, por diferencia de puntos.
- RF-5: EL SISTEMA muestra la tabla de clasificación y el número de enfrentamientos.
- RF-6: SI hay menos de dos participantes, EL SISTEMA avisa.
- RF-7: EL TORNEO usa las opciones de partido actuales (duración y condición de victoria).
- RF-8: EL TORNEO no modifica los escenarios guardados ni el historial.

## Requisitos no funcionales
- RNF-1: El número total de partidos se limita para no bloquear el navegador.
- RNF-2: La tabla se adapta al ancho del panel.
- RNF-3: Los enfrentamientos son deterministas por semilla.

## Casos límite
- Dos escenarios idénticos: se reparten victorias y empates.
- Un escenario con reserva y otro sin ella: se respeta su configuración.
- Escenarios con distinta duración guardada: el torneo usa la duración actual y lo advierte.
- Número impar de participantes: todos juegan contra todos igualmente.

## Fuera de alcance
- Eliminatorias, desempates por Jugg de Oro entre escenarios y ligas con jornadas.
- Guardar el resultado del torneo como escenario.

## Criterios de finalización
- Con al menos dos escenarios se genera una clasificación completa.
- Cada pareja se juega en ambos lados.
- La clasificación ordena correctamente por victorias y diferencia de puntos.
