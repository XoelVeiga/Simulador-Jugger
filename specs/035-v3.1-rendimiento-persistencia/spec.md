# Spec 035 — Rendimiento, persistencia y accesibilidad (v3.1)

Estado: implementada
## Contexto y objetivo
El simulador ya era funcional, pero tres fricciones lastraban su uso intensivo: los lotes
grandes bloqueaban la pestaña, el historial se perdía al recargar y no había forma de
repetir exactamente un partido visual. Esta spec agrupa mejoras de robustez y calidad de
vida sin alterar el modelo del motor ni su calibración.

## Usuarios
Entrenadores y analistas que lanzan muchos experimentos seguidos, comparan escenarios y
revisan partidos concretos en la timeline.

## Historias de usuario
- HU-1. Como analista, quiero lanzar 200 simulaciones sin que la interfaz se congele y poder cancelar.
- HU-2. Como entrenador, quiero conservar el historial al cerrar el navegador y exportarlo.
- HU-3. Como usuario, quiero repetir un partido visual concreto a partir de su semilla.
- HU-4. Como usuario, quiero que un escenario importado defectuoso se rechace con un mensaje claro.
- HU-5. Como analista, quiero saber si la diferencia entre dos experimentos A/B es concluyente.
- HU-6. Como usuario, quiero guardar el campo o las gráficas como imagen para una presentación.
- HU-7. Como usuario de teclado o lector de pantalla, quiero controlar la reproducción y entender la interfaz.

## Requisitos funcionales
- RF-1: EL SISTEMA ejecuta los lotes por trozos y muestra una barra con porcentaje y partidos completados.
- RF-2: EL SISTEMA permite cancelar un lote en curso; al cancelar no se actualizan resultados ni historial.
- RF-3: EL HISTORIAL se guarda en `localStorage` (máximo 40 entradas), se recarga al arrancar y se puede exportar en JSON o borrar.
- RF-4: LA SEMILLA del partido visual es editable; con el mismo valor se reproduce el mismo partido.
- RF-5: EL SISTEMA valida la configuración de ambos equipos antes de simular, guardar, cargar o importar escenarios, y explica el error.
- RF-6: EL COMPARADOR A/B muestra la diferencia de % de victorias del Eq1 con su IC 95 % y avisa si la muestra es pequeña o la diferencia no es concluyente; se actualiza solo tras cada lote con los dos últimos experimentos.
- RF-7: EL SISTEMA exporta el campo y las gráficas como PNG.
- RF-8: LA INTERFAZ admite atajos (espacio, ←/→, R, Esc), etiquetas ARIA, foco visible y `prefers-reduced-motion`.
- RF-9: LA AYUDA incluye un glosario de métricas y una lista de novedades v3.1.

## Requisitos no funcionales
- RNF-1: Sin dependencias nuevas; todo funciona desde `file://`.
- RNF-2: Semillas y orden de simulación no cambian respecto a la versión anterior para un mismo lote.
- RNF-3: El motor, sus constantes y su calibración no se modifican.
- RNF-4: Si `localStorage` no está disponible, la app sigue funcionando solo en memoria.

## Casos límite
- Cancelar en el primer partido: no deja resultados parciales ni entradas de historial.
- Historial corrupto o con entradas incompletas: se descartan al cargar.
- Semilla vacía: se genera una aleatoria y se escribe en el campo.
- Escenario importado con dos corredores, dos kettes, carril duplicado o arma desconocida: se rechaza.
- Lote con configuración inválida: no se inicia y se indica el motivo.

## Fuera de alcance
- Recalibración del motor, fatiga, árbitro o estadísticas por jugador (requieren un estudio aparte).
- Sincronización del historial entre dispositivos o servidor.

## Criterios de finalización
- Un lote de 300 simulaciones mantiene la interfaz responsive y se puede cancelar.
- El historial sobrevive a una recarga y se exporta/borra correctamente.
- Repetir una semilla produce el mismo marcador y tiempo.
- Las configuraciones inválidas se rechazan con mensaje en español.
- El A/B distingue diferencia significativa de no concluyente.
- `node --test` pasa al completo y los 3 bloques `<script>` validan.
