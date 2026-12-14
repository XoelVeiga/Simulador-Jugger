# Simulador de Estrategias de Jugger

Herramientas para simular y comparar estrategias de Jugger (reglamento español 7.0).

## Contenido

| Archivo | Tipo | Descripción |
|---------|------|-------------|
| `jugger_simulador_v3.html` | **Recomendado** | Simulador visual completo: kiting, roles específicos, corredor táctico, remada y lanzamiento. |
| `jugger_simulador_v2.html` | Versión anterior | Motor continuo con piedras, pineos y reglas base. Se conserva como referencia. |
| `jugger_simulador.html` | Primera versión | Motor simplificado inicial. |
| `simulador_jugger.py` | Alternativa | Simulador de consola en Python (trabaja por equipo, no por jugador). |
| `Reglamento 7-0.pdf` | Referencia | Reglamento oficial usado como base. |

---

## 1. Simulador visual v3 (recomendado)

**Cómo usar:**
1. Doble clic en `jugger_simulador_v3.html`
2. Se abre en el navegador (Chrome, Edge, Firefox…)
3. Configura duración, número de simulaciones y condición de victoria
4. Ajusta **cada jugador**: arma, estilo, rol y carril
5. Pulsa **▶ Ejecutar simulaciones** o **🎬 Ver un partido (visual)**

**Qué incluye:**
- Campo de 40 × 20 m con esquinas recortadas, bases y 4 carriles
- **Configuración individual por jugador**: arma, estilo, rol, carril, velocidad y expertise
- **Expertise de arma**: 7 niveles por jugador (novato a élite); por defecto, competente
- **Velocidad individual** en km/h por jugador, opcional (vacío = automática)
- Número de simulaciones configurable (1–300)
- Duración: **5, 7, 8, 10, 12 o 15 minutos**
- Velocidad de animación: **0,1× · 0,25× · 0,5× · 1× · 2× · 4×**
- Condición de victoria por **diferencia de puntos** o por **máximo de puntos**, lo que ocurra antes (o el final del tiempo)
- Gráfica de victorias, gráfica de puntos por simulación e historial de experimentos
- Reproducción animada de un partido en tiempo real
- **Timeline**: pausa/reanudar, retroceder y avanzar (±5 s) y saltar a cualquier momento del partido
- **Marcadores de eventos** en la timeline (punto, derribo, pineo, doble pineo, lucha, remada, falta) con filtros y salto al hacer clic
- **Jugg de Oro**: desempate a primer punto cuando el tiempo acaba en empate (o terminar en empate, configurable)
- **Escenarios guardados** en el navegador (localStorage) con exportación/importación JSON y copia de equipo
- **Sustituciones**: sexto jugador reserva opcional que solo entra si un titular empieza abajo por falta grave
- **Selección de jugador**: clic en el campo para ver su ficha (rol, estilo, carril, expertise, velocidad, objetivo y relaciones)
- **Comparador A/B**, **barrido de parámetros**, **torneo round-robin** e **importación de análisis de vídeo**
- **Exportación**: CSV agregado, CSV por partido, JSON completo del lote y **PNG** del campo y de las gráficas
- **Lotes troceados** con barra de progreso y cancelación, sin congelar la pestaña
- **Historial persistente** en el navegador (hasta 40 experimentos), con exportación JSON y borrado
- **Semilla editable** del partido visual (reproducible) y **validación** de escenarios/configuraciones
- El **partido visual se reinicia solo** al cambiar cualquier parámetro (equipos, duración, reglas…), manteniendo la semilla
- **Atajos de teclado**: espacio (pausa), ←/→ (±5 s), R (reiniciar partido), Esc (cerrar ficha)

### Funciones de análisis

