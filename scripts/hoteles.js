/**
 * Página de resultados de búsqueda de hoteles.
 * - Lee el filtro desde la URL
 * - Consulta GET /api/habitaciones/disponibles
 * - Agrupa por hotel y muestra cards
 * - Guarda el filtro para que la página de detalle del hotel lo pueda reutilizar
 */
const API_BASE = "http://localhost:3000/api";
const STORAGE_KEY = "buendescanso_busqueda";

function leerFiltro() {
  const params = new URLSearchParams(window.location.search);
  let guardado = null;
  try { guardado = JSON.parse(sessionStorage.getItem(STORAGE_KEY)); } catch {}

  let servicios = [];
  const serviciosParam = params.get("servicios");
  if (serviciosParam) {
    servicios = serviciosParam.split(",").map((s) => s.trim()).filter(Boolean);
  } else if (guardado?.servicios && Array.isArray(guardado.servicios)) {
    servicios = guardado.servicios;
  }

  return {
    destino: params.get("destino") ?? guardado?.destino ?? "",
    fecha_ingreso: params.get("fecha_ingreso") ?? guardado?.fecha_ingreso ?? "",
    fecha_salida: params.get("fecha_salida") ?? guardado?.fecha_salida ?? "",
    camas: params.get("camas") ?? guardado?.camas ?? "",
    servicios,
  };
}

function guardarFiltro(filtro) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(filtro));
}

