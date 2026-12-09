# Spec 032 — Sanciones graves de armas

Estado: implementada
## Contexto y objetivo
El reglamento sanciona la fuerza desmesurada con armas. Hoy las faltas solo existen en la lucha de corredores. Se añade la posibilidad de que un golpe con arma sea falta, con 5 piedras y posibilidad de sanción grave.

## Usuarios
Entrenadores que quieren un juego más realista y analistas que estudian el coste de la agresividad.

## Historias de usuario
- HU-1. Como entrenador, quiero que la agresividad tenga un coste en faltas.
- HU-2. Como analista, quiero medir cuántas faltas de arma produce cada estilo.

## Requisitos funcionales
- RF-1: CUANDO un golpe con arma impacta, EL SISTEMA puede sancionarlo como falta por fuerza desmesurada.
- RF-2: LA probabilidad de falta depende del estilo (agresivo y presión, más) y del arma (kette, algo más).
- RF-3: UNA falta de arma penaliza al atacante con 5 piedras y no derriba al objetivo.
- RF-4: UNA fracción de las faltas es grave y hace que el atacante empiece abajo el siguiente punto.
- RF-5: EL SISTEMA cuenta faltas de arma y faltas graves en las métricas del lote.
- RF-6: EL SISTEMA registra la falta en la timeline.
- RF-7: LA falta no se aplica a los golpes dobles ni a los ataques sin impacto.
- RF-8: LA probabilidad es baja para no alterar el equilibrio validado.

## Requisitos no funcionales
- RNF-1: El equilibrio por defecto se mantiene dentro de las tolerancias.
- RNF-2: La falta no rompe el determinismo.
- RNF-3: El coste computacional es despreciable.

## Casos límite
- El atacante ya está cayendo por un golpe doble: no se contabiliza falta adicional.
- El atacante comete falta y el objetivo queda en pie: el jugg no se suelta.
- Falta grave en el último punto: no hay siguiente punto, no se aplica.

## Fuera de alcance
- Arbitraje subjetivo, tarjetas o expulsiones.
- Faltas por empujones fuera del combate con armas.

## Criterios de finalización
- Se producen faltas de arma con una frecuencia baja y plausible.
- Las faltas restan 5 piedras al atacante y no derriban al objetivo.
- Las métricas y la timeline reflejan las faltas.
