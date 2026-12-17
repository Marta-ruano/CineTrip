"""Descarga, limpia y carga el catálogo de CineTrip en SQLite."""
import json
import sqlite3
import sys
from pathlib import Path
import pandas as pd
import wikidata

DATA = Path(__file__).parent / "data"
BD = DATA / "cinetrip.db"
COPIA = DATA / "rodajes.json"


def transformar(filas):
    tabla = pd.DataFrame(filas, columns=["obra", "lugar", "nombre", "lat", "lon", "fuente"])
    tabla["nombre"] = tabla["nombre"].str.strip()
    for columna in ["lat", "lon"]:
        tabla[columna] = pd.to_numeric(tabla[columna], errors="coerce")
    validas = tabla.lat.between(-90, 90) & tabla.lon.between(-180, 180)
    tabla = tabla[validas & tabla.nombre.ne("")]
    return tabla.drop_duplicates(["obra", "lugar"])


def cargar(titulos, tabla):
    lugares = tabla.drop_duplicates("lugar")[["lugar", "nombre", "lat", "lon"]]
    enlaces = tabla[["obra", "lugar", "fuente"]]
    with sqlite3.connect(BD) as db:
        db.execute("PRAGMA foreign_keys=ON")
        db.execute("BEGIN")
        db.execute("DROP TABLE IF EXISTS rodajes")
        db.execute("DROP TABLE IF EXISTS obras")
        db.execute("DROP TABLE IF EXISTS lugares")
        db.execute("CREATE TABLE obras(id TEXT PRIMARY KEY, titulo TEXT, alias TEXT)")
        db.execute("CREATE TABLE lugares(id TEXT PRIMARY KEY, nombre TEXT, lat REAL, lon REAL)")
        db.execute("""CREATE TABLE rodajes(
            obra TEXT REFERENCES obras(id), lugar TEXT REFERENCES lugares(id),
            fuente TEXT, PRIMARY KEY (obra, lugar))""")
        db.executemany("INSERT INTO obras VALUES (:id,:title,:alias)", titulos)
        db.executemany("INSERT INTO lugares VALUES (?,?,?,?)", lugares.itertuples(index=False, name=None))
        db.executemany("INSERT INTO rodajes VALUES (?,?,?)", enlaces.itertuples(index=False, name=None))
    print(f"{len(titulos)} títulos, {len(lugares)} lugares, {len(enlaces)} relaciones.")


if __name__ == "__main__":
    titulos = json.loads((DATA / "titulos.json").read_text(encoding="utf8"))
    usar_copia = "--local" in sys.argv
    if usar_copia:
        filas = json.loads(COPIA.read_text(encoding="utf8"))
    else:
        print("Descargando rodajes y coordenadas de Wikidata...")
        filas = wikidata.extraer([obra["id"] for obra in titulos])
    tabla = transformar(filas)
    if len(tabla.obra.unique()) != len(titulos):
        sys.exit("Faltan datos. Se conserva la base anterior. Prueba python etl.py --local")
    cargar(titulos, tabla)
    if not usar_copia:
        COPIA.write_text(json.dumps(filas, ensure_ascii=False, indent=2), encoding="utf8")
