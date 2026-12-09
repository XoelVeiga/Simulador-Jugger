import random
import sys

def bienvenida():
    print("=" * 60)
    print("SIMULADOR DE ESTRATEGIAS DE JUGGER")
    print("=" * 60)
    print("Compara diferentes estrategias en simulaciones múltiples")
    print()

def obtener_entero(mensaje, min_val=1, max_val=100):
    """Obtiene un número entero válido del usuario"""
    while True:
        try:
            val = int(input(mensaje))
            if min_val <= val <= max_val:
                return val
            print(f"Por favor, ingresa un número entre {min_val} y {max_val}")
        except ValueError:
            print("Por favor, ingresa un número válido")

def obtener_estrategia(mensaje):
    """Obtiene una estrategia válida del usuario"""
    estrategias = ["aggressive", "defensive", "balanced", "support", "rush"]
    while True:
        val = input(mensaje).lower().strip()
        if val in estrategias:
            return val
        print(f"Estrategia no válida. Elige de: {', '.join(estrategias)}")

def role_speed(strategy):
    """Devuelve la configuración de velocidad por rol para cada estrategia"""
    speeds = {
        "aggressive": {"corredor": 3.0, "kette": 2.0, "escudo": 1.0},
        "defensive": {"corredor": 1.5, "kette": 1.8, "escudo": 2.5},
        "balanced": {"corredor": 2.0, "kette": 2.0, "escudo": 2.0},
        "support": {"corredor": 1.8, "kette": 2.5, "escudo": 1.5},
        "rush": {"corredor": 3.5, "kette": 1.5, "escudo": 0.8}
    }
    return speeds[strategy]

def crear_jugadores(strategy1, strategy2):
    """Crea los jugadores para ambas equipos según sus estrategias"""
    speeds1 = role_speed(strategy1)
    speeds2 = role_speed(strategy2)
    
    # Tipico Jugger: 5 jugadores por equipo (roles típicos)
    roles = ["corredor", "kette", "escudo", "kette", "escudo"]
    
    equipo1 = []
    equipo2 = []
    
    for i in range(5):
        rol = roles[i]
        # Velocidad basada en estrategia con algo de variación aleatoria
        vel1 = speeds1[rol] + random.uniform(-0.3, 0.3)
        vel2 = speeds2[rol] + random.uniform(-0.3, 0.3)
        
        equipo1.append({
            "rol": rol,
            "vel": max(0.5, vel1),  # Mínimo 0.5
            "vida": True,
            "puntos": 0
        })
        equipo2.append({
            "rol": rol,
            "vel": max(0.5, vel2),
            "vida": True,
            "puntos": 0
        })
    
    return equipo1, equipo2

def simular_enfrentamiento(equipo1, equipo2, duracion=600):
    """Simula un enfrentamiento entre dos equipos"""
    tiempo = 0
    supervivencia1 = 0
    supervivencia2 = 0
    puntos1 = 0
    puntos2 = 0
    
    while tiempo < duracion and (any(p["vida"] for p in equipo1) and any(p["vida"] for p in equipo2)):
        tiempo += 1
        
        # Team 1 ataca a Team 2
        for j1, j1_player in enumerate(equipo1):
            if not j1_player["vida"]:
                continue
            prob_impacto = j1_player["vel"] / 10.0
            vivos2 = [j2 for j2 in equipo2 if j2["vida"]]
            if vivos2:
                objetivo = random.choice(vivos2)
                if random.random() < prob_impacto * 0.1:
                    objetivo["vida"] = False
        
        # Team 2 ataca a Team 1
        for j2, j2_player in enumerate(equipo2):
            if not j2_player["vida"]:
                continue
            prob_impacto = j2_player["vel"] / 10.0
            vivos1 = [j1 for j1 in equipo1 if j1["vida"]]
            if vivos1:
                objetivo = random.choice(vivos1)
                if random.random() < prob_impacto * 0.1:
                    objetivo["vida"] = False
    
    # Contar resultados después de la simulación
    vivos1 = [p for p in equipo1 if p["vida"]]
    vivos2 = [p for p in equipo2 if p["vida"]]
    supervivencia1 = len(vivos1)
    supervivencia2 = len(vivos2)
    # Calcular puntos: los corredores valen más (3 puntos) que los demás (1 punto)
    puntos1 = sum(3 if p["rol"] == "corredor" else 1 for p in vivos1)
    puntos2 = sum(3 if p["rol"] == "corredor" else 1 for p in vivos2)
    
    return {
        "supervivencia1": supervivencia1,
        "supervivencia2": supervivencia2,
        "puntos1": puntos1,
        "puntos2": puntos2,
        "ganador": 1 if puntos1 > puntos2 else (2 if puntos2 > puntos1 else 0)
    }

