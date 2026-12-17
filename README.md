# CineTrip

**Movie & TV Series Filming Locations**

![Python](https://img.shields.io/badge/Python-D4E5F7?style=flat-square&logo=python&logoColor=365C80)
![Data Engineering](https://img.shields.io/badge/Data%20Engineering-F7D5E3?style=flat-square)
![Data Visualization](https://img.shields.io/badge/Data%20Visualization-E5DAF5?style=flat-square)
![Open Data](https://img.shields.io/badge/Open%20Data-D4E5F7?style=flat-square)

Personal project focused on exploring real filming locations from movies and TV series through an interactive map using open data.

Developed as a personal initiative to combine two of my main interests, cinema and travelling, with the knowledge acquired during my Data and Systems Engineering degree at Universidad Politécnica de Madrid.

## About the project

Have you ever watched a movie and wondered where it was actually filmed?

CineTrip is a web application that allows users to search for movies and TV series and discover their filming locations through an interactive world map.

The application retrieves geographical information from Wikidata, processes the data using Python and Pandas, and stores the information in a SQLite database.

FastAPI connects the backend with the web interface, while Leaflet allows users to explore filming locations and navigate between different geographical areas.

## Application preview

![CineTrip](./CineTrip/static/carteles/CineTrip_Carteles.png)

## Objectives

- Retrieve and explore open data from Wikidata.
- Process and clean geographical information using Python.
- Design and implement a relational database.
- Develop an ETL process for data extraction, transformation and loading.
- Integrate a REST API with an interactive web application.
- Represent geographical information through an interactive map.

---

## Project workflow

### 📁 01 — Data Extraction

The first stage focuses on retrieving information about movies, TV series and their filming locations through the Wikidata API.

Each production is associated with a unique Wikidata identifier, which allows the application to retrieve its filming locations and their geographical coordinates.

The extracted information is stored in JSON format for further processing.

![Python](https://img.shields.io/badge/Python-D4E5F7?style=flat-square)
![Wikidata](https://img.shields.io/badge/Wikidata-D4E5F7?style=flat-square)
![JSON](https://img.shields.io/badge/JSON-D4E5F7?style=flat-square)
![Open Data](https://img.shields.io/badge/Open%20Data-D4E5F7?style=flat-square)

### 📁 02 — Data Processing & Storage

Once the information has been extracted, Pandas is used to clean and transform the original data.

This stage includes handling missing values, validating geographical coordinates, removing duplicates and preparing the information for storage.

The processed data is stored in a relational SQLite database containing movies, filming locations and the relationships between them.

![Pandas](https://img.shields.io/badge/Pandas-F7D5E3?style=flat-square)
![SQLite](https://img.shields.io/badge/SQLite-F7D5E3?style=flat-square)
![ETL](https://img.shields.io/badge/ETL-F7D5E3?style=flat-square)
![Data Cleaning](https://img.shields.io/badge/Data%20Cleaning-F7D5E3?style=flat-square)

### 📁 03 — Backend Development

The backend was developed using FastAPI to manage communication between the database, Wikidata and the web interface.

The application retrieves the initial catalogue from SQLite and allows users to search for additional movies and TV series directly through Wikidata.

The API also provides access to filming locations and geographical information associated with each production.

![FastAPI](https://img.shields.io/badge/FastAPI-E5DAF5?style=flat-square)
![REST API](https://img.shields.io/badge/REST%20API-E5DAF5?style=flat-square)
![Uvicorn](https://img.shields.io/badge/Uvicorn-E5DAF5?style=flat-square)

### 📁 04 — Interactive Data Visualization

The web interface was developed using HTML, CSS and JavaScript, together with Leaflet for geographical data visualisation.

Users can select a movie, explore its filming locations, interact with geographical markers and discover where different productions were filmed.

Nearby locations are grouped to make the information easier to explore and interpret.

![JavaScript](https://img.shields.io/badge/JavaScript-D4E5F7?style=flat-square)
![Leaflet](https://img.shields.io/badge/Leaflet-D4E5F7?style=flat-square)
![HTML](https://img.shields.io/badge/HTML-D4E5F7?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-D4E5F7?style=flat-square)

---

## Movies & TV Series

The initial catalogue includes seven productions filmed in different parts of the world.

| Mamma Mia! | La La Land | Interstellar | Friends | The Amazing Spider-Man | The Dark Knight | Star Wars III |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| <img src="./CineTrip/static/carteles/Q188850.jpg" width="115"> | <img src="./CineTrip/static/carteles/Q20856802.jpg" width="115"> | <img src="./CineTrip/static/carteles/Q13417189.jpg" width="115"> | <img src="./CineTrip/static/carteles/Q79784.jpg" width="115"> | <img src="./CineTrip/static/carteles/Q229808.jpg" width="115"> | <img src="./CineTrip/static/carteles/Q163872.jpg" width="115"> | <img src="./CineTrip/static/carteles/Q42051.jpg" width="115"> |

Additional movies and TV series can be explored through the search functionality, depending on the information available on Wikidata.

## Main features

| Feature | Description |
| :--- | :--- |
| Interactive Map | Explore filming locations around the world. |
| Movie Search | Search for additional movies and TV series through Wikidata. |
| Movie Catalogue | Browse a selection of productions through their posters. |
| Geographical Markers | Discover filming locations and associated productions. |
| Location Filtering | Display the filming locations of a selected movie or TV series. |
| Offline Access | Explore the local catalogue and general world map without an internet connection. |
| Data Updates | Update the local database through the ETL process. |

## Tools & Libraries

| Technology | Purpose |
| :--- | :--- |
| Python | Backend development and data processing. |
| Pandas | Data cleaning, manipulation and transformation. |
| SQLite | Relational database management. |
| FastAPI | REST API development and backend integration. |
| Uvicorn | Local server for running the application. |
| Wikidata | Open data extraction and geographical information. |
| Leaflet | Interactive geographical data visualisation. |
| OpenStreetMap | Detailed geographical maps. |
| Natural Earth | World geographical data. |
| HTML & CSS | Web structure and interface design. |
| JavaScript | User interaction and communication with the backend. |

---

## Project structure

```text
CineTrip/
│
├── CineTrip/
│   │
│   ├── data/
│   │   ├── titulos.json        # Movie and TV series catalogue
│   │   ├── rodajes.json        # Extracted filming location data
│   │   └── cinetrip.db         # SQLite database
│   │
│   ├── static/
│   │   ├── carteles/           # Movie posters and application preview
│   │   ├── recursos/           # Map resources and external libraries
│   │   ├── index.html          # Main web interface
│   │   ├── estilo.css          # Application styling
│   │   ├── mapa.js             # Interactive map functionality
│   │   └── buscar.js           # Search functionality
│   │
│   ├── main.py                 # FastAPI application
│   ├── wikidata.py             # Wikidata API integration
│   ├── etl.py                  # Data processing and database generation
│   ├── requirements.txt        # Python dependencies
│   └── CREDITOS.txt            # Image sources and credits
│
└── README.md
```

## Data sources

The project uses publicly available geographical information and open datasets.

- [Wikidata](https://www.wikidata.org/) — Filming locations and geographical coordinates.
- [OpenStreetMap](https://www.openstreetmap.org/) — Detailed geographical maps.
- [Natural Earth](https://www.naturalearthdata.com/) — World geographical data.

The availability and accuracy of filming locations depend on the information recorded in Wikidata. Some productions may contain incomplete information or general geographical references.

The filming location for Friends was added manually using an additional [published source](https://www.latimes.com/entertainment-arts/tv/story/2020-02-21/friends-reunion-special-hbo-max-jennifer-aniston).

Movie posters belong to their respective copyright holders. Image sources are available in [CREDITOS.txt](./CineTrip/CREDITOS.txt).

---

## Getting started

### Requirements

- Python 3.11 or 3.12
- Web browser
- Git (optional)

### 1. Clone the repository

```bash
git clone https://github.com/Marta-ruano/CineTrip.git
cd CineTrip/CineTrip
```

Alternatively, download the repository as a ZIP file, extract its contents and open a terminal inside the folder containing `main.py` and `requirements.txt`.

### 2. Create and activate a virtual environment

**macOS & Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

**Windows — PowerShell**

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**Windows — Command Prompt**

```cmd
py -m venv .venv
.venv\Scripts\activate.bat
```

### 3. Install the required libraries

```bash
python -m pip install -r requirements.txt
```

### 4. Generate the database

Run the ETL process to retrieve and process the latest available information from Wikidata.

```bash
python etl.py
```

If Wikidata is unavailable, the database can also be generated using the dataset included in the repository.

```bash
python etl.py --local
```

### 5. Run the application

```bash
python -m uvicorn main:app --reload
```

Open the application in your browser.

- [Open CineTrip](http://127.0.0.1:8000)
- [View API Documentation](http://127.0.0.1:8000/docs)

The application requires the local server to be running. Do not open `index.html` directly.

To stop the server, press `Ctrl + C`.

### Running the application again

After the initial installation, activate the virtual environment and start the server.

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

### Updating the data

Run `python etl.py` again to update the local database with the latest available information from Wikidata.

The local catalogue and general world map can be accessed offline after installation. Additional searches and detailed street maps require an internet connection.

Additional search results are displayed temporarily and are not permanently stored in the database.

---

## Technologies

**Data Engineering**

`Python` · `Pandas` · `ETL` · `JSON` · `Data Cleaning` · `Data Transformation`

**Databases**

`SQLite` · `SQL` · `Relational Databases`

**Backend Development**

`FastAPI` · `REST API` · `Uvicorn`

**Frontend & Data Visualization**

`HTML` · `CSS` · `JavaScript` · `Leaflet`

**Open Data**

`Wikidata` · `OpenStreetMap` · `Natural Earth`

**Development Environment**

`Visual Studio Code` · `Git` · `GitHub`
