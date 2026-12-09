# Constitución — Simulador de Estrategias de Jugger

Principios innegociables. Toda spec, plan y tarea debe cumplirlos.

1. **Simplicidad primero**: HTML, CSS y JavaScript puros. Sin dependencias, frameworks ni build. Todo debe funcionar abriendo el HTML con doble clic (`file://`).
2. **La spec manda**: nada se implementa si no está en la spec activa. Si falta una decisión, se para y se pregunta.
3. **Motor separado de interfaz**: el motor de simulación no toca el DOM. La interfaz solo lo orquesta y dibuja.
4. **Determinismo**: con la misma semilla y configuración, el partido debe dar exactamente lo mismo. La timeline, la depuración y los tests dependen de ello.
5. **Validación como puerta**: ningún cambio se da por bueno sin comprobar la sintaxis y medir el comportamiento con un arnés headless. Prohibido avanzar con una regresión conocida.
6. **El reglamento como referencia**: las reglas salen del reglamento de Jugger 7.0. Cuando haya datos del juego real, el equilibrio se calibra contra ellos y no se inventa.
7. **Idioma**: identificadores de código en inglés; interfaz y documentación en español.
8. **No se rompe lo publicado**: v1 y v2 se conservan. Los cambios van a la versión activa (v3) salvo petición expresa.
