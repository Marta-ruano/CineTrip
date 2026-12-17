# CineTrip

Mapa de rodajes con datos abiertos. Proyecto de escritorio para ejecutar en local con Python 3.11 o 3.12.

## Ejecución en Mac

Descomprime el ZIP. En Terminal escribe cd seguido de un espacio, arrastra la carpeta CineTrip del ZIP nuevo a Terminal y pulsa Intro. Una vez dentro:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python etl.py
python -m uvicorn main:app --reload
```

Abre http://127.0.0.1:8000 en el navegador. La web necesita el servidor. No abras index.html directamente.
Para detener el servidor usa Control + C. Las siguientes veces basta con activar el entorno y ejecutar el último comando de arranque.

Si Wikidata no responde, puedes reconstruir SQLite con la descarga incluida ejecutando `python etl.py --local` en lugar de `python etl.py`. El ZIP también trae una base generada para la demo. Para actualizar los datos vuelve a ejecutar el ETL con conexión. No hay actualización automática.

## Cómo funciona

1. data/titulos.json define los siete identificadores, los nombres visibles y sus alias de búsqueda.
2. wikidata.py consulta la API de Wikidata. P915 enlaza obra y lugar de rodaje. P625 contiene latitud y longitud. No se usa la ubicación ficticia de la historia.
3. etl.py usa Pandas para normalizar nombres, convertir coordenadas a números, descartar valores ausentes o fuera de rango y quitar pares duplicados. data/rodajes.json guarda la extracción antes de la limpieza.
4. SQLite guarda obras, lugares y rodajes. Una obra puede grabarse en varios lugares, y un lugar puede aparecer en varias obras. La clave de rodajes combina obra y lugar. El ETL reconstruye esas tres tablas en una transacción.
5. main.py sirve la página y la API FastAPI. En http://127.0.0.1:8000/docs puedes probar /api/peliculas, /api/buscar y /api/rodajes/{codigo}.
6. static/mapa.js dibuja los puntos con Leaflet. Cada número agrupa lugares cercanos. Al pulsarlo verás sus nombres y títulos. Los botones de lugar bajo el mapa acercan la vista. static/buscar.js consulta primero el catálogo y, al enviar otra búsqueda, pide a Python que consulte Wikidata.

El catálogo fijo se lee de SQLite. Los resultados extra son consultas puntuales que no se guardan. La búsqueda filtra las descripciones en español e inglés y puede omitir títulos. El callejero y las consultas nuevas requieren internet. Los siete filtros y el mapa general funcionan con el servidor local sin conexión tras la instalación.

## Consulta SQL de ejemplo

Abre data/cinetrip.db con un visor SQLite o ejecuta `sqlite3 data/cinetrip.db` desde la carpeta del proyecto. Esta consulta muestra lugares que se repiten en varios títulos:

```sql
SELECT l.nombre, COUNT(*) AS total, GROUP_CONCAT(o.titulo, ', ') AS titulos
FROM rodajes r
JOIN obras o ON r.obra = o.id
JOIN lugares l ON r.lugar = l.id
GROUP BY l.id, l.nombre
HAVING COUNT(*) > 1
ORDER BY total DESC;
```

## Datos y limitaciones
FUENTES
Wikidata (CC0), https://www.wikidata.org/wiki/Property:P915 (rodaje)
y https://www.wikidata.org/wiki/Property:P625 (coordenadas).
Los identificadores Q de peliculas.js se consultan añadiéndolos a https://www.wikidata.org/wiki/
Los datos son una selección, no un registro exhaustivo. Un país, región o ciudad se representa por sus coordenadas generales, no por una dirección de rodaje.
Friends: la ficha no aportaba P915. Se ha añadido el estudio Warner Bros. de Burbank (Q16683162), no una coordenada exacta del plató.
https://www.latimes.com/entertainment-arts/tv/story/2020-02-21/friends-reunion-special-hbo-max-jennifer-aniston
Star Wars III corresponde al episodio III de 2005.
Natural Earth, Admin 0 Countries 1:50m, dominio público, https://www.naturalearthdata.com/
Callejero © colaboradores de OpenStreetMap, https://www.openstreetmap.org/copyright
Leaflet 1.9.4 (licencia incluida).
