# Spec 004 — Roles tácticos y corredor táctico

Estado: implementada (retrospectiva)

## Contexto y objetivo
Con el motor v2 los jugadores ya peleaban, pero todos se comportaban igual. La teoría de PlayJugger propone roles (quien busca bajas, quien frena al kette, quien protege, quien se adapta) y un corredor que decide según el apoyo que tiene, en vez de correr siempre hacia delante.

## Usuarios
Entrenadores que quieren probar estructuras de equipo y analistas de la teoría del juego.

## Historias de usuario
- HU-1. Como entrenador, quiero asignar roles distintos a mis jugadores para comparar estructuras.
- HU-2. Como analista, quiero que el corredor retroceda cuando está solo para ver si eso mejora el marcador.

## Requisitos funcionales
- RF-1: EL SISTEMA permite asignar un rol a cada jugador armado, independiente de arma y estilo.
- RF-2: EL SISTEMA ofrece los roles quete, antiquete, escolta y líbero en esta versión.
- RF-3: EL ANTIKETE prioriza frenar al kette rival.
- RF-4: EL ESCOLTA se pega a un compañero protegido e intercepta amenazas cercanas.
- RF-5: EL LÍBERO ataca si hay ventaja y defiende si no la hay.
- RF-6: EL SISTEMA calcula el apoyo del corredor por aliados y rivales cercanos.
- RF-7: MIENTRAS el corredor lleva el jugg sin apoyo y con un rival delante, EL SISTEMA lo hace retroceder.
- RF-8: CUANDO el corredor lleva el jugg con apoyo, EL SISTEMA lo hace avanzar y rodear al que corta la carrera.
- RF-9: MIENTRAS el rival lleva el jugg, EL SISTEMA hace que el corredor intercepte o defienda la base.
- RF-10: EL SISTEMA rellena un rol por defecto según el arma, editable por el usuario.

## Requisitos no funcionales
- RNF-1: Los roles no deben romper el determinismo.
- RNF-2: La interfaz debe seguir en español.

## Casos límite
- Rol de escolta sin compañero válido: elige al aliado más cercano.
- Corredor sin apoyo y acorralado: prioriza retroceder.

## Fuera de alcance
- Roles del corredor como conjunto propio (llegan después).
- Ajuste fino del equilibrio entre roles.

## Criterios de finalización
- Se puede cambiar el rol por jugador y el comportamiento cambia de forma observable.
- El corredor ya no carga siempre: retrocede cuando va solo.
