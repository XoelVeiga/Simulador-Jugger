# Spec 036 — Roles del kette: zonear o matar

Estado: implementada
## Contexto y objetivo
El kette es el arma más dominante del 1v1, pero su rol táctico estaba mezclado con
los roles de los armados cortos (escolta, líbero, antiquete…), que no encajan con su
forma de jugar: cadena larga, sin pineo y sin remada útil. Se limita su elección a dos
roles propios y se añade uno nuevo, **matar**, centrado en derribar.

## Usuarios
Entrenadores que configuran el kette de cada equipo y analizan su impacto en el partido.

## Historias de usuario
- HU-1. Como entrenador, quiero elegir solo roles coherentes con el kette (zonear o matar).
- HU-2. Como entrenador, quiero un kette asesino que priorice al rival que tiene delante
  en su línea y, si no lo hay, que siga la prioridad de pineo pero para derribar.

## Requisitos funcionales
- RF-1: EL SELECTOR de rol de un kette ofrece únicamente «Zonear» y «Matar».
- RF-2: EL RESTO DE ARMAS no ofrece el rol «Matar».
- RF-3: UN KETTE con rol «Matar» elige como primer objetivo al rival activo de su misma
  línea física que tiene delante (el carril espejado: mi L1 es su L4) y se dirige a
  combatir con él.
- RF-4: SI NO HAY rival en su línea, ORDENA los rivales activos por la prioridad de
  pineo (peligro del arma y cercanía) y persigue al primero para derribarlo, no para pinear.
- RF-5: UN KETTE con un rol antiguo guardado en un escenario (p. ej. «Líbero») se normaliza
  a «Zonear» al cargarse, sin invalidar el escenario.
- RF-6: EL RESUMEN de equipo del historial abrevia el rol como «M».

## Requisitos no funcionales
- RNF-1: Sin dependencias nuevas; funciona desde `file://`.
- RNF-2: El comportamiento del resto de roles y la calibración del kette no cambian.
- RNF-3: El rol «Matar» es determinista para la misma semilla y configuración.

## Casos límite
- Kette sin rivales activos: cae al comportamiento genérico (jugg o centro).
- Rival de su línea por detrás del kette: no cuenta como «el que tiene delante».
- El corredor rival no tiene carril: la regla de línea no le aplica; entra por prioridad.
- Escenario antiguo con kette «Antiquete»: se carga como «Zonear».

## Fuera de alcance
- Cambiar el comportamiento de «Zonear».
- Añadir más roles al kette.
- Recalibrar la kette.

## Criterios de finalización
- El selector del kette solo muestra Zonear y Matar; el resto de armas no muestra Matar.
- Un kette «Matar» persigue primero al rival de su línea y después al de mayor prioridad.
- `node --test` pasa al completo y los 3 bloques `<script>` validan.
