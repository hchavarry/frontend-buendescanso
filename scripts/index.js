/* crea los elementos del option de las camas ,q se muestra en el inicio de las paginas  */
const API_URL = "http://localhost:3000/api"
function formularios() {
    const puntero = document.getElementById("inputRoom")
    let i;
    for(i=0;i<10;i++){
        const opciones_habitaciones = document.createElement("option")
        opciones_habitaciones.value = i ;
        opciones_habitaciones.textContent = i === 0 ? "cualquier cantidad" : `${i} cama${i > 1 ? "s" : ""}` ;

        if (puntero) puntero.appendChild(opciones_habitaciones);
    }
}
function mostrar_descripcion(provincias){
  const contenedor = document.getElementById("tm-section-2");
  const tags = [
    "JARDÍN DE LA REPÚBLICA",
    "CULTURA Y GASTRONOMÍA",
    "FIN DEL MUNDO",
    "NATURALEZA VIRGEN"
  ];
  let i;
  let j;
  for(i=0 ; i<provincias.length;i+=2){
    contenedor.innerHTML +=`
      <section class="tm-slideshow-section">
        <div class="tm-slideshow" id="imagenes_${i}">

        </div>
        <div class="tm-slideshow-description tm-bg-primary">
          <span class="bd-destino-tag bd-tag-teal">${tags[i] || "DESTINO DESTACADO"}</span>
          <h2>${provincias[i].provincia}</h2>
          <p>${provincias[i].descripcion}</p>
          <a href="#tm-section-3" class="text-uppercase tm-btn tm-btn-white tm-btn-white-primary">Más información</a>
        </div>
      </section>`
    const imagenes_par = document.getElementById(`imagenes_${i}`);
    for (j=0 ; j<provincias[i].imagen.length;j++){
      const img = document.createElement("img");
      img.src =`img/${provincias[i].imagen[j].trim()}`;
      img.alt = provincias[i].provincia;
      img.className = "imagen"
      imagenes_par.appendChild(img);
    }
    contenedor.innerHTML +=`
      <section class="clearfix tm-slideshow-section tm-slideshow-section-reverse">
        <div class="tm-right tm-slideshow tm-slideshow-highlight" id="imagenes_${i+1}">

        </div>
        <div class="tm-slideshow-description tm-slideshow-description-left tm-bg-highlight">
          <span class="bd-destino-tag bd-tag-rose">${tags[i+1] || "DESTINO DESTACADO"}</span>
          <h2>${provincias[i+1].provincia}</h2>
          <p>${provincias[i+1].descripcion}</p>
          <a href="#tm-section-3" class="text-uppercase tm-btn tm-btn-white tm-btn-white-highlight">Más información</a>
        </div>
      </section>`
    const imagenes_impar = document.getElementById(`imagenes_${i+1}`);
    for (j=0 ; j<provincias[i+1].imagen.length;j++){
      const img_impar = document.createElement("img");
      img_impar.src =`img/${provincias[i+1].imagen[j].trim()}`;
      img_impar.alt = provincias[i+1].provincia;
      img_impar.className = "imagen"
      imagenes_impar.appendChild(img_impar);
    }
  }

  if (window.jQuery && $.fn.slick) {
    requestAnimationFrame(() => {
      $("#tm-section-2 .tm-slideshow").slick({
        dots: true,
        arrows: true,
        infinite: true,
        speed: 400,
        slidesToShow: 1,
        slidesToScroll: 1
      });
    });
  }
}
function normalizarProvincia(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function renderizarHotelesPorProvincia(listaHoteles) {
  const contenedores = {
    "cordoba": document.getElementById("Cordoba"),
    "formosa": document.getElementById("Formosa"),
    "tucuman": document.getElementById("Tucuman"),
    "buenos aires": document.getElementById("Buenos"),
    "tierra del fuego": document.getElementById("Tierra"),
    "santa cruz": document.getElementById("Santa"),
    "santiago del estero": document.getElementById("Santiago")
  };

  Object.values(contenedores).forEach((el) => {
    if (el) el.innerHTML = "";
  });

  const contadores = {};

  for (let i = 0; i < listaHoteles.length; i++) {
    const h = listaHoteles[i];
    const clave = normalizarProvincia(h.provincia);
    const destino = contenedores[clave];
    if (!destino) continue;

    // Máximo 4 hoteles por provincia para mantener parejo el diseño del index
    contadores[clave] = (contadores[clave] || 0) + 1;
    if (contadores[clave] > 4) continue;

    const urlDetalle = h.id_hotel ? `hotel.html?id=${h.id_hotel}` : "#";
    const imagenSrc = h.foto_url || (h.imagenes && h.imagenes["1"] ? `img/${h.imagenes["1"]}` : "img/bg-img-1.jpg");
    const direccion = h.direccion || h.calle || "";
    const ubicacionCompleta = [direccion, h.ciudad, h.provincia].filter(Boolean).join(", ");
    const descRaw = h.descripcion || h.Descripcion || "";
    const descripcion = descRaw.length > 130 ? descRaw.slice(0, 127).trimEnd() + "..." : descRaw;
    const precio = Number(h.precio_minimo ?? h.precio ?? 0).toLocaleString("es-AR");
    const estrellas = Number(h.categoria || h.estrellas || 0) > 0
      ? `<p class="tm-hotel-stars" style="color: #f59e0b; margin: 4px 0 6px; font-size: 0.9rem; letter-spacing: 2px;">${"★".repeat(Number(h.categoria || h.estrellas))}</p>`
      : "";

    destino.innerHTML += `
      <div class="tm-recommended-place">
        <img src="${imagenSrc}" alt="${h.nombre}" class="img-fluid tm-recommended-img">
        <div class="tm-recommended-description-box">
          <h3 class="tm-recommended-title">${h.nombre}</h3>
          ${estrellas}
          <p class="tm-text-highlight" style="display: flex; align-items: center; gap: 6px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0;">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>${ubicacionCompleta}</span>
          </p>
          <p class="tm-text-gray">${descripcion}</p>
        </div>
        <a href="${urlDetalle}" class="tm-recommended-price-box">
          <span style="display: block; font-size: 0.78rem; color: #64748b; text-transform: none; font-weight: 500; margin-bottom: 2px;">Desde</span>
          <p class="tm-recommended-price">$ ${precio} <span style="font-size: 0.82rem; font-weight: 400; color: #64748b;">/ noche</span></p>
          <p class="tm-recommended-price-link">Quiero saber más</p>
        </a>
      </div>`;
  }
}

async function mostrar_hoteles(hoteles) {
  const preciosMinimos = new Map();

  try {
    const res = await fetch(`${API_URL}/habitaciones/disponibles`);
    if (!res.ok) throw new Error("Error HTTP al consultar precios de habitaciones");

    const habitaciones = await res.json();
    for (const habitacion of habitaciones) {
      const id = habitacion.id_hotel;
      const precio = Number(habitacion.precio_noche || 0);
      if (!id || precio <= 0) continue;

      const actual = preciosMinimos.get(id);
      if (actual === undefined || precio < actual) preciosMinimos.set(id, precio);
    }
  } catch (err) {
    console.warn("No se pudieron consultar los precios de habitaciones:", err);
  }

  const hotelesConPrecio = hoteles.map((hotel) => ({
    ...hotel,
    precio_minimo: preciosMinimos.get(hotel.id_hotel) || 0
  }));
  hotelesConPrecio.sort((a, b) => {
    const aLocal = String(a.foto_url || "").startsWith("img/") ? 0 : 1;
    const bLocal = String(b.foto_url || "").startsWith("img/") ? 0 : 1;
    if (aLocal !== bLocal) return aLocal - bLocal;
    return a.id_hotel - b.id_hotel;
  });
  renderizarHotelesPorProvincia(hotelesConPrecio);
}

async function obtenerListado(endpoint) {
  const respuesta = await fetch(`${API_URL}/${endpoint}`);
  if (!respuesta.ok) throw new Error(`Error HTTP al consultar ${endpoint}`);

  const datos = await respuesta.json();
  if (!Array.isArray(datos)) throw new Error(`La respuesta de ${endpoint} no es una lista`);
  return datos;
}

async function main() {
  formularios();
  const [resultadoProvincias, resultadoHoteles] = await Promise.allSettled([
    obtenerListado("provincias"),
    obtenerListado("hoteles")
  ]);

  if (resultadoProvincias.status === "fulfilled") {
    mostrar_descripcion(resultadoProvincias.value);
  } else {
    console.error("No se pudieron cargar las provincias:", resultadoProvincias.reason);
    const contenedor = document.getElementById("tm-section-2");
    if (contenedor) {
      contenedor.textContent = "No se pudieron cargar los destinos. Verificá la conexión con el backend y la tabla provincias.";
    }
  }

  if (resultadoHoteles.status === "fulfilled") {
    await mostrar_hoteles(resultadoHoteles.value);
  } else {
    console.error("No se pudieron cargar los hoteles:", resultadoHoteles.reason);
  }
}

main();