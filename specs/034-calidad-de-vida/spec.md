# Spec 034 — Calidad de vida

Estado: implementada
## Contexto y objetivo
La aplicación es potente pero densa. Se agrupan mejoras pequeñas de usabilidad: tooltips explicativos, duplicar equipo, diseño responsive fino y documentación visual.

## Usuarios
Cualquier persona que configura equipos o lee el README por primera vez.

## Historias de usuario
- HU-1. Como usuario nuevo, quiero entender qué hace cada rol y cada arma sin leer el README.
- HU-2. Como entrenador, quiero copiar un equipo al otro lado para comparar un cambio.
- HU-3. Como usuario de portátil, quiero que la interfaz no se rompa en pantallas estrechas.

## Requisitos funcionales
- RF-1: LOS CONTROLES de arma, estilo, rol, carril, expertise y velocidad muestran una descripción emergente.
- RF-2: EL SISTEMA permite duplicar el Equipo 1 en el Equipo 2 y viceversa.
- RF-3: LA INTERFAZ se adapta a anchos de 1100, 900 y 720 px sin solapamientos.
- RF-4: EL README incluye una sección visual de la interfaz.
- RF-5: LOS BOTONES nuevos tienen textos claros en español.
- RF-6: EL SISTEMA mantiene la estética oscura existente.

## Requisitos no funcionales
- RNF-1: Sin dependencias ni imágenes externas obligatorias.
- RNF-2: Los tooltips usan atributos nativos (`title`) para funcionar desde `file://`.
- RNF-3: El diseño no cambia el comportamiento del motor.

## Casos límite
- Duplicar un equipo con reserva: la copia incluye la reserva.
- Duplicar sobre el mismo equipo: no hace nada.
- Pantalla muy estrecha: los paneles se apilan y las tablas hacen scroll.

## Fuera de alcance
- Rediseño completo de la interfaz.
- Internacionalización a otros idiomas.

## Criterios de finalización
- Todos los selects relevantes tienen descripción emergente.
- Duplicar equipo copia armas, estilos, roles, carriles, velocidades, expertise y reserva.
- El README muestra o describe la interfaz y sigue siendo legible en móvil.