| Función | Qué hace |
|---------|----------|
| **Intervalo de confianza** | Wilson 95 % sobre el % de victorias de cada equipo |
| **Comparador A/B** | Compara dos experimentos del historial sin re-simular (Δ por métrica, IC 95 % de la diferencia y aviso de muestra pequeña) |
| **Barrido de parámetros** | Curva de victorias al variar expertise/velocidades/precisión del kette, con IC |
| **Torneo round-robin** | Enfrenta todos los escenarios guardados y el actual, por ambos lados |
| **Análisis de vídeo** | Compara un JSON de métricas reales con el último lote simulado |

### Tests

Suite reproducible dentro del repositorio, sin npm ni navegador:

```bash
node --test
```

Carga el primer bloque `<script>` del HTML con `vm` y comprueba determinismo,
terminación, coherencia de métricas, equidad, calibración del kette, corredor
activo, Jugg de Oro, reservas, eventos de la timeline, intervalos de confianza
(Wilson y diferencia) y validación de configuraciones. Ver `tests/README.md`.

### Reglas implementadas

- **Tiempo continuo** dividido en *piedras* de 1,5 s.
- **Punto**: al marcar, el jugg vuelve al centro y todos los jugadores se recolocan.
- **Penalización**: 5 piedras (8 si te derriba el kette). Arrodillado no se mueve ni ataca.
- **Pineo**: inmoviliza a un jugador derribado; tras despinear debe servir una piedra extra. El kette **no puede** pinear. Los duales pueden pinear a 2 a la vez.
- **Prioridad de pineo**: se pinea primero al rival más letal (armas cortas, escudos y duales), como recomienda la teoría.
- **Armas y alcance**:

  | Arma | Alcance | Notas |
  |------|---------|-------|
  | Kette | 3,00 m | No pinea; remada muy corta; penaliza 8 piedras |
  | Mandoble | 1,40 m | Mucho alcance, poca defensa a corta distancia |
  | Q-tip | 1,40 m | Alcance y buena velocidad |
  | Stab | 1,10 m | Intermedio |
  | Escudo | 0,85 m | Muy buena defensa; mejor contra el kette |
  | Duales | 0,85 m | Dos espadas cortas; única arma que pinea a 2 |

- **Composición**: 1 corredor obligatorio, máximo 1 kette; el resto, combinación libre.
- **Lucha de corredores** (reglamento 5.8): los corredores pueden agarrarse, empujarse y hacer hand-off. Puede acabar echando al rival fuera, saliendo los dos, robando el jugg (y huyendo o marcando) o porque un arma activa derribe a uno. Al perder el jugg se queda aturdido una piedra. Las faltas son siempre 5 piedras; si son graves, el infractor empieza abajo el siguiente punto.
- **Salida del campo**: hay un margen exterior visible. Permanecer fuera más de 0,8 s cuenta 5 piedras en vez de 8, aunque te persiga el kette; el corredor puede usarlo para ahorrarse la penalización del kette. El jugg también puede salir: quien lo saca recibe 5, y el corredor puede ir a por él sin penalización y debe volver por el camino más corto.
- **Faltas de arma**: un golpe con fuerza desmesurada sanciona al atacante con 5 piedras (el rival no cae); el 15 % son graves y el infractor empieza abajo el siguiente punto. Los estilos agresivo/presión y el kette arriesgan más.
- **Expertise de arma**: cada jugador tiene un nivel (novato, aprendiz, básico, competente, avanzado, experto, élite) que modifica acierto, ritmo de golpeo y bloqueo. El corredor no la tiene (no porta armas).
- **Flanqueo**: cada jugador tiene orientación y gira para encarar la amenaza más cercana. Golpear por el lado ciego o la espalda reduce el bloqueo y aumenta el acierto; por la espalda es prácticamente seguro. Un 2v1 bien colocado supera dos ataques frontales.
- **Métricas del lote**: duelos por arma, pineos dados/recibidos, pineos dobles, posesión del jugg, remadas y desplazamiento, duración media del punto, puntos por posesión, superioridad numérica y dominio territorial. Se exportan a CSV.
- **Resultado de duelo en el campo**: texto flotante durante 3 piedras («gana» en el color del equipo ganador o «dobles»).
- **Corredor con el jugg**: no avanza si tiene un arma rival delante y ningún compañero que lo acompañe; como mucho busca la pelea con el corredor rival.
- **Jugg**: solo el corredor puede cogerlo, llevarlo y lanzarlo. El resto lo mueve golpeándolo (*remar*).
- **Lanzamiento**: el corredor lanza el jugg para escapar de una pinza, dando prioridad a un compañero vivo que pueda pinear, luego a un compañero vivo, luego a uno que vaya a levantarse y, si no, al campo rival lo más lejos posible.
- **2 contra 1**: la pareja suele ganar y el solitario cae.
- **En duelo** (rival armado a distancia de golpe) un jugador armado se mueve al 80 % de su velocidad. Kette 1v1: 73,6 % normal y 62,0 % contra antiquete.
- **Repliegue en inferioridad**: si su equipo tiene menos armados en pie, o hay más rivales que compañeros a 7 m, el jugador cede terreno hacia su base solo cuando entran en su distancia de seguridad (0,1 m fuera de lo que llega su golpe: alcance del arma + 0,65 m) y reaccionando al momento, golpeando si le alcanzan. En la base planta cara. Si nadie le amenaza, puede pinear o remar lo que tenga a 7 m. Amenazado, suelta el pineo; el perseguidor del jugg no se repliega.

### Kiting (distancia óptima)

Cada arma busca su distancia de combate:

- Las **armas largas** (kette, mandoble, Q-tip, stab) retroceden y orbitan para atacar desde fuera del alcance rival.
- Las **armas cortas** (escudo, duales) deben entrar y pelear cuerpo a cuerpo.
- Atacar desde fuera del alcance del rival reduce su bloqueo, pero la cadena también sufre al cuerpo a cuerpo: el **kette gana ~74 % de los duelos 1v1 contra un rival normal y ~62 % si ese rival juega de antiquete** (especialista anti-kette).
- El kette es el mejor manteniendo la distancia, pero **no puede pinear** y su remada es muy corta: domina el duelo, no el partido por sí solo.

### Roles específicos

Basados en la teoría de PlayJugger (ver fuentes al final):

| Rol | Para qué sirve |
|-----|----------------|
| **Zonear** | Amenaza a los rivales más cercanos: 3 desde un carril interior (L2/L3) y 1 desde un exterior. Ideal para kettes. |
| **Matar** | Solo para el kette: mata al rival de su misma línea; después sigue la prioridad de pineo, pero para derribar. Rinde mejor en carriles exteriores. |
| **Antiquete** | Frena al kette rival y gana tiempo sin arriesgar. Suele ser el escudo o los duales. |
| **Escolta de kette** | Se pega al kette para protegerlo e interceptar amenazas. |
| **Escolta de antiquete** | Se pega al antiquete y lo apoya en su trabajo. |
| **Líbero** | No tiene pareja fija: ataca si hay ventaja numérica y defiende si no la hay. |

El rol se puede cambiar jugador a jugador, independientemente del arma y del estilo,
salvo el kette, que solo puede elegir **Zonear** o **Matar**.

### Roles del corredor

El corredor tiene funciones propias, distintas de las de los jugadores armados:

| Rol | Para qué sirve |
|-----|----------------|
| **Correr** | Busca el jugg y marca; retrocede si va sin apoyo. |
| **Apoyar** | Acompaña la jugada cerca de la línea y recibe lanzamientos. |

### Corredor táctico

El corredor ya no corre a lo loco:

- **Sin jugg**: se queda cerca de su base y solo va a por el jugg si está cerca y no hay peligro, o si tiene apoyo.
- **Con jugg y sin apoyo**: retrocede a campo propio en vez de morir solo.
- **Con jugg y con apoyo**: avanza, rodea al rival que le corta la carrera y busca la base.
- **Si el rival lleva el jugg**: se coloca entre el portador y su base para defender, o lo intercepta.
- **Si lo acorralan**: lanza el jugg (con la prioridad de compañeros descrita arriba).

