# Spec 015 — Pelea de corredores

Estado: implementada

## Contexto y objetivo
El reglamento (2.2) dice que el corredor no porta armas, y la sección 5.8 permite que los corredores luchen entre ellos: agarres en zona válida, levantamientos, empujones con hombro/torso/brazos y hand-offs, siempre acompañando el movimiento y nunca en la dirección de carrera del rival. No se permiten lanzamientos, proyecciones, puñetazos, patadas, llaves, zancadillas, tirones de pelo, agarres de ropa ni interactuar con cabeza, cuello o genitales. La consecuencia táctica es que mientras dos corredores luchan ninguno puede manejar el jugg, y el que lo lleva puede perderlo.

## Usuarios
Entrenadores que quieren que su corredor sepa cuándo pelear y cuándo soltar, y analistas que revisan puntos disputados.

## Historias de usuario
- HU-1. Como corredor, quiero disputar el jugg al corredor rival sin cometer falta.
- HU-2. Como entrenador, quiero ver si mi corredor gana o pierde la lucha y qué le cuesta.
- HU-3. Como analista, quiero que la simulación castigue las faltas como en el reglamento.

## Requisitos funcionales
- RF-1: CUANDO dos corredores están a distancia de agarre, EL SISTEMA puede iniciar una lucha de corredores.
- RF-2: MIENTRAS dura la lucha, EL SISTEMA impide a ambos coger, llevar o lanzar el jugg.
- RF-3: EL SISTEMA resuelve la lucha con habilidad, velocidad y estilo de cada corredor, con componente aleatorio.
- RF-4: EL SISTEMA modela las técnicas permitidas: agarrar, empujar, levantar y hand-off.
- RF-5: SI el corredor que lleva el jugg es agarrado, ENTONCES EL SISTEMA puede obligarlo a soltar el jugg o a lanzarlo.
- RF-6: CUANDO un corredor gana la lucha, EL SISTEMA lo libera y empuja o frena al rival sin derribarlo.
- RF-7: SI el estilo es agresivo o de presión, ENTONCES EL SISTEMA aumenta el riesgo de falta (agarre de ropa, zancadilla, empujón en la dirección de carrera).
- RF-8: CUANDO se comete falta, EL SISTEMA aplica siempre 5 piedras de penalización al infractor.
- RF-8b: SI la falta es grave, ENTONCES EL SISTEMA hace que el infractor empiece el siguiente punto abajo.
- RF-9: EL SISTEMA nunca considera válida la cabeza, el cuello ni los genitales.
- RF-10: EL SISTEMA no permite que un corredor pelee cuerpo a cuerpo contra un pompfer: solo puede evadir.
- RF-11: EL SISTEMA muestra la lucha de corredores en la animación.
- RF-12: EL SISTEMA limita la duración de la lucha para no bloquear el punto.
- RF-13: LA LUCHA puede terminar de varias formas: echar al rival fuera del campo, salir los dos, robar el jugg e intentar huir o marcar (pudiendo volver a la lucha), o que un arma activa derribe a uno de los dos.
- RF-14: DESPUÉS de robar el jugg, EL SISTEMA permite al corredor huir o marcar, y al rival volver a engancharlo.
- RF-15: CUANDO un corredor pierde el jugg en la lucha, EL SISTEMA lo aturde una piedra (1,5 s) sin representación gráfica.

## Requisitos no funcionales
- RNF-1: La lucha no puede dejar a un corredor bloqueado indefinidamente.
- RNF-2: Con la configuración por defecto, el equilibrio del motor debe mantenerse en el rango validado.

## Casos límite
- Ambos corredores caen o son golpeados por terceros durante la lucha.
- El jugg queda libre en medio de la lucha.
- Un corredor llega a la lucha cuando el otro ya está en el suelo: se permiten agarres de piernas y brazos, nunca de cabeza.
- Falta con el jugg cerca de la base: el tanto puede anularse si el árbitro lo considera.

## Fuera de alcance
- Modelar el árbitro y sus decisiones.
- Faltas graves con expulsión.

## Dudas abiertas
- Ninguna pendiente.

## Criterios de finalización
- Dos corredores pueden disputar el jugg y el resultado depende de sus atributos y estilo.
- Se registran faltas y sus consecuencias.
- La animación distingue la lucha.
