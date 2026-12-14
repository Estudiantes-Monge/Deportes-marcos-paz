import pandas as pd

# 1. Leer la tabla CSV con los deportes de Marcos Paz
df = pd.read_csv("talleres_marcos_paz.csv")

# 2. Calcular porcentaje de ocupación (evitando dividir por cero)
df["ocupacion_pct"] = df.apply(
    lambda row: round((row["inscriptos"] / row["cupo"]) * 100, 1) if row["cupo"] > 0 else 0.0,
    axis=1,
)

# 3. Calcular demanda total
df["demanda_total"] = df["inscriptos"] + df["lista_espera"]

# 4. Ordenar de mayor a menor lista de espera
df_ordenado = df.sort_values(by="lista_espera", ascending=False)

# 5. Mostrar resumen en consola
print("Top deportes con mayor lista de espera en Marcos Paz:")
print(df_ordenado[["taller", "barrio", "ocupacion_pct", "lista_espera"]].head(5))

# 6. Guardar resultados en JSON para la pantalla
df_ordenado.to_json("resultados.json", orient="records", force_ascii=False, indent=2)
print("\nListo! Se creo el archivo 'resultados.json'.")