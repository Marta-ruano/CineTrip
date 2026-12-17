<h1 align="center">CineTrip</h1>

<p align="center">
  <strong>Movie & TV Series Filming Locations</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-B8D8F0?style=for-the-badge&logo=python&logoColor=354A5F">
  <img src="https://img.shields.io/badge/FastAPI-BCE3D7?style=for-the-badge&logo=fastapi&logoColor=354A5F">
  <img src="https://img.shields.io/badge/SQLite-CAC5ED?style=for-the-badge&logo=sqlite&logoColor=354A5F">
  <img src="https://img.shields.io/badge/Wikidata-F4C6D7?style=for-the-badge&logo=wikidata&logoColor=354A5F">
  <img src="https://img.shields.io/badge/Leaflet-C2E2D0?style=for-the-badge&logo=leaflet&logoColor=354A5F">
</p>

<p align="center">
  A personal project combining cinema, travel and data engineering through an interactive map of filming locations.
</p>

---

## About the project

Have you ever watched a movie and wondered where it was actually filmed?

CineTrip is a web application that allows users to discover and explore real filming locations from movies and TV series around the world.

The idea behind this project came from two of my personal interests, cinema and travelling, and my curiosity about how open data could be used to connect them.

The application retrieves geographical information from Wikidata, processes the extracted data using Python, stores it in a relational database and displays the results on an interactive map.

This personal project allowed me to put into practice concepts related to data engineering, databases, API integration and geographical data visualisation.

## Application preview

<p align="center">
  <img src="docs/mapa.png" width="950" alt="CineTrip application preview">
</p>

## Main features

- Search for movies and TV series through Wikidata.
- Explore real filming locations on an interactive world map.
- Browse a selection of movies and TV series through their posters.
- Filter geographical locations by title.
- Discover locations shared by different productions.
- Access additional information through Wikidata.
- Explore a local catalogue without an internet connection.
- Update the local database through an ETL process.

## Movies & TV Series

The initial catalogue includes seven productions filmed in different parts of the world.

<table align="center">
  <tr>
    <td align="center">
      <img src="static/carteles/Q188850.jpg" width="120"><br>
      <sub>Mamma Mia!</sub>
    </td>
    <td align="center">
      <img src="static/carteles/Q20856802.jpg" width="120"><br>
      <sub>La La Land</sub>
    </td>
    <td align="center">
      <img src="static/carteles/Q13417189.jpg" width="120"><br>
      <sub>Interstellar</sub>
    </td>
    <td align="center">
      <img src="static/carteles/Q79784.jpg" width="120"><br>
      <sub>Friends</sub>
    </td>
    <td align="center">
      <img src="static/carteles/Q229808.jpg" width="120"><br>
      <sub>The Amazing Spider-Man</sub>
    </td>
    <td align="center">
      <img src="static/carteles/Q163872.jpg" width="120"><br>
      <sub>The Dark Knight</sub>
    </td>
    <td align="center">
      <img src="static/carteles/Q42051.jpg" width="120"><br>
      <sub>Star Wars III</sub>
    </td>
  </tr>
</table>

The included dataset contains:

| Movies & TV Series | Unique Locations | Filming Relationships |
|:---:|:---:|:---:|
| 7 | 21 | 24 |

Additional productions can be explored through the Wikidata search functionality, depending on the availability of filming location data.

## Project workflow

### 📁 01 — Data Extraction

The initial catalogue is defined in `data/titulos.json`, which contains the Wikidata identifiers, display names and search aliases of the selected movies and TV series.

The `wikidata.py` module retrieves information through the public Wikidata API using two main properties.