def ejecutar_experimento(simulaciones, estrategia1, estrategia2):
    """Ejecuta el experimento completo con múltiples simulaciones"""
    resultados = []
    ganancias1 = 0
    ganancias2 = 0
    empates = 0
    
    print(f"\n{'='*60}")
    print(f"Ejecutando {simulaciones} simulaciones...")
    print(f"  Equipo 1: Estrategia '{estrategia1}'")
    print(f"  Equipo 2: Estrategia '{estrategia2}'")
    print(f"{'='*60}")
    
    for i in range(simulaciones):
        eq1, eq2 = crear_jugadores(estrategia1, estrategia2)
        resultado = simular_enfrentamiento(eq1, eq2)
        resultados.append(resultado)
        
        if resultado["ganador"] == 1:
            ganancias1 += 1
        elif resultado["ganador"] == 2:
            ganancias2 += 1
        else:
            empates += 1
        
        if (i+1) % 10 == 0 or i == simulaciones - 1:
            print(f"  Progreso: {i+1}/{simulaciones} simulaciones completadas")
    
    # Calcular estadísticas promedio
    avg_puntos1 = sum(r["puntos1"] for r in resultados) / simulaciones
    avg_puntos2 = sum(r["puntos2"] for r in resultados) / simulaciones
    avg_surv1 = sum(r["supervivencia1"] for r in resultados) / simulaciones
    avg_surv2 = sum(r["supervivencia2"] for r in resultados) / simulaciones
    
    return {
        "simulaciones": simulaciones,
        "estrategia1": estrategia1,
        "estrategia2": estrategia2,
        "ganancias1": ganancias1,
        "ganancias2": ganancias2,
        "empates": empates,
        "promedio_puntos1": avg_puntos1,
        "promedio_puntos2": avg_puntos2,
        "promedio_supervivencia1": avg_surv1,
        "promedio_supervivencia2": avg_surv2,
        "resultados": resultados
    }