### Remada y persecución

- Si el corredor cae (o está lejos del jugg), el equipo asigna un **remador**: el jugador libre más cercano va a golpear el jugg. Se marca con un **anillo ámbar discontinuo**.
- La remada **no es exacta**: el jugg se desplaza de forma muy variable, a veces un palmo y a veces varios metros, con sesgo hacia un pineo cercano (para pinear y controlar el jugg a la vez) o hacia la zona media. Una **flecha ámbar** muestra el último desplazamiento.
- **No se rema con un rival encima**: cuanto más cerca hay un enemigo que no sea corredor, menos probable es rematar. El estilo decide el riesgo: agresivo y presión se arriesgan; defensivo y apoyo apenas.
- Si el corredor rival lleva el jugg, el equipo asigna **un solo perseguidor** (preferentemente el kette, por su alcance). El resto sigue combatiendo y pineando, en vez de abandonar la línea.

### Pineo táctico

- No se pinea nada más derribar: se busca el pineo cuando el rival está a punto de levantarse (3 piedras o menos), para aprovechar ese tiempo en otras cosas del campo.
- Un mismo caído no puede ser pineado por dos jugadores a la vez.
- **Pineo doble (2P)**: un jugador mantiene el pineo de un rival mientras un compañero amenaza a otro caído cercano, listo para golpearlo en cuanto se levante. El amenazado decide al levantarse: atacar al que lo amenaza, escapar o seguir con otras tareas. Quien hace el pineo doble gana un golpe de ventaja.
- Visualmente: el caído pineado se pinta en ámbar, con la etiqueta **PIN** y un **tether discontinuo** hasta quien lo pinea. El pineo doble usa un **tether naranja + 2P**.
- El corredor nunca se queda parado en la base: si no hay una acción mejor, patrulla o acompaña la jugada.

### Carriles

Los carriles se ven desde cada equipo: el **carril 1 del equipo 1 es el de arriba** y el **carril 1 del equipo 2 es el de abajo**. La colocación importa.

### Velocidades

En picos de equipos top: **corredores 22-27 km/h** y **jugadores armados 16-21 km/h**. Son velocidades máximas, no constantes. Se pueden regular con los dos campos de la interfaz; por defecto quedan en 23,4 y 18,3 km/h.

### Estilos de juego (por jugador)

| Estilo | Efecto |
|--------|--------|
| **Agresivo** | Más ataque y ritmo, menos defensa |
| **Defensivo** | Más bloqueo y algo más de alcance defensivo |
| **Equilibrado** | Sin ventajas ni desventajas |
| **Apoyo** | Prioriza bloquear y ayudar |
| **Presión** | Más velocidad y presión, defensa baja |

---

## Prueba rápida sugerida

1. Pon `50` simulaciones y duración `10 min`
2. Equipo 1 con preset **Equilibrado**, Equipo 2 con **Defensivo**
3. Pulsa **▶ Ejecutar simulaciones** y revisa la gráfica y el historial
4. Cambia el **rol** de un jugador concreto (por ejemplo, escudo de líbero a antiquete) y vuelve a simular
5. Prueba composiciones: 4 mandobles contra 4 escudos, un equipo "anti-kette", o un kette con dos escoltas

---

## Validación del motor

