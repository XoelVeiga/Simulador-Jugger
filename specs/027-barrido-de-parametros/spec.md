# Spec 027 — Barrido de parámetros

Estado: implementada
## Contexto y objetivo
Comparar dos configuraciones fijas es útil, pero la pregunta habitual es cómo cambia el rendimiento al mover un parámetro (expertise, velocidad, etc.). El barrido ejecuta el mismo escenario con valores crecientes y dibuja la curva de victorias.

## Usuarios
Analistas que buscan umbrales y entrenadores que deciden dónde invertir el entrenamiento.

## Historias de usuario
- HU-1. Como analista, quiero ver la curva de victorias al subir la expertise de un equipo.
- HU-2. Como entrenador, quiero saber cuánta velocidad merece la pena añadir.

## Requisitos funcionales
- RF-1: EL SISTEMA permite elegir el parámetro a barrer: expertise de los armados del Eq1, velocidad de los armados del Eq1, velocidad del corredor del Eq1 y precisión del kette del Eq1.
- RF-2: EL SISTEMA permite fijar valor mínimo, máximo, número de pasos y partidos por paso.
- RF-3: PARA cada valor, EL SISTEMA ejecuta el número de partidos indicado y calcula el porcentaje de victorias del Eq1.
- RF-4: EL SISTEMA dibuja una gráfica de líneas con el porcentaje de victorias frente al parámetro.
- RF-5: EL SISTEMA muestra el intervalo de confianza de cada punto.
- RF-6: EL SISTEMA indica el valor con mejor resultado.
- RF-7: EL BARRIO no modifica la configuración actual ni el historial.
- RF-8: EL SISTEMA avisa si el rango o el número de pasos no son válidos.

## Requisitos no funcionales
- RNF-1: El número total de partidos se limita para no bloquear el navegador.
- RNF-2: La gráfica se dibuja en canvas y se adapta al ancho.
- RNF-3: Los cálculos usan semillas deterministas por paso.

## Casos límite
- Mínimo igual a máximo: un solo punto.
- Pasos mayores que el rango entero de expertise: se recortan los valores repetidos.
- Todos los porcentajes iguales: la curva es plana y se indica.
- Sin lote previo: el barrido funciona igualmente.

## Fuera de alcance
- Barridos multidimensionales.
- Optimización automática del mejor valor.

## Criterios de finalización
- Se configura un barrido y aparece la curva con sus puntos e intervalos.
- El valor con mejor porcentaje se resalta.
- La configuración y el historial quedan intactos.
