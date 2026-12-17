"""API y servidor de la web de escritorio."""
import sqlite3
from pathlib import Path
from fastapi import FastAPI, HTTPException, Query, Path as Parametro
from fastapi.staticfiles import StaticFiles
from etl import BD, transformar
import wikidata

app = FastAPI(title="CineTrip")


@app.get("/api/peliculas")
def catalogo():
    if not BD.exists():
        raise HTTPException(503, "Ejecuta python etl.py para crear la base de datos.")
    with sqlite3.connect(BD) as db:
        db.row_factory = sqlite3.Row
        titulos = db.execute("SELECT id, titulo AS title, alias FROM obras ORDER BY rowid")
        salida = []
        for obra in titulos:
            lugares = db.execute("""
                SELECT l.id, l.nombre AS name, l.lat, l.lon, r.fuente
                FROM lugares l JOIN rodajes r ON r.lugar = l.id
                WHERE r.obra = ? ORDER BY r.rowid
            """, (obra["id"],))
            salida.append({**dict(obra), "places": [dict(l) for l in lugares]})
    return salida


@app.get("/api/buscar")
def buscar(q: str = Query(min_length=2, max_length=100)):
    try:
        return wikidata.buscar(q)
    except (OSError, ValueError, KeyError) as error:
        raise HTTPException(502, "No se pudo consultar Wikidata") from error


@app.get("/api/rodajes/{codigo}")
def rodajes(codigo: str = Parametro(pattern=r"^Q[1-9][0-9]{0,11}$")):
    try:
        datos = transformar(wikidata.extraer([codigo]))
    except (OSError, ValueError, KeyError) as error:
        raise HTTPException(502, "No se pudieron consultar los rodajes") from error
    datos = datos.rename(columns={"lugar": "id", "nombre": "name"})
    return datos[["id", "name", "lat", "lon", "fuente"]].to_dict("records")


app.mount("/", StaticFiles(directory=Path(__file__).parent / "static", html=True))