| Property | Description |
|---|---|
| [P915](https://www.wikidata.org/wiki/Property:P915) | Filming location |
| [P625](https://www.wikidata.org/wiki/Property:P625) | Geographical coordinates |

The first property connects each production with its filming locations, while the second provides the corresponding latitude and longitude.

This distinction makes it possible to explore the actual filming locations rather than the fictional settings of the story.

The extracted information is stored in `data/rodajes.json` before being processed.

![Wikidata](https://img.shields.io/badge/Wikidata-B8D8F0?style=flat-square)
![API](https://img.shields.io/badge/API_Integration-CAC5ED?style=flat-square)
![JSON](https://img.shields.io/badge/JSON-F4C6D7?style=flat-square)
![Open Data](https://img.shields.io/badge/Open_Data-BCE3D7?style=flat-square)

### 📁 02 — Data Cleaning & Transformation

The extracted data is processed using Pandas through the `etl.py` script.

Before loading the information into the database, several preprocessing operations are performed.

- Normalising location names.
- Converting latitude and longitude into numerical values.
- Removing missing or invalid coordinates.
- Validating geographical coordinate ranges.
- Removing duplicated production-location pairs.
- Checking that all titles have valid filming location data.

A local copy of the extracted dataset is maintained to allow the database to be rebuilt without making new API requests.

![Python](https://img.shields.io/badge/Python-B8D8F0?style=flat-square)
![Pandas](https://img.shields.io/badge/Pandas-CAC5ED?style=flat-square)
![ETL](https://img.shields.io/badge/ETL-BCE3D7?style=flat-square)
![Data Cleaning](https://img.shields.io/badge/Data_Cleaning-F4C6D7?style=flat-square)

### 📁 03 — Relational Database

Once the information has been processed, it is stored in a SQLite database.

The database is organised into three tables.

| Table | Description |
|---|---|
| `obras` | Movies and TV series, including their identifiers, titles and search aliases. |
| `lugares` | Filming locations, names and geographical coordinates. |
| `rodajes` | Relationships between productions and filming locations, including their data source. |

The database follows a many-to-many relationship, as a production can be filmed in several locations and the same location can appear in different productions.

The `rodajes` table uses a composite primary key to prevent duplicated relationships.

#### Database schema

```mermaid
erDiagram
    OBRAS ||--o{ RODAJES : has
    LUGARES ||--o{ RODAJES : appears_in

    OBRAS {
        TEXT id PK
        TEXT titulo
        TEXT alias
    }

    LUGARES {
        TEXT id PK
        TEXT nombre
        REAL lat
        REAL lon
    }

    RODAJES {
        TEXT obra PK, FK
        TEXT lugar PK, FK
        TEXT fuente
    }
```

The ETL process rebuilds the three tables within a single database transaction to maintain data consistency.

![SQLite](https://img.shields.io/badge/SQLite-B8D8F0?style=flat-square)
![SQL](https://img.shields.io/badge/SQL-F4C6D7?style=flat-square)
![Databases](https://img.shields.io/badge/Relational_Databases-CAC5ED?style=flat-square)

### 📁 04 — Backend & API Development

The backend is developed using FastAPI and is responsible for connecting the database, Wikidata and the web interface.

The application provides three main API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/peliculas` | Retrieves the local catalogue and its filming locations. |
| `GET` | `/api/buscar` | Searches for movies and TV series on Wikidata. |
| `GET` | `/api/rodajes/{codigo}` | Retrieves filming locations using a Wikidata identifier. |

The local catalogue is retrieved directly from SQLite, while additional searches are performed through the Wikidata API.

These additional results are displayed temporarily and are not permanently stored in the database.

Interactive API documentation is available through Swagger UI once the application is running.

![FastAPI](https://img.shields.io/badge/FastAPI-BCE3D7?style=flat-square)
![REST](https://img.shields.io/badge/REST_API-B8D8F0?style=flat-square)
![Uvicorn](https://img.shields.io/badge/Uvicorn-CAC5ED?style=flat-square)
![Swagger](https://img.shields.io/badge/Swagger_UI-F4C6D7?style=flat-square)

### 📁 05 — Interactive Data Visualization

The frontend is developed using HTML, CSS and JavaScript, together with Leaflet for geographical data visualisation.

The interactive map allows users to:

- Explore filming locations through individual markers.
- Select movies and TV series using their posters.
- Zoom in on specific geographical areas.
- Identify nearby locations through grouped markers.
- View the productions associated with each location.
- Access the corresponding Wikidata entries.

The `static/mapa.js` module manages the geographical representation of the data, while `static/buscar.js` handles the search functionality.

Searches first check the local catalogue. Additional queries are sent to the backend to retrieve information from Wikidata.

![JavaScript](https://img.shields.io/badge/JavaScript-F5E6AE?style=flat-square)
![Leaflet](https://img.shields.io/badge/Leaflet-BCE3D7?style=flat-square)
![HTML](https://img.shields.io/badge/HTML-F4C6D7?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-B8D8F0?style=flat-square)

## Data pipeline

The project follows an ETL process to extract, transform and load geographical information before displaying it on the map.

```mermaid
flowchart LR
    A[Wikidata API] --> B[Data Extraction]
    B --> C[Data Cleaning]
    C --> D[SQLite Database]
    D --> E[FastAPI]
    E --> F[Interactive Map]

    style A fill:#B8D8F0,stroke:#8FB4D4,color:#26364A
    style B fill:#CAC5ED,stroke:#ABA4D9,color:#26364A
    style C fill:#F4C6D7,stroke:#DDA2BA,color:#26364A
    style D fill:#BCE3D7,stroke:#92C7B7,color:#26364A
    style E fill:#B8D8F0,stroke:#8FB4D4,color:#26364A
    style F fill:#CAC5ED,stroke:#ABA4D9,color:#26364A
```

## SQL query example

### Which locations are shared by different productions?

The relational database makes it possible to explore connections between movies and filming locations.

The following SQL query identifies locations that appear in more than one production.

```sql
SELECT
    l.nombre,
    COUNT(*) AS total,
    GROUP_CONCAT(o.titulo, ', ') AS titulos
FROM rodajes r
JOIN obras o ON r.obra = o.id
JOIN lugares l ON r.lugar = l.id
GROUP BY l.id, l.nombre
HAVING COUNT(*) > 1
ORDER BY total DESC;
```

With the included dataset, the query returns the following result.

| Location | Productions | Titles |
|---|:---:|---|
| Los Ángeles | 4 | Interstellar, The Dark Knight, La La Land, The Amazing Spider-Man |

## Tools & Libraries

| Technology | Purpose |
|---|---|
| Python | Backend development and data processing. |
| Pandas | Data cleaning, transformation and preprocessing. |
| SQLite | Relational database management. |
| SQL | Data storage and relational queries. |
| FastAPI | REST API development. |
| Uvicorn | ASGI server for running the application. |
| Wikidata | Open data extraction. |
| JSON | Storage and exchange of structured data. |
| Leaflet | Interactive geographical visualisation. |
| OpenStreetMap | Detailed geographical map tiles. |
| Natural Earth | World geographical data. |
| HTML & CSS | Web structure and interface design. |
| JavaScript | User interaction and communication with the backend. |

## Project structure

```text
CineTrip/
│
├── data/
│   ├── titulos.json        # Initial catalogue and search aliases
│   ├── rodajes.json        # Extracted filming location data
│   └── cinetrip.db         # SQLite database generated locally
│
├── docs/
│   └── mapa.png            # Application screenshot
│
├── static/
│   ├── carteles/           # Movie and TV series posters
│   ├── recursos/           # Map resources and external libraries
│   ├── index.html          # Main web interface
│   ├── estilo.css          # Application styling
│   ├── mapa.js             # Interactive map functionality
│   └── buscar.js           # Search functionality
│
├── main.py                 # FastAPI application
├── wikidata.py             # Wikidata API integration
├── etl.py                  # ETL process
├── requirements.txt        # Python dependencies
├── CREDITOS.txt            # Image sources and credits
├── .gitignore
└── README.md
```

## Getting started

### Requirements

- Python 3.11 or 3.12
- A web browser
- Git (optional)
- Internet connection for dependency installation, live searches and detailed map tiles

No API key or external database server is required.

### 1. Download the project

Clone the repository using Git.

```bash
git clone https://github.com/Marta-ruano/CineTrip.git
cd CineTrip
```

Alternatively, download the repository as a ZIP file using **Code → Download ZIP** and extract its contents.

Open a terminal inside the extracted project folder, where `main.py` and `requirements.txt` are located.

### 2. Create and activate a virtual environment

<details open>
<summary><strong>macOS</strong></summary>

<br>

Open Terminal and navigate to the project folder.

If you downloaded the ZIP file, type `cd` followed by a space, drag the extracted project folder into Terminal and press Enter.

```bash
python3 -m venv .venv
source .venv/bin/activate
```

</details>

<details>
<summary><strong>Windows — PowerShell</strong></summary>

<br>

Open the project folder in File Explorer, right-click inside the folder and select **Open in Terminal**.

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell prevents the activation script from running, use the Command Prompt instructions below.

</details>

<details>
<summary><strong>Windows — Command Prompt (CMD)</strong></summary>

<br>

Open the project folder in File Explorer, type `cmd` in the address bar and press Enter.

```cmd
py -m venv .venv
.venv\Scripts\activate.bat
```

</details>

<details>
<summary><strong>Linux</strong></summary>

<br>

Open a terminal inside the project directory.

```bash
python3 -m venv .venv
source .venv/bin/activate
```

</details>

### 3. Install dependencies

Once the virtual environment is activated, run the following command on any operating system.

```bash
python -m pip install -r requirements.txt
```

### 4. Generate the database

Run the ETL process to retrieve the latest available filming locations from Wikidata, process the information and generate the SQLite database.

```bash
python etl.py
```

If Wikidata is unavailable or you prefer to use the included dataset, run the following command instead.

```bash
python etl.py --local
```

This option rebuilds the database using `data/rodajes.json` without making external API requests.

### 5. Run the application

Start the local server using Uvicorn.

```bash
python -m uvicorn main:app --reload
```

Open the following links in your browser.

| Service | URL |
|---|---|
| Web application | [http://127.0.0.1:8000](http://127.0.0.1:8000) |
| API documentation | [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) |

> [!IMPORTANT]
> The application requires the Python server to be running. Do not open `index.html` directly in your browser.

To stop the server, press `Ctrl + C` in the terminal.

### Running the application again

After the initial installation, dependencies and the database do not need to be recreated every time.

Open a terminal inside the project directory, activate the virtual environment and start the server.

**macOS & Linux**

```bash
source .venv/bin/activate
python -m uvicorn main:app --reload
```

**Windows — PowerShell**

```powershell
.\.venv\Scripts\Activate.ps1
python -m uvicorn main:app --reload
```

**Windows — Command Prompt**

```cmd
.venv\Scripts\activate.bat
python -m uvicorn main:app --reload
```

### Updating the database

To retrieve updated information from Wikidata, run the ETL process again with an active internet connection.

```bash
python etl.py
```

Database updates are performed manually.

## Online & offline functionality

After the initial installation and database generation, part of the application can be used without an internet connection.

| Feature | Online | Offline |
|---|:---:|:---:|
| Local movie catalogue | ✓ | ✓ |
| Movie posters | ✓ | ✓ |
| General world map | ✓ | ✓ |
| Local filming locations | ✓ | ✓ |
| Local catalogue filters | ✓ | ✓ |
| Database reconstruction from local data | ✓ | ✓ |
| Additional Wikidata searches | ✓ | — |
| Detailed street maps | ✓ | — |
| Database updates from Wikidata | ✓ | — |

The local Python server must remain active in both cases.

## Data sources

The project uses the following geographical and open data sources.

| Source | Description |
|---|---|
| [Wikidata](https://www.wikidata.org/) | Filming locations, geographical coordinates and production identifiers. |
| [Natural Earth](https://www.naturalearthdata.com/) | World map geographical data. |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Detailed map tiles and geographical information. |
| [Leaflet](https://leafletjs.com/) | Interactive mapping library. |

Wikidata provides structured data under the CC0 licence. Natural Earth geographical data is in the public domain.

Movie posters belong to their respective copyright holders. Image sources and additional credits are available in [CREDITOS.txt](CREDITOS.txt).

## Limitations

The availability and accuracy of filming locations depend on the information recorded in Wikidata.

Some of the current limitations include:

- Incomplete filming location information for certain productions.
- Locations represented by general city, regional or country coordinates instead of exact filming addresses.
- Search results dependent on English and Spanish descriptions.
- Additional search results are not permanently stored in the local database.
- Database updates must be executed manually.

For *Friends*, the filming location was not available through the corresponding P915 property when the dataset was collected. Warner Bros. Studios in Burbank was included manually using an additional [published source](https://www.latimes.com/entertainment-arts/tv/story/2020-02-21/friends-reunion-special-hbo-max-jennifer-aniston).

## Future improvements

- Expand the local movie and TV series catalogue.
- Search for productions by city or country.
- Implement automatic database updates.
- Integrate additional open data sources to improve geographical coverage.
- Explore geographical patterns across different productions.
- Include more precise filming locations when available.

## Technologies

**Data Engineering**

Python · Pandas · ETL · JSON · Data Cleaning · Data Transformation

**Databases**

SQLite · SQL · Relational Databases

**Backend Development**

FastAPI · REST API · Uvicorn

**Frontend & Data Visualization**

HTML · CSS · JavaScript · Leaflet · OpenStreetMap

**Open Data**

Wikidata · Natural Earth

**Development Environment**

Git · GitHub · Visual Studio Code
