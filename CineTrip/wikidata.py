"""Consultas a la API abierta de Wikidata. No se necesita una clave."""
import json
import re
from urllib.parse import urlencode
from urllib.request import Request, urlopen

URL = "https://www.wikidata.org/w/api.php?"
AGENTE = "CineTrip/4.0 (educational film locations; https://github.com/Marta-ruano)"


def consultar(**parametros):
    url = URL + urlencode({**parametros, "format": "json"})
    peticion = Request(url, headers={"User-Agent": AGENTE})
    with urlopen(peticion, timeout=20) as respuesta:
        datos = json.load(respuesta)
    if "error" in datos:
        raise ValueError(datos["error"])
    return datos


def buscar(texto):
    resultados = {}
    for idioma in ["es", "en"]:
        datos = consultar(action="wbsearchentities", search=texto, language=idioma,
                          uselang="es", limit=20)
        for elemento in datos["search"]:
            descripcion = elemento.get("description", "")
            if not re.search("película|serie|film|movie|sitcom|documental|anime|telenovela", descripcion, re.I):
                continue
            if re.match("personaje|episodio|actor|actriz|director|videojuego|banda sonora|álbum|canción", descripcion, re.I):
                continue
            codigo = elemento["id"]
            resultados[codigo] = {"id": codigo, "label": elemento["label"], "description": descripcion}
    return list(resultados.values())


def entidades(ids):
    datos = {}
    # Wikidata admite varios identificadores en la misma petición.
    for i in range(0, len(ids), 40):
        grupo = "|".join(ids[i:i+40])
        respuesta = consultar(action="wbgetentities", ids=grupo,
                              props="labels|descriptions|claims", languages="es|en|mul")
        datos.update(respuesta["entities"])
    return datos


def valores(entidad, propiedad):
    resultado = []
    for dato in entidad.get("claims", {}).get(propiedad, []):
        valor = dato["mainsnak"].get("datavalue", {}).get("value")
        if dato.get("rank") != "deprecated" and isinstance(valor, dict):
            resultado.append(valor)
    return resultado


def nombre(entidad):
    for idioma in ["es", "en", "mul"]:
        if idioma in entidad.get("labels", {}):
            return entidad["labels"][idioma]["value"]
    return entidad["id"]


def extraer(ids):
    obras = entidades(ids)
    relaciones = []
    for obra in ids:
        if "missing" in obras[obra]:
            raise ValueError("No existe la obra " + obra)
        # P915 = lugar de rodaje. No es el lugar donde transcurre la historia.
        for valor in valores(obras[obra], "P915"):
            relaciones.append((obra, valor["id"], "Wikidata P915"))
        if obra == "Q79784":
            # Friends: estudio contrastado por separado. Referencia en README.
            relaciones.append((obra, "Q16683162", "Los Angeles Times / Wikidata"))

    lugares = entidades(sorted({lugar for _, lugar, _ in relaciones}))
    filas = []
    for obra, lugar, fuente in relaciones:
        sitio = lugares[lugar]
        # P625 = coordenadas. Algunos registros carecen de ellas.
        puntos = valores(sitio, "P625")
        punto = puntos[0] if puntos else {}
        filas.append({"obra": obra, "lugar": lugar, "nombre": nombre(sitio),
                      "lat": punto.get("latitude"), "lon": punto.get("longitude"),
                      "fuente": fuente})
    return filas
