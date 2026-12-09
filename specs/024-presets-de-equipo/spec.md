# Spec 024 — Escenarios y presets guardables

Estado: implementada
## Contexto y objetivo
Al reiniciar la aplicación se pierde toda la configuración. Sin presets no se pueden comparar configuraciones entre sesiones ni reutilizar un equipo que funciona.

## Usuarios
Entrenadores que preparan varios equipos y analistas que repiten experimentos.

## Historias de usuario
- HU-1. Como entrenador, quiero guardar un equipo con nombre y recuperarlo otro día.
- HU-2. Como analista, quiero exportar e importar escenarios para compartirlos.

## Requisitos funcionales
- RF-1: EL SISTEMA permite guardar la configuración actual (ambos equipos y opciones) con un nombre.
- RF-2: EL SISTEMA lista los escenarios guardados y permite cargar uno.
- RF-3: EL SISTEMA permite borrar un escenario guardado.
- RF-4: LOS ESCENARIOS se conservan en `localStorage` entre sesiones.
- RF-5: EL SISTEMA permite exportar todos los escenarios a un JSON.
- RF-6: EL SISTEMA permite importar un JSON de escenarios y fusionarlo sin duplicar nombres.
- RF-7: SI `localStorage` no está disponible, EL SISTEMA mantiene los escenarios en memoria y avisa.
- RF-8: UN ESCENARIO guarda armas, estilos, roles, carriles, velocidades, expertise, reservas y opciones de partido.

## Requisitos no funcionales
- RNF-1: Sin dependencias; `localStorage`, `Blob` y `FileReader` nativos.
- RNF-2: La interfaz no se bloquea al importar archivos grandes (se valida el JSON).
- RNF-3: Los datos guardados no contienen información sensible.

## Casos límite
- Nombre vacío: no se guarda y se avisa.
- Nombre repetido: se pide confirmación para sobrescribir.
- JSON inválido o con forma desconocida: se rechaza con un mensaje claro.
- `localStorage` lleno: se avisa y se conserva la copia en memoria.

## Fuera de alcance
- Sincronización entre dispositivos.
- Historial de versiones de un preset.

## Criterios de finalización
- Se guarda un escenario, se recarga la página y sigue disponible.
- Cargar un escenario restaura ambos equipos y las opciones.
- Exportar e importar en otra sesión reproduce la misma configuración.
