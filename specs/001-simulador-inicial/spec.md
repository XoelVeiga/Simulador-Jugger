# Spec 001 — Simulador inicial de Jugger (v1)

Estado: implementada (retrospectiva)

## Contexto y objetivo
Primera versión del simulador: una página estática que permite enfrentar dos equipos de Jugger con presets y ver el resultado de muchas simulaciones y de un partido animado. El objetivo era tener una herramienta visual básica para comparar estilos, no un motor fiel al reglamento.

## Usuarios
Entrenadores y jugadores que quieren comparar presets de equipo sin jugar el partido.

## Historias de usuario
- HU-1. Como entrenador, quiero elegir un preset por equipo y simular muchos partidos para saber qué enfoque rinde más.
- HU-2. Como jugador, quiero ver un partido animado para entender qué está pasando en el campo.

## Requisitos funcionales
- RF-1: EL SISTEMA simula partidos entre dos equipos de 5 jugadores.
- RF-2: CADA EQUIPO incluye 1 corredor y el resto se reparte entre kette y escudo.
- RF-3: EL SISTEMA permite elegir un preset de estilo por equipo y aplicarlo a sus 5 jugadores.
- RF-4: EL SISTEMA ofrece los estilos agresivo, defensivo, equilibrado, apoyo y presión.
- RF-5: CUANDO el usuario ejecuta un lote, EL SISTEMA simula el número de partidos indicado y muestra victorias, empates y estadísticas agregadas.
- RF-6: CUANDO el usuario pide ver un partido, EL SISTEMA lo reproduce animado en un canvas.
- RF-7: EL SISTEMA permite regular la velocidad de animación.
- RF-8: EL SISTEMA mantiene un historial de los lotes ejecutados.
- RF-9: EL SISTEMA permite reiniciar toda la configuración y los resultados.

## Requisitos no funcionales
- RNF-1: Funciona abriendo el HTML con doble clic, sin servidor.
- RNF-2: Interfaz en español.
- RNF-3: Sin dependencias externas.

## Casos límite
- Lote con un solo partido.
- Todos los jugadores de un equipo caídos: el partido debe terminar, no bloquearse.

## Fuera de alcance
- Reglas completas del reglamento (piedras, pineos, penalizaciones).
- Configuración individual por jugador.
- Armas distintas y alcances reales.

## Criterios de finalización
- Se pueden simular lotes y ver un partido animado.
- El historial se actualiza con cada lote.
- La aplicación no requiere servidor ni instalación.
