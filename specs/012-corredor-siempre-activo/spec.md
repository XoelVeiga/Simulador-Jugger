# Spec 012 — Corredor siempre activo y roles simplificados

Estado: implementada (retrospectiva)

## Contexto y objetivo
Con la configuración base, el corredor pasaba hasta tres cuartas partes del tiempo parado en la base o en una posición de espera. Un corredor nunca debe quedarse quieto sin hacer nada. Además, los roles «defender» y «seguro» no aportaban nada frente a los demás.

## Usuarios
Entrenadores y analistas que miran la reproducción.

## Historias de usuario
- HU-1. Como analista, quiero que el corredor siempre esté haciendo algo.
- HU-2. Como entrenador, quiero que los roles del corredor sean pocos y útiles.

## Requisitos funcionales
- RF-1: MIENTRAS el corredor está activo, EL SISTEMA nunca lo deja quieto en la base.
- RF-2: SI el corredor no tiene una acción mejor, ENTONCES patrulla o acompaña la jugada.
- RF-3: EL SISTEMA mantiene solo los roles de corredor «correr» y «apoyar».
- RF-4: EL APOYAR se sitúa como reserva cerca del jugg y entra cuando está cerca y hay ventaja o poco peligro.
- RF-5: EL SISTEMA elimina las ramas de comportamiento de «defender» y «seguro».
- RF-6: LOS DOS roles del corredor deben rendir de forma comparable.
- RF-7: MIENTRAS el corredor lleva el jugg, EL SISTEMA no le permite avanzar si hay un arma rival delante (8 m) y ningún compañero que lo acompañe (7 m).
- RF-8: EN ese caso, si el corredor rival está cerca, busca la pelea con él como mucho; si no, retrocede.
- RF-9: LA RESTRICCIÓN se aplica a cualquier rol del corredor.

## Requisitos no funcionales
- RNF-1: El tiempo parado del corredor con la configuración base debe ser bajo (no un cuarto del total).
- RNF-2: Los partidos siguen terminando.

## Casos límite
- Corredor bloqueado por rivales: puede estar quieto por combate, no por inactividad.
- Jugg en el aire: el corredor va al punto de caída.

## Fuera de alcance
- Añadir más roles de corredor.

## Criterios de finalización
- Medido: el corredor «apoyar» pasa de ~76 % parado a ~2 %, y la configuración base a ~8-11 % (pausas de combate).
- «Correr» contra «Apoyar» queda ~50/50.
