// El mapa de países viene incluido. El callejero solo se pide al acercarse.
const mapa = L.map("mapa", {
  zoomSnap: 0.1,
  minZoom: 1,
  maxZoom: 18,
  scrollWheelZoom: false,
  attributionControl: false,
});
L.control
  .attribution({ prefix: false })
  .addTo(mapa)
  .addAttribution("Natural Earth · Wikidata");
L.geoJSON(mundo, {
  interactive: false,
  style: {
    fillColor: "#fff8eb",
    fillOpacity: 1,
    weight: 0.7,
    color: "#d4c9ba",
  },
}).addTo(mapa);
const calles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution:
    '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
});
const aviso = document.querySelector("#aviso");
let sinCalles = !navigator.onLine;
calles.on("tileerror", () => {
  if (!mapa.hasLayer(calles)) return;
  sinCalles = true;
  mapa.removeLayer(calles);
  mapa.setZoom(5);
  aviso.textContent = "Callejero no disponible. Se muestra el mapa general.";
});
window.addEventListener("online", () => {
  sinCalles = false;
  mapa.setMaxZoom(18);
});
mapa.on("zoomend", () => {
  if (sinCalles) mapa.setMaxZoom(5);
  if (mapa.getZoom() >= 6 && !sinCalles) calles.addTo(mapa);
  else mapa.removeLayer(calles);
});

const marcas = L.layerGroup().addTo(mapa);
const pin = L.divIcon({
  className: "pin",
  html: '<div class="punto"></div>',
  iconSize: [23, 23],
  iconAnchor: [11, 26],
  popupAnchor: [0, -24],
});
const menu = document.querySelector("nav");
const lista = document.querySelector("#lugares");

function boton(elemento, texto, accion) {
  const b = document.createElement("button");
  b.textContent = texto;
  b.onclick = accion;
  elemento.append(b);
  return b;
}

function mostrar(ficha) {
  marcas.clearLayers();
  lista.replaceChildren();
  menu.replaceChildren();
  mapa.closePopup();
  const seleccion = ficha ? [ficha] : peliculas;
  const filtro = document.querySelector("#filtro");
  filtro.hidden = !ficha;
  filtro.querySelector("strong").textContent = ficha?.title || "";
  filtro.querySelector("button").onclick = () => mostrar(null);
  for (const peli of peliculas) {
    const b = boton(menu, peli.title, () => {
      mostrar(peli);
      document.querySelector("h1").scrollIntoView({ block: "start" });
    });
    const imagen = document.createElement("img");
    imagen.src = "carteles/" + peli.id + ".jpg";
    imagen.alt = "";
    b.prepend(imagen);
    b.setAttribute("aria-pressed", String(peli.id === ficha?.id));
  }
  // Una misma ciudad puede aparecer en varias películas.
  const lugares = new Map();
  for (const peli of seleccion) {
    for (const lugar of peli.places) {
      if (!lugares.has(lugar.id))
        lugares.set(lugar.id, { ...lugar, titulos: [] });
      lugares.get(lugar.id).titulos.push(peli.title);
    }
  }
  visibles = [...lugares.values()];
  const puntos = visibles.map((lugar) => [lugar.lat, lugar.lon]);
  if (ficha)
    for (const lugar of visibles) {
      boton(lista, lugar.name, () => {
        const pos = [lugar.lat, lugar.lon];
        mapa.setView(pos, sinCalles ? 5 : 10, { animate: false });
        L.popup().setLatLng(pos).setContent(detalle(lugar)).openOn(mapa);
      });
    }
  aviso.textContent = "";
  if (puntos.length) {
    mapa.fitBounds(puntos, { padding: [45, 45], maxZoom: 5, animate: false });
    if (ficha)
      aviso.textContent = "Los puntos de ciudades o regiones son aproximados.";
  } else {
    mapa.setView([23, 0], 2);
    aviso.textContent =
      "Esta ficha no tiene rodajes con coordenadas en Wikidata.";
  }

  dibujar();
}

function detalle(lugar) {
  const caja = document.createElement("div");
  const nombre = document.createElement("strong");
  nombre.textContent = lugar.name;
  const enlace = document.createElement("a");
  enlace.href = "https://www.wikidata.org/wiki/" + lugar.id;
  enlace.target = "_blank";
  enlace.rel = "noopener";
  enlace.textContent = "Wikidata ↗";
  caja.append(
    nombre,
    document.createElement("br"),
    lugar.titulos.join(" · "),
    document.createElement("br"),
    enlace,
  );

  return caja;
}

// Si los puntos se solapan a este zoom, comparten una ventana.
let visibles = [];
function dibujar() {
  marcas.clearLayers();
  const grupos = [];
  for (const lugar of visibles) {
    const pos = [lugar.lat, lugar.lon];
    const pixel = mapa.latLngToLayerPoint(pos);
    const grupo = grupos.find((g) => g.pixel.distanceTo(pixel) < 28);
    if (grupo) grupo.sitios.push(lugar);
    else grupos.push({ pos, pixel, sitios: [lugar] });
  }
  for (const { pos, sitios } of grupos) {
    const n = sitios.length;
    const icon =
      n === 1
        ? pin
        : L.divIcon({
            className: "grupo",
            html: String(n),
            iconSize: [29, 29],
          });
    const title = sitios.map((l) => l.name).join(" · ");
    const caja = document.createElement("div");
    for (const lugar of sitios) caja.append(detalle(lugar));
    L.marker(pos, { icon, title, alt: title })
      .addTo(marcas)
      .bindPopup(caja, { maxHeight: 220 });
  }
}
mapa.on("zoomend", dibujar);
let peliculas = [];
