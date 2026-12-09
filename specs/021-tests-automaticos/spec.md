# Spec 021 — Tests automáticos en el repositorio

Estado: implementada
## Contexto y objetivo
Las comprobaciones del motor viven en arneses sueltos dentro de la carpeta temporal de opencode y se pierden entre sesiones. La constitución exige la validación como puerta, así que hace falta una suite reproducible dentro del proyecto que cualquiera pueda ejecutar antes de tocar el motor.

## Usuarios
Desarrolladores y analistas que modifican el simulador y necesitan saber si han roto el equilibrio o el determinismo.

## Historias de usuario
- HU-1. Como desarrollador, quiero ejecutar `node --test` y saber en segundos si el motor sigue siendo válido.
- HU-2. Como revisor, quiero que los tests documenten los números de calibración acordados.

## Requisitos funcionales
- RF-1: EL REPOSITORIO incluye `tests/` con una suite ejecutable mediante `node --test`.
- RF-2: LOS TESTS cargan el primer bloque `<script>` del HTML activo con `vm`, sin navegador ni servidor.
- RF-3: LOS TESTS comprueban que un mismo partido y semilla dan siempre el mismo resultado.
- RF-4: LOS TESTS comprueban la equidad con equipos idénticos (sin sesgo sistemático de lado).
- RF-5: LOS TESTS comprueban la calibración del kette en 1v1 contra un rival normal y contra un antiquete.
- RF-6: LOS TESTS comprueban que todas las simulaciones terminan y que las métricas son coherentes (no negativas, posesión acotada).
- RF-7: LOS TESTS comprueban que el corredor no se queda parado en la base.
- RF-8: LOS TESTS comprueban que el Jugg de Oro solo termina cuando hay un ganador.
- UN TEST QUE FALLE debe indicar qué regla se ha roto.

## Requisitos no funcionales
- RNF-1: Sin dependencias npm ni pasos de build; solo Node y `node:test`.
- RNF-2: La suite completa debe ejecutarse en menos de 60 s en un equipo normal.
- RNF-3: Los tests no modifican el HTML ni generan archivos de salida.

## Casos límite
- Un test que dependa de números aleatorios debe fijar la semilla.
- Las tolerancias deben cubrir el ruido de muestras pequeñas sin volverse inútiles.
- Si el HTML no contiene los bloques esperados, el test debe fallar con un mensaje claro.

## Fuera de alcance
- Tests de interfaz en navegador (se validan a mano).
- Cobertura del 100 % del código.

## Criterios de finalización
- `node --test` pasa en verde sobre el HTML activo.
- Al menos hay tests de determinismo, equidad, kette, terminación, métricas y corredor.
- La documentación explica cómo ejecutar la suite.
