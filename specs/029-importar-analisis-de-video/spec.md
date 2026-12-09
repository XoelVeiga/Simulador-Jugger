# Spec 029 — Importar análisis de vídeo y comparar

Estado: implementada
## Contexto y objetivo
El análisis de vídeo real se hace fuera de la aplicación (por ejemplo, con un modelo de visión). Para validar el simulador contra la realidad hace falta un formato de intercambio y una comparación visual de métricas.

## Usuarios
Analistas que han etiquetado un partido real y quieren ver cuánto se parece la simulación.

## Historias de usuario
- HU-1. Como analista, quiero importar las métricas de un partido real y compararlas con el último lote.
- HU-2. Como investigador, quiero detectar qué métricas se desvían más para calibrar el motor.

## Requisitos funcionales
- RF-1: EL SISTEMA acepta un JSON de análisis de vídeo con un esquema documentado.
- RF-2: EL ESQUEMA admite: título, duración, puntos, posesión por equipo, duración media del punto, pineos dobles, remadas y duelos por arma.
- RF-3: EL SISTEMA compara las métricas reales con las del último lote agregado.
- RF-4: EL SISTEMA muestra una tabla con valor real, valor simulado y diferencia.
- RF-5: SI no hay lote, EL SISTEMA avisa de que primero hay que simular.
- RF-6: SI faltan campos, EL SISTEMA compara solo los disponibles.
- RF-7: EL SISTEMA valida el JSON y rechaza formatos desconocidos con un mensaje claro.
- RF-8: EL SISTEMA no modifica el motor ni el lote al importar.

## Requisitos no funcionales
- RNF-1: La lectura usa `FileReader` y funciona desde `file://`.
- RNF-2: La comparación es tolerante a nombres alternativos de campos (`metricas` o `metrics`).
- RNF-3: No se guardan datos del vídeo en `localStorage`.

## Esquema mínimo
```json
{
  "titulo": "Ninjas vs Nómadas",
  "duracion_s": 720,
  "puntos": [12, 10],
  "metricas": {
    "posesion_s": [360, 360],
    "duracion_media_punto_s": 45,
    "pineos_dobles": 2,
    "remadas": 30,
    "duelos": { "kette": { "ganados": 5, "perdidos": 2 } }
  }
}
```

## Casos límite
- Valores negativos: se rechazan o se recortan a cero.
- Duelos con un arma desconocida: se muestran igualmente.
- Duración real distinta de la del lote: se advierte.

## Fuera de alcance
- Procesar vídeo dentro de la aplicación.
- Entrenar o corregir el motor automáticamente con los datos importados.

## Criterios de finalización
- Se importa el JSON de ejemplo y aparece la tabla real vs simulado.
- Los campos ausentes no rompen la comparación.
- Un JSON inválido muestra un error claro.