function formatoFecha(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function parseISO(valor) {
  if (!valor) return null;
  const d = new Date(valor + "T00:00:00");
  return isNaN(d.getTime()) ? null : d;
}
// Deja el texto en minúsculas y sin tildes para comparar destinos.
// Ejemplo: "Junín" y "Junin" quedan igual.
function normalizarTexto(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
function hoyISO() { return formatoFecha(new Date()); }
function sumarDiasISO(dias){ const d=new Date(); d.setDate(d.getDate()+dias); return formatoFecha(d); }
function sumarDias(fecha, dias) {
  const d = new Date(fecha);
  d.setDate(d.getDate() + dias);
  return d;
}

function completarFormulario(filtro) {
  document.getElementById("filtro-destino").value = filtro.destino || "";
  const selectCamas = document.getElementById("filtro-camas");
  selectCamas.innerHTML = "";
  const optCualquiera = document.createElement("option");
  optCualquiera.value = "";
  optCualquiera.textContent = "Cualquiera";
  selectCamas.appendChild(optCualquiera);
  for (let i = 1; i <= 10; i++) {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = `${i} cama${i > 1 ? "s" : ""}`;
    if (String(filtro.camas) === String(i)) opt.selected = true;
    selectCamas.appendChild(opt);
  }

  const checks = document.querySelectorAll('input[name="servicios"]');
  checks.forEach((c) => {
    c.checked = (filtro.servicios || []).includes(c.value);
  });

  const ingreso = document.getElementById("filtro-ingreso");
  const salida = document.getElementById("filtro-salida");

  if (typeof datepicker === "function") {
    const hoy = parseISO(hoyISO());
    let ingresoInicial = parseISO(filtro.fecha_ingreso) || parseISO(sumarDiasISO(1));
    if (!ingresoInicial || ingresoInicial < hoy) ingresoInicial = parseISO(sumarDiasISO(1));

    let salidaInicial = parseISO(filtro.fecha_salida);
    if (!salidaInicial || salidaInicial <= ingresoInicial) salidaInicial = sumarDias(ingresoInicial, 1);

    ingreso.readOnly = true; salida.readOnly = true;
    ingreso.style.cursor = 'pointer'; salida.style.cursor = 'pointer'; ingreso.style.backgroundColor='#fff'; salida.style.backgroundColor='#fff';

    let pickerSalida;

    // La salida siempre debe ser al menos un día posterior al ingreso.
    function actualizarMinimoSalida(desdeIngreso) {
      const minimo = sumarDias(desdeIngreso, 1);
      pickerSalida.minDate = minimo;

      const salidaActual = parseISO(salida.value);
      const salidaElegida = salidaActual && salidaActual > desdeIngreso
        ? salidaActual
        : minimo;

      pickerSalida.setDate(salidaElegida);
    }

    const pickerIngreso = datepicker(ingreso, {
      minDate: hoy,
      dateSelected: ingresoInicial,
      formatter: (input, date) => { input.value = formatoFecha(date); },
      onSelect: (instancia) => {
        actualizarMinimoSalida(instancia.dateSelected);
      },
      position: "bl",
    });
    pickerSalida = datepicker(salida, {
      minDate: sumarDias(ingresoInicial, 1),
      dateSelected: salidaInicial,
      formatter: (input, date) => { input.value = formatoFecha(date); },
      position: "bl",
    });

    pickerIngreso.setDate(ingresoInicial);
    pickerSalida.setDate(salidaInicial);
  } else {
    let ingresoFallback = parseISO(filtro.fecha_ingreso) || parseISO(sumarDiasISO(1));
    if (!ingresoFallback || ingresoFallback < parseISO(hoyISO())) {
      ingresoFallback = parseISO(sumarDiasISO(1));
    }
    let salidaFallback = parseISO(filtro.fecha_salida);
    if (!salidaFallback || salidaFallback <= ingresoFallback) {
      salidaFallback = sumarDias(ingresoFallback, 1);
    }

    ingreso.type = "date"; salida.type = "date";
    ingreso.min = hoyISO();
    salida.min = formatoFecha(sumarDias(ingresoFallback, 1));
    ingreso.value = formatoFecha(ingresoFallback);
    salida.value = formatoFecha(salidaFallback);

    ingreso.addEventListener("change", () => {
      if (!ingreso.value) return;
      const minStr = formatoFecha(sumarDias(parseISO(ingreso.value), 1));
      salida.min = minStr;
      if (!salida.value || salida.value <= ingreso.value) salida.value = minStr;
    });
  }
}

function mostrarError(msg) {
  const el = document.getElementById("filtro-error");
  el.textContent = msg;
  el.style.display = msg ? "block" : "none";
}
function mostrarEstado(msg, tipo="info") {
  const el = document.getElementById("estado-resultados");
  el.className = `alert alert-${tipo}`;
  el.textContent = msg;
  el.style.display = msg ? "block" : "none";
}

function agruparPorHotel(habitaciones) {
  const mapa = new Map();
  for (const h of habitaciones) {
    if (!mapa.has(h.id_hotel)) {
      mapa.set(h.id_hotel, {
        id_hotel: h.id_hotel,
        nombre: h.hotel,
        ciudad: h.ciudad,
        provincia: h.provincia,
        direccion: h.direccion,
        categoria: h.categoria,
        foto_url: h.foto_url,
        descripcion: h.descripcion_hotel,
        servicios_hotel: h.servicios_hotel,
        habitaciones: [],
        precio_min: Number(h.precio_noche),
      });
    }
    const g = mapa.get(h.id_hotel);
    g.habitaciones.push(h);
    g.precio_min = Math.min(g.precio_min, Number(h.precio_noche));
  }
  return Array.from(mapa.values());
}

function renderHotelesSinDisponibilidad(grupos, filtro) {
  const cont = document.getElementById("lista-hoteles");
  cont.innerHTML = "";

  if (!grupos.length) {
    mostrarEstado("No encontramos hoteles para ese destino.", "warning");
    return;
  }

  mostrarEstado(`Mostrando ${grupos.length} hotel(es). Para ver disponibilidad real, elegí fechas de ingreso y salida.`, "info");

  const params = new URLSearchParams();
  if (filtro.destino) params.set("destino", filtro.destino);
  if (filtro.fecha_ingreso) params.set("fecha_ingreso", filtro.fecha_ingreso);
  if (filtro.fecha_salida) params.set("fecha_salida", filtro.fecha_salida);
  if (filtro.camas) params.set("camas", filtro.camas);
  if (filtro.servicios && filtro.servicios.length) params.set("servicios", filtro.servicios.join(","));
  const qs = params.toString();

  for (const hotel of grupos) {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4 mb-4";
    const foto = hotel.foto_url || "img/tm-img-01.jpg";
    const estrellas = "★".repeat(hotel.categoria || 0);
    const href = `hotel.html?id=${hotel.id_hotel}${qs ? "&" + qs : ""}`;
    col.innerHTML = `
      <article class="hotel-card">
        <img src="${foto}" alt="${hotel.nombre}" onerror="this.src='img/tm-img-01.jpg'">
        <div class="hotel-card-body">
          <div class="text-warning mb-1">${estrellas}</div>
          <h4 class="text-uppercase mb-1">${hotel.nombre}</h4>
          <p class="meta mb-2">${hotel.ciudad}, ${hotel.provincia}</p>
          <p class="mb-2">${(hotel.descripcion || "").slice(0, 120)}${(hotel.descripcion || "").length > 120 ? "…" : ""}</p>
          <p class="meta mb-3">Consultá disponibilidad eligiendo fechas.</p>
          <a class="btn btn-primary tm-btn text-uppercase btn-block" href="${href}">Ver hotel</a>
        </div>
      </article>
    `;
    cont.appendChild(col);
  }
}

function renderHoteles(grupos, filtro) {
  const cont = document.getElementById("lista-hoteles");
  cont.innerHTML = "";

  if (!grupos.length) {
    mostrarEstado("No encontramos hoteles con habitaciones disponibles para ese filtro. Probá cambiando fechas, destino o cantidad de camas.", "warning");
    return;
  }

  mostrarEstado(`Encontramos ${grupos.length} hotel(es) con disponibilidad.`, "success");

  const params = new URLSearchParams();
  if (filtro.destino) params.set("destino", filtro.destino);
  if (filtro.fecha_ingreso) params.set("fecha_ingreso", filtro.fecha_ingreso);
  if (filtro.fecha_salida) params.set("fecha_salida", filtro.fecha_salida);
  if (filtro.camas) params.set("camas", filtro.camas);
  if (filtro.servicios && filtro.servicios.length) params.set("servicios", filtro.servicios.join(","));
  const qs = params.toString();

  for (const hotel of grupos) {
    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4 mb-4";

    const foto = hotel.foto_url || "img/tm-img-01.jpg";
    const estrellas = "★".repeat(hotel.categoria || 0);
    const habs = hotel.habitaciones
      .slice(0, 3)
      .map(h => `<span class="badge-camas">Hab. ${h.numero} · ${h.cantidad_camas} cama(s) · ${h.capacidad} pers.</span>`)
      .join("");
    const mas = hotel.habitaciones.length > 3 ? `<span class="badge-camas">+${hotel.habitaciones.length - 3} más</span>` : "";

    // Link a la página de detalle del hotel conservando el filtro (para que el compañero lo use)
    const href = `hotel.html?id=${hotel.id_hotel}${qs ? "&" + qs : ""}`;

    col.innerHTML = `
      <article class="hotel-card">
        <img src="${foto}" alt="${hotel.nombre}" onerror="this.src='img/tm-img-01.jpg'">
        <div class="hotel-card-body">
          <div class="text-warning mb-1">${estrellas}</div>
          <h4 class="text-uppercase mb-1">${hotel.nombre}</h4>
          <p class="meta mb-2">${hotel.ciudad}, ${hotel.provincia}</p>
          <p class="mb-2">${(hotel.descripcion || "").slice(0, 120)}${(hotel.descripcion || "").length > 120 ? "…" : ""}</p>
          <div class="mb-2">${habs}${mas}</div>
          <p class="precio mb-3">Desde $${Number(hotel.precio_min).toFixed(2)} / noche</p>
          <a class="btn btn-primary tm-btn text-uppercase btn-block" href="${href}">Ver hotel</a>
        </div>
      </article>
    `;
    cont.appendChild(col);
  }
}

async function buscarYMostrar(filtro) {
  mostrarError("");

  guardarFiltro(filtro);
  // mantener la URL sincronizada (permite compartir/recargar)
  const params = new URLSearchParams();
  if (filtro.destino) params.set("destino", filtro.destino);
  if (filtro.fecha_ingreso) params.set("fecha_ingreso", filtro.fecha_ingreso);
  if (filtro.fecha_salida) params.set("fecha_salida", filtro.fecha_salida);
  if (filtro.camas) params.set("camas", filtro.camas);
  if (filtro.servicios && filtro.servicios.length) params.set("servicios", filtro.servicios.join(","));
  const qs = params.toString();
  history.replaceState(null, "", `hoteles.html${qs ? "?" + qs : ""}`);

  // si no hay fechas, mostramos todos los hoteles (sin filtro de disponibilidad)
  if (!filtro.fecha_ingreso || !filtro.fecha_salida) {
    mostrarEstado("Mostrando hoteles. Elegí fechas de ingreso y salida para ver disponibilidad real.", "info");
    document.getElementById("lista-hoteles").innerHTML = "";
    try {
      const resp = await fetch(`${API_BASE}/hoteles`);
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "No se pudo cargar la lista de hoteles.");
      let hoteles = data;
      if (filtro.destino) {
        const d = normalizarTexto(filtro.destino);
        hoteles = hoteles.filter(h =>
          normalizarTexto(h.nombre).includes(d) ||
          normalizarTexto(h.ciudad).includes(d) ||
          normalizarTexto(h.provincia).includes(d)
        );
      }
      if (filtro.servicios && filtro.servicios.length) {
        hoteles = hoteles.filter((h) => {
          const txt = normalizarTexto((h.servicios || "") + " " + (h.descripcion || ""));
          return filtro.servicios.every((s) => {
            let sv = normalizarTexto(s);
            if (sv === "vistas") sv = "vista";
            if (sv === "wi-fi") sv = "wifi";
            return txt.includes(sv);
          });
        });
      }
      const grupos = hoteles.map(h => ({
        id_hotel: h.id_hotel,
        nombre: h.nombre,
        ciudad: h.ciudad,
        provincia: h.provincia,
        direccion: h.direccion,
        categoria: h.categoria,
        foto_url: h.foto_url,
        descripcion: h.descripcion,
        servicios_hotel: h.servicios,
        habitaciones: [],
        precio_min: null,
      }));
      renderHotelesSinDisponibilidad(grupos, filtro);
    } catch (err) {
      console.error(err);
      mostrarEstado("No se pudo conectar con el backend (" + API_BASE + "). " + (err.message || ""), "danger");
    }
    return;
  }

  if (filtro.fecha_salida <= filtro.fecha_ingreso) {
    mostrarError("La fecha de salida debe ser posterior a la de ingreso.");
    return;
  }

  mostrarEstado("Buscando disponibilidad...", "info");
  document.getElementById("lista-hoteles").innerHTML = "";

  try {
    const url = `${API_BASE}/habitaciones/disponibles?${params.toString()}`;
    const resp = await fetch(url);
    if (!resp.ok) {
      // si el endpoint de disponibilidad no existe todavia, caemos a listar hoteles
      if (resp.status === 404) throw new Error("ENDPOINT_NO_DISPONIBLE");
      const data = await resp.json().catch(() => ({}));
      throw new Error(data.error || "No se pudo consultar la disponibilidad.");
    }
    const data = await resp.json();
    const grupos = agruparPorHotel(data);
    renderHoteles(grupos, filtro);
  } catch (err) {
    console.error(err);
    if (err.message === "ENDPOINT_NO_DISPONIBLE" || err.message.includes("Failed to fetch") || err.message.includes("NetworkError")) {
      // fallback: mostrar hoteles por destino sin validar disponibilidad por fechas
      try {
        const resp2 = await fetch(`${API_BASE}/hoteles`);
        const data2 = await resp2.json();
        if (!resp2.ok) throw new Error(data2.error || "No se pudo cargar hoteles.");
        let hoteles = data2;
        if (filtro.destino) {
          const d = normalizarTexto(filtro.destino);
          hoteles = hoteles.filter(h =>
            normalizarTexto(h.nombre).includes(d) ||
            normalizarTexto(h.ciudad).includes(d) ||
            normalizarTexto(h.provincia).includes(d)
          );
        }
        if (filtro.servicios && filtro.servicios.length) {
          hoteles = hoteles.filter((h) => {
            const txt = normalizarTexto((h.servicios || "") + " " + (h.descripcion || ""));
            return filtro.servicios.every((s) => {
              let sv = normalizarTexto(s);
              if (sv === "vistas") sv = "vista";
              if (sv === "wi-fi") sv = "wifi";
              return txt.includes(sv);
            });
          });
        }
        const grupos = hoteles.map(h => ({
          id_hotel: h.id_hotel, nombre: h.nombre, ciudad: h.ciudad, provincia: h.provincia,
          direccion: h.direccion, categoria: h.categoria, foto_url: h.foto_url,
          descripcion: h.descripcion, servicios_hotel: h.servicios, habitaciones: [], precio_min: null,
        }));
        renderHotelesSinDisponibilidad(grupos, filtro);
        const nota = document.getElementById("estado-resultados");
        nota.className = "alert alert-warning";
        nota.textContent = (grupos.length ? `Mostrando ${grupos.length} hotel(es) por destino.` : "No encontramos hoteles para ese destino.") + " No se pudo verificar disponibilidad por fechas (el backend no tiene el endpoint o no esta corriendo).";
        return;
      } catch (e2) {
        mostrarEstado("No se pudo conectar con el backend (" + API_BASE + "). Para ver hoteles reales levantá el backend (npm run dev en backend, puerto 3000). Detalle: " + (err.message || "error de conexion"), "danger");
        return;
      }
    }
    mostrarEstado("No se pudo consultar la disponibilidad. Detalle: " + (err.message || "error"), "danger");
  }
}

function asegurarEstilosDatepicker() {
  if (document.getElementById('qs-datepicker-fix')) return;
  const style = document.createElement('style');
  style.id = 'qs-datepicker-fix';
  style.textContent = `
    .qs-datepicker { z-index: 99999 !important; }
    .tm-search-form .form-group, .filtros-resumen .form-group, .filtros-resumen [class*="col-"] { overflow: visible !important; }
    .tm-search-form, .filtros-resumen, .filtros-resumen form { overflow: visible !important; }
  `;
  document.head.appendChild(style);
}

document.addEventListener("DOMContentLoaded", () => {
  asegurarEstilosDatepicker();
  const filtro = leerFiltro();
  completarFormulario(filtro);

  document.getElementById("form-filtros").addEventListener("submit", (e) => {
    e.preventDefault();
    const camasRaw = document.getElementById("filtro-camas").value;
    const servicios = Array.from(document.querySelectorAll('input[name="servicios"]:checked')).map((c) => c.value);
    const nuevo = {
      destino: document.getElementById("filtro-destino").value.trim(),
      fecha_ingreso: document.getElementById("filtro-ingreso").value,
      fecha_salida: document.getElementById("filtro-salida").value,
      camas: (camasRaw && camasRaw !== "0") ? camasRaw : "",
      servicios,
    };
    buscarYMostrar(nuevo);
  });

  buscarYMostrar(filtro);
});