def main():
    bienvenida()
    
    # Paso 1: Número de simulaciones (¡esto es clave!
    print("\nPASO 1: Configurar número de simulaciones")
    print("Este es el parámetro que pediste: 'el número de simulaciones debería ser seleccionado antes cada experimento'")
    simulaciones = obtener_entero("   ¿Cuántas simulaciones quieres ejecutar? (recomendado: 30): ", 1, 200)
    
    # Paso 2: Estrategias
    print("\nPASO 2: Configurar estrategias")
    print("   Estrategias disponibles:")
    print("   - aggressive: Mucho corredor, rápido, alta ofensiva")
    print("   - defensive: Mucho escudo, lento, alta supervivencia")
    print("   - balanced: Distribución equilibrada (1 corredor, 2 kette, 2 escudo)")
    print("   - support: Muchos kette, apoyo equilibrado")
    print("   - rush: Máximos corredores para penetración rápida")
    
    estrategia1 = obtener_estrategia("\n   Estrategia del Equipo 1: ")
    estrategia2 = obtener_estrategia("   Estrategia del Equipo 2: ")
    
    while estrategia1 == estrategia2:
        print("   ¡Las estrategias deben ser diferentes para comparar!")
        estrategia1 = obtener_estrategia("   Estrategia del Equipo 1: ")
        estrategia2 = obtener_estrategia("   Estrategia del Equipo 2: ")
    
    # Ejecutar experimento
    print("\n" + "="*60)
    print("Ejecutando simulación...")
    print("="*60 + "\n")
    
    resultado = ejecutar_experimento(simulaciones, estrategia1, estrategia2)
    
    # Mostrar resultados finales
    print("\n" + "="*60)
    print("=== RESULTADOS FINALES ===")
    print("="*60)
    print(f"\nConfiguración:")
    print(f"  Total de simulaciones: {resultado['simulaciones']}")
    print(f"  Equipo 1: {resultado['estrategia1']}")
    print(f"  Equipo 2: {resultado['estrategia2']}")
    
    print(f"\nEstadísticas principales:")
    print(f"  • Ganancias Equipo 1 ({resultado['estrategia1']}): {resultado['ganancias1']} de {resultado['simulaciones']} simulaciones ({resultado['ganancias1']/resultado['simulaciones']*100:.1f}%)")
    print(f"  • Ganancias Equipo 2 ({resultado['estrategia2']}): {resultado['ganancias2']} de {resultado['simulaciones']} simulaciones ({resultado['ganancias2']/resultado['simulaciones']*100:.1f}%)")
    print(f"  • Empates: {resultado['empates']} ({resultado['empates']/resultado['simulaciones']*100:.1f}%)")
    
    print(f"\nPromedios por simulación:")
    print(f"  • Equipo 1 promedio de puntos: {resultado['promedio_puntos1']:.2f}")
    print(f"  • Equipo 2 promedio de puntos: {resultado['promedio_puntos2']:.2f}")
    print(f"  • Equipo 1 promedio supervivencia: {resultado['promedio_supervivencia1']:.1f}/{5} jugadores ({resultado['promedio_supervivencia1']/5*100:.1f}%)")
    print(f"  • Equipo 2 promedio supervivencia: {resultado['promedio_supervivencia2']:.1f}/{5} jugadores ({resultado['promedio_supervivencia2']/5*100:.1f}%)")
    
    # Determinar mejor estrategia
    print("\n" + "!"*60)
    if resultado['ganancias1'] > resultado['ganancias2']:
        print(f">>> MEJOR ESTRATEGIA GENERAL: '{resultado['estrategia1']}'")
        print(f"   (Ganó {resultado['ganancias1']} simulaciones contra {resultado['ganancias2']} de la otra)")
    elif resultado['ganancias2'] > resultado['ganancias1']:
        print(f">>> MEJOR ESTRATEGIA GENERAL: '{resultado['estrategia2']}'")
        print(f"   (Ganó {resultado['ganancias2']} simulaciones contra {resultado['ganancias1']} de la otra)")
    else:
        print(">>> EMPATE: Ambas estrategias performan igualmente")
    print("!"*60)
    
    # Análisis adicional
    print(f"\nAnálisis profundo:")
    if resultado['promedio_puntos1'] > resultado['promedio_puntos2']:
        print(f"  • {resultado['estrategia1']} hace más puntos en promedio")
    else:
        print(f"  • {resultado['estrategia2']} hace más puntos en promedio")
    
    if resultado['promedio_supervivencia1'] > resultado['promedio_supervivencia2']:
        print(f"  • {resultado['estrategia1']} tiene mejor supervivencia de jugadores")
    else:
        print(f"  • {resultado['estrategia2']} tiene mejor supervivencia de jugadores")
    
    print("\n" + "="*60)
    print("Fin del análisis. Puedes correr nuevo experimento.")
    print("="*60)

if __name__ == "__main__":
    try:
        main()
        # Mantén la consola abierta después de terminar
        print("\n" + "="*50)
        input("Presiona Enter para cerrar esta ventana...")
    except KeyboardInterrupt:
        print("\n\nSimulación interrumpida por el usuario.")