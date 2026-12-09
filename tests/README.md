# Tests del motor

Suite reproducible del simulador v3. No necesita npm ni navegador: carga el
primer bloque `<script>` del HTML con `vm` y ejecuta `node:test`.

```bash
node --test
```

Desde la raíz del proyecto. Los tests comprueban:

- determinismo por semilla;
- terminación y coherencia de métricas;
- equidad con equipos idénticos;
- calibración del kette en 1v1 (normal y antiquete);
- que el corredor no se queda parado;
- Jugg de Oro;
- entrada de la reserva por sanción grave;
- registro de eventos de la timeline;
- intervalos de confianza Wilson y de la diferencia de proporciones;
- validación de configuraciones jugables e ilegales.

Las tolerancias cubren el ruido de muestras pequeñas. Si cambias el motor,
ejecuta la suite antes de dar el cambio por bueno.
