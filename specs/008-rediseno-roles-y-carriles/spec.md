# Spec 008 — Rediseño de roles y carriles espejados

Estado: implementada (retrospectiva)

## Contexto y objetivo
Los roles genéricos no reflejaban la teoría real: faltaba el zonaje del kette, las escoltas específicas y roles propios del corredor. Además, los carriles se veían igual desde ambos equipos, cuando cada banquillo los numera desde su propia perspectiva.

## Usuarios
Entrenadores que preparan estructuras y jugadores que quieren reconocer su rol real.

## Historias de usuario
- HU-1. Como entrenador, quiero asignar escolta de kette o escolta de antiquete.
- HU-2. Como kette, quiero amenazar a varios rivales a la vez en los carriles interiores.
- HU-3. Como jugador, quiero que el carril 1 sea el mío de arriba o abajo según mi equipo.

## Requisitos funcionales
- RF-1: EL SISTEMA sustituye el rol quete por zonear.
- RF-2: EL SISTEMA ofrece los roles armados zonear, antiquete, escolta_kette, escolta_antikette y líbero.
- RF-3: EL ZONEAR amenaza a los 3 rivales más cercanos y se activa en carriles interiores (2 o 3).
- RF-4: EL ESCOLTA_KETTE se pega al kette; EL ESCOLTA_ANTIKETTE se pega al antiquete.
- RF-5: LAS ESCOLTAS solo se despegan para combatir amenazas cercanas a su protegido.
- RF-6: EL SISTEMA da al corredor un conjunto propio de roles.
- RF-7: EL SISTEMA asigna un rol por defecto según el arma, editable.
- RF-8: EL SISTEMA espeja los carriles por equipo: el L1 del equipo 2 es el de abajo.
- RF-9: LA INTERFAZ muestra el rol del corredor con sus opciones propias.

## Requisitos no funcionales
- RNF-1: Sin errores al ejecutar cualquier combinación de roles.
- RNF-2: La interfaz sigue en español.

## Casos límite
- Escolta sin su protegido en el equipo: elige al aliado más cercano.
- Zonear en carril exterior: cae al comportamiento de líbero.

## Fuera de alcance
- Quitar roles del corredor (llega en 012).
- Ajuste fino del equilibrio entre roles.

## Criterios de finalización
- Todos los roles nuevos funcionan en partido sin errores.
- Los carriles se ven espejados desde cada equipo.
