# Spec 016 — Velocidad individual por jugador

Estado: implementada

## Contexto y objetivo
La velocidad solo se puede regular en conjunto (corredor y media de armados). Se quiere poder fijar la velocidad de cada jugador concreto, dejando por defecto el valor que ya se usa hoy.

## Usuarios
Entrenadores que miden cómo afecta un jugador más rápido o más lento a su estructura.

## Historias de usuario
- HU-1. Como entrenador, quiero subir la velocidad de mi kette sin tocar la del resto.
- HU-2. Como analista, quiero que un jugador sin velocidad propia siga rindiendo igual que antes.

## Requisitos funcionales
- RF-1: EL SISTEMA permite fijar la velocidad de cada jugador en km/h.
- RF-2: SI un jugador no tiene velocidad fijada, ENTONCES EL SISTEMA usa la velocidad existente (base por arma, estilo y regulación global).
- RF-3: SI se fija una velocidad individual, ENTONCES EL SISTEMA la usa en lugar de la global para ese jugador.
- RF-4: EL SISTEMA mantiene los controles globales de corredor y armados como base.
- RF-5: EL SISTEMA valida el valor: número positivo dentro de un rango razonable; fuera de rango se recorta.
- RF-6: LA INTERFAZ muestra el valor fijado o un indicador de que se usa el valor por defecto.
- RF-7: EL SISTEMA permite volver al valor por defecto borrando la velocidad individual.

## Requisitos no funcionales
- RNF-1: Con todas las velocidades individuales vacías, los resultados deben ser idénticos a los actuales.
- RNF-2: La velocidad individual no rompe el determinismo.

## Casos límite
- Valor vacío, cero o texto: se ignora y se usa el valor por defecto.
- Jugador con velocidad 0: se recorta al mínimo para que no se congele.
- Cambio de arma: la velocidad individual se mantiene si estaba fijada.

## Fuera de alcance
- Modelar aceleración, fatiga o lesiones.

## Criterios de finalización
- Se puede fijar y borrar la velocidad por jugador.
- Sin valores fijados, la validación del motor no cambia.
