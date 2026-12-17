// Primero se buscan los siete títulos locales. El resto se consulta en Wikidata.
const campo = document.querySelector("input");
const resultados = document.querySelector("#resultados");
const normalizar = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]/g, "");
let consulta = 0;
function cerrar() {
  consulta++;
  resultados.hidden = true;
  resultados.replaceChildren();
}
function elegir(peli) {
  cerrar();
  campo.value = "";
  mostrar(peli);
}
function locales(texto) {
  return peliculas.filter((p) =>
    normalizar(p.title + " " + p.alias).includes(normalizar(texto)),
  );
}
function mensaje(texto) {
  const linea = document.createElement("small");
  linea.textContent = texto;
  resultados.append(linea);
}
campo.oninput = () => {
  cerrar();
  const q = campo.value.trim();
  if (q.length < 2) return;
  resultados.hidden = false;
  for (const p of locales(q)) boton(resultados, p.title, () => elegir(p));
  mensaje("Pulsa Buscar para consultar Wikidata.");
};
campo.onkeydown = (e) => {
  if (e.key === "Escape") cerrar();
};
document.addEventListener("click", (e) => {
  if (!e.composedPath().includes(document.querySelector(".busqueda"))) cerrar();
});

async function pedir(url) {
  const r = await fetch(url);
  if (!r.ok) throw Error("Error de consulta");
  return r.json();
}

async function cargar(peli) {
  cerrar();
  const turno = consulta;
  resultados.hidden = false;
  mensaje("Consultando rodajes…");
  try {
    const places = await pedir("/api/rodajes/" + peli.id);
    if (turno === consulta) elegir({ id: peli.id, title: peli.label, places });
  } catch {
    if (turno === consulta)
      resultados.textContent = "No se pudo consultar la ficha.";
  }
}

document.querySelector("form").onsubmit = async (e) => {
  e.preventDefault();
  cerrar();
  const turno = consulta;
  const q = campo.value.trim();
  const coincidencias = locales(q);
  if (coincidencias.length === 1) return elegir(coincidencias[0]);
  resultados.hidden = false;
  mensaje("Buscando…");
  try {
    const opciones = await pedir("/api/buscar?q=" + encodeURIComponent(q));
    if (turno !== consulta) return;
    resultados.replaceChildren();
    for (const p of coincidencias) boton(resultados, p.title, () => elegir(p));
    for (const x of opciones) {
      if (peliculas.some((p) => p.id === x.id)) continue;
      const b = boton(resultados, x.label, () => cargar(x));
      const desc = document.createElement("small");
      desc.textContent = x.description;
      b.append(desc);
    }
    if (!resultados.children.length)
      mensaje("Sin resultados. Prueba con el título original.");
  } catch {
    if (turno === consulta)
      resultados.textContent =
        "No hay conexión con Wikidata. Puedes usar los siete títulos del mapa.";
  }
};

async function iniciar() {
  try {
    peliculas = await pedir("/api/peliculas");
    mostrar(null);
  } catch {
    aviso.textContent =
      "Ejecuta python etl.py e inicia FastAPI. Abre http://127.0.0.1:8000";
  }
}
iniciar();
