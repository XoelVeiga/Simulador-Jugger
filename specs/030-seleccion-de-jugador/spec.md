# Spec 030 — Selección de jugador en la animación

Estado: implementada
## Contexto y objetivo
La animación muestra a diez jugadores, pero no permite saber qué está haciendo uno concreto. Al seleccionarlo se debe ver su rol, estado, objetivo y relaciones (a quién escolta, a quién pinea, quién lo amenaza).

## Usuarios
Entrenadores que explican una jugada y analistas que depuran comportamientos.

## Historias de usuario
- HU-1. Como entrenador, quiero pinchar a un jugador y ver qué está haciendo.
- HU-2. Como analista, quiero comprobar si un rol se comporta como espero.

## Requisitos funcionales
- RF-1: EL SISTEMA detecta el clic sobre el canvas y selecciona al jugador más cercano.
- RF-2: EL SISTEMA resalta al jugador seleccionado en el campo.
- RF-3: EL SISTEMA muestra arma, estilo, rol, carril, expertise, velocidad y estado.
- RF-4: EL SISTEMA muestra el objetivo actual (combate, pineo, escolta, remada, jugg, etc.).
- RF-5: EL SISTEMA muestra relaciones: escoltado, pineado, pinador, amenaza y portador del jugg.
- RF-6: LA SELECCIÓN se actualiza al cambiar de jugador o al reiniciar.
- RF-7: SI el clic no cae cerca de ningún jugador, EL SISTEMA deselecciona.
- RF-8: LA SELECCIÓN no altera la simulación.

## Requisitos no funcionales
- RNF-1: El clic se convierte correctamente de píxeles a metros con el escalado del canvas.
- RNF-2: El panel de información es compacto y legible.
- RNF-3: Funciona durante la reproducción y en pausa.

## Casos límite
- Jugador caído o fuera del campo: se muestra su estado y penalización.
- Dos jugadores muy juntos: se elige el más cercano al clic.
- Partido no iniciado: no hay jugador que seleccionar.

## Fuera de alcance
- Editar la configuración desde la selección.
- Seguir automáticamente al jugador durante toda la reproducción.

## Criterios de finalización
- Al pinchar un jugador se resalta y aparece su ficha.
- La ficha muestra objetivo y relaciones correctas.
- Pinchar el vacío deselecciona.
