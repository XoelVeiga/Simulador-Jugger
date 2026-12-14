# Specs

Cada característica vive en `specs/NNN-nombre/`.

- **Specs retrospectivas (001-014)**: documentan lo ya implementado antes de adoptar el flujo SDD. Solo se guarda `spec.md`, con estado «implementada»; no se rehacen plan ni tareas.
- **Specs nuevas**: a partir de ahora, cada característica nueva sigue el flujo completo (spec → clarificación → plan → tareas → implementación → validación).
- **Adaptaciones**: los retoques de calibración o de comportamiento pedidos expresamente sobre algo existente no abren spec nueva salvo que cambien el QUÉ de forma sustancial; en ese caso se actualiza la spec correspondiente.

Orden cronológico: 001 es la primera implementación (v1) y el número crece con el tiempo.

- **015-020**: características de juego de la v3 (lucha de corredores, velocidad individual,
  expertise, salida del campo, flanqueo y métricas de partido).
- **021-034**: herramientas de análisis y calidad (tests, exportación por partido, IC,
  escenarios, timeline de eventos, A/B, barrido, torneo, vídeo, selección de jugador,
  Jugg de Oro, faltas de arma, sustituciones y QoL). Todas implementadas y verificadas.
- **035**: rendimiento, persistencia y accesibilidad de la v3.1 (lotes troceados,
  historial persistente, semilla reproducible, validación, IC de la diferencia,
  PNG, atajos y glosario). Implementada.
- **036**: roles del kette limitados a «zonear» o «matar», con el nuevo rol «matar»
  (prioriza al rival de su línea y después la prioridad de pineo, pero para derribar).
  Implementada.
- **037**: repliegue en inferioridad (de equipo o local): los armados kitean hacia su
  base para ganar tiempo. Implementada.