- **Equipos idénticos: ~50/50** (50,4 % global en ~1100 partidos; las tandas oscilan 45-52 %, sin sesgo sistemático).
- Todas las simulaciones terminan (sin bloqueos).
- **Duelos 1v1** (400 por rival): el kette gana de media **73,6 %** contra un oponente normal y **62,0 %** si el oponente juega de antiquete. Sigue siendo el mejor duelista, pero no es invencible.
- **Armas** (5v5: corredor, mandoble, Q-tip y escudo fijos; solo cambia la cuarta posición; 400 partidos por cruce, por los dos lados): kette **96 %**, Q-tip 49 %, mandoble 47 %, stab 47 %, duales 31 %, escudo 29 %. Un equipo con kette gana casi siempre a otro que no lo lleva.
- **Estilos** (los cinco jugadores con el mismo, 400 partidos por cruce): apoyo 62 %, defensivo 58 %, equilibrado 54 %, agresivo 43 %, presión 32 %; el cruce más desigual es 76-24.
- **2 contra 1**: la superioridad numérica ayuda, pero no lo garantiza: un kette que mantiene la distancia puede imponerse a una pareja de armas cortas.
- **Remada**: con el corredor caído, el jugg avanza 3–31 m hacia la base rival del equipo que rema (o se marca punto y vuelve al centro).
- **Corredor táctico**: sin apoyo retrocede (20 → 15,2–15,8 m); con apoyo avanza (20 → 21,6–21,9 m).
- **Expertise**: novato contra élite con la misma arma pierde ~90 % de los duelos (élite gana ~90 %); el nivel medio es neutro y conserva el equilibrio validado.
- **Velocidad individual**: un escudo fijado a 30 km/h se mueve exactamente a 30 km/h.
- **Salida del campo**: con un kette cerca, el corredor sale, aguanta y sirve 5 piedras (no 8).
- **Lucha de corredores**: se producen robos de jugg, aturdimientos de una piedra y faltas (5); las graves mandan al jugador abajo el siguiente punto.
- **Faltas de arma**: aparecen de forma ocasional sin romper el equilibrio; el 15 % son graves y activan la reserva si el equipo tiene una.
- **Jugg de Oro**: con empate al final del tiempo y desempate activo, el primer punto decide y el partido termina en ese instante.
- **Reservas**: la reserva solo entra cuando un titular debe empezar abajo por falta grave, ocupa su carril y vuelve al banquillo al punto siguiente.
- **Repliegue** (0,1 m fuera del golpe rival): el equipo que se repliega contra otro idéntico que no lo hace gana el 52,8 % (kette, mandoble, Q-tip, escudo), el 73,5 % (sin kette) y el 52,7 % (armas cortas con kette); 800 partidos por caso, ±3,5. Equipos idénticos: 50,5 %.
- **Reproducibilidad**: `node --test` valida determinismo, equidad, kette, terminación, corredor, Jugg de Oro, reservas y eventos.

### Hallazgos iniciales

- El **kette domina el duelo individual**, pero no puede pinear ni remar bien: su valor está en ganar la línea, no en marcar.
- El **escudo** aporta defensa y pineo y rinde bien (53–64 %), pero no domina, y pierde el 1v1 contra el kette.
- Los **duales** son un arma marginal individualmente, como en la realidad (apenas un duales entre los mejores equipos y con pocos minutos). Su doble pineo los hace fuertes solo si se apilan varios; con una unidad su aporte es limitado.
- Las **armas largas** castigan a las cortas si mantienen la distancia; las cortas deben entrar y aprovechar el cuerpo a cuerpo.
- La **colocación por carriles** influye: un escudo cerca del carril central rinde más que en un carril exterior.
- Los **roles** cambian el comportamiento: el antiquete frena al kette, los escoltas protegen a kette o antiquete, el líbero se adapta y el zonear amenaza el área con los 3 rivales más cercanos.

## Fuentes de la teoría

- PlayJugger — *TEORÍA del JUGGER: táctica, estrategia y conceptos clave*  
  https://www.youtube.com/watch?v=KaEM4cpYBII
- PlayJugger — *TEORÍA del JUGGER 2: toma de decisiones, riesgo/recompensa*  
  https://www.youtube.com/watch?v=bSBXvEgEzvY

Conceptos aplicados: área de efecto, actitud ofensiva/defensiva, conexiones y bloques, roles (zonear, antiquete, escoltas, líbero y roles propios del corredor), kiting, riesgo/recompensa, prioridad del corredor, remada y prioridad de lanzamiento.

---

*Simulador creado para análisis de estrategias de Jugger.*
