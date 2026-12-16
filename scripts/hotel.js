const API_URL = "http://localhost:3000/api";
const FOTO_FALLBACK = "img/tm-img-01.jpg";

function fechaISO(diasDesdeHoy) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + diasDesdeHoy);
  return fecha.toISOString().split("T")[0];
}

function calcularNoches(ingreso, salida) {
  const inicio = new Date(`${ingreso}T00:00:00`);
  const fin = new Date(`${salida}T00:00:00`);
  const diff = Math.round((fin - inicio) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function formatearPesos(valor) {
  return Number(valor).toLocaleString("es-AR", { maximumFractionDigits: 0 });
}

function iconoParaServicio(texto) {
  const s = texto.toLowerCase();
  if (s.includes("wifi") || s.includes("internet")) return "fa-wifi";
  if (s.includes("pileta") || s.includes("piscina")) return "fa-tint";
  if (s.includes("desayuno") || s.includes("café") || s.includes("cafe")) return "fa-coffee";
  if (s.includes("estacionamiento") || s.includes("cochera")) return "fa-car";
  if (s.includes("spa") || s.includes("sauna") || s.includes("hidromasaje") || s.includes("jacuzzi")) return "fa-leaf";
  if (s.includes("restaurante") || s.includes("bodega")) return "fa-cutlery";
  if (s.includes("gimnasio")) return "fa-heartbeat";
  if (s.includes("traslado") || s.includes("aeropuerto")) return "fa-plane";
  if (s.includes("tv") || s.includes("smart")) return "fa-television";
  if (s.includes("aire") || s.includes("calefacción") || s.includes("calefaccion")) return "fa-snowflake-o";
  if (s.includes("caja") || s.includes("seguridad")) return "fa-lock";
  if (s.includes("cocina") || s.includes("minibar")) return "fa-glass";
  if (s.includes("terraza") || s.includes("balcón") || s.includes("balcon") || s.includes("vista")) return "fa-sun-o";
  if (s.includes("recepción") || s.includes("recepcion")) return "fa-bell-o";
  return "fa-check-circle-o";
}

function leerBusquedaGuardada() {
  try {
    return JSON.parse(sessionStorage.getItem("buendescanso_busqueda")) || {};
  } catch {
    return {};
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const hotelId = params.get("id");
  const estado = document.getElementById("estado-carga");
  const detalle = document.getElementById("detalle-hotel");

  const busquedaGuardada = leerBusquedaGuardada();
  const paramsVolver = new URLSearchParams();
  const destinoPrevio = params.get("destino") || busquedaGuardada.destino;
  const ingresoPrevio = params.get("fecha_ingreso") || busquedaGuardada.fecha_ingreso;
  const salidaPrevio = params.get("fecha_salida") || busquedaGuardada.fecha_salida;
  const camasPrevio = params.get("camas") || busquedaGuardada.camas;
  let serviciosPrevios = [];
  const serviciosParam = params.get("servicios");
  if (serviciosParam) {
    serviciosPrevios = serviciosParam.split(",").map((s) => s.trim()).filter(Boolean);
  } else if (busquedaGuardada.servicios && Array.isArray(busquedaGuardada.servicios)) {
    serviciosPrevios = busquedaGuardada.servicios;
  }

  if (destinoPrevio) paramsVolver.set("destino", destinoPrevio);
  if (ingresoPrevio) paramsVolver.set("fecha_ingreso", ingresoPrevio);
  if (salidaPrevio) paramsVolver.set("fecha_salida", salidaPrevio);
  if (camasPrevio) paramsVolver.set("camas", camasPrevio);
  if (serviciosPrevios.length) paramsVolver.set("servicios", serviciosPrevios.join(","));

  if (paramsVolver.toString()) {
    document.getElementById("btn-volver-hoteles").href = `hoteles.html?${paramsVolver.toString()}`;
  }

  if (!hotelId) {
    estado.className = "alert alert-danger text-center";
    estado.textContent = "No se indicó ningún hotel. Volvé al listado para elegir uno.";
    return;
  }

  try {
    const resp = await fetch(`${API_URL}/hoteles/${encodeURIComponent(hotelId)}`);
    if (!resp.ok) {
      throw new Error(resp.status === 404 ? "El hotel solicitado no existe." : "No se pudo obtener el hotel.");
    }

    const hotel = await resp.json();

    document.title = `${hotel.nombre} - El Buen Descanso`;
    document.getElementById("hotel-nombre").textContent = hotel.nombre;
    document.getElementById("hotel-estrellas").textContent = "★".repeat(Number(hotel.categoria) || 0);
    document.getElementById("hotel-ubicacion").textContent = `${hotel.direccion}, ${hotel.ciudad}, ${hotel.provincia}`;
    document.getElementById("hotel-descripcion").textContent = hotel.descripcion || "Sin descripción disponible.";

    const fotoPrincipal = document.getElementById("hotel-foto");
    const galeria = document.getElementById("hotel-galeria");
    const listaFotos = [hotel.foto_url, ...(hotel.fotos ? hotel.fotos.split(",").map((u) => u.trim()) : [])]
      .filter(Boolean)
      .filter((url, idx, arr) => arr.indexOf(url) === idx);

    if (listaFotos.length === 0) listaFotos.push(FOTO_FALLBACK);

    fotoPrincipal.src = listaFotos[0];
    fotoPrincipal.alt = `Foto de ${hotel.nombre}`;
    fotoPrincipal.onerror = () => { fotoPrincipal.src = FOTO_FALLBACK; };

    galeria.innerHTML = "";
    listaFotos.slice(0, 4).forEach((url, idx) => {
      const col = document.createElement("div");
      col.className = "col-6 col-md-3 mb-2";

      const img = document.createElement("img");
      img.src = url;
      img.alt = `Vista ${idx + 1} de ${hotel.nombre}`;
      img.className = `img-fluid rounded galeria-thumb ${idx === 0 ? "activa" : ""}`;
      img.onerror = () => { img.src = FOTO_FALLBACK; };

      img.addEventListener("click", () => {
        fotoPrincipal.src = url;
        galeria.querySelectorAll(".galeria-thumb").forEach((el) => el.classList.remove("activa"));
        img.classList.add("activa");
      });

      col.appendChild(img);
      galeria.appendChild(col);
    });

    const listaServicios = document.getElementById("hotel-servicios");
    listaServicios.innerHTML = "";
    if (hotel.servicios) {
      hotel.servicios
        .split(/[;,]/)
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((servicio) => {
          const li = document.createElement("li");
          li.className = "list-inline-item badge-servicio mr-2 mb-2";
          li.innerHTML = `<i class="fa ${iconoParaServicio(servicio)}"></i> ${servicio}`;
          listaServicios.appendChild(li);
        });
    } else {
      listaServicios.innerHTML = "<li class='text-muted small'>Sin servicios detallados.</li>";
    }

    estado.classList.add("d-none");
    detalle.classList.remove("d-none");

    const inputIngreso = document.getElementById("hab-ingreso");
    const inputSalida = document.getElementById("hab-salida");
    const selectCamas = document.getElementById("hab-camas");
    const habError = document.getElementById("hab-error");
    const contHab = document.getElementById("contenedor-habitaciones");
    const resumenNoches = document.getElementById("resumen-noches");

    inputIngreso.value = ingresoPrevio || fechaISO(1);
    inputSalida.value = salidaPrevio || fechaISO(2);
    selectCamas.value = camasPrevio || "";
    document.querySelectorAll('#form-fechas-hotel input[name="servicios"]').forEach((c) => {
      c.checked = serviciosPrevios.includes(c.value);
    });

    async function cargarHabitaciones() {
      const ingreso = inputIngreso.value;
      const salida = inputSalida.value;
      const camas = selectCamas.value;
      const servicios = Array.from(document.querySelectorAll('#form-fechas-hotel input[name="servicios"]:checked')).map((c) => c.value);

      if (!ingreso || !salida || salida <= ingreso) {
        habError.textContent = "La fecha de check-out debe ser posterior al check-in.";
        habError.classList.remove("d-none");
        return;
      }
      habError.classList.add("d-none");

      const noches = calcularNoches(ingreso, salida);
      resumenNoches.textContent = `Estadía seleccionada: ${noches} ${noches === 1 ? "noche" : "noches"}`;
      contHab.innerHTML = "<div class='alert alert-info'>Buscando habitaciones disponibles...</div>";

      try {
        const query = new URLSearchParams({ fecha_ingreso: ingreso, fecha_salida: salida });
        if (camas) query.set("camas", camas);
        if (servicios.length) query.set("servicios", servicios.join(","));

        const respHab = await fetch(`${API_URL}/habitaciones/disponibles?${query.toString()}`);
        if (!respHab.ok) throw new Error("Error al consultar disponibilidad.");

        const todasDisponibles = await respHab.json();
        const delHotel = todasDisponibles.filter((h) => String(h.id_hotel) === String(hotelId));

        if (delHotel.length === 0) {
          contHab.innerHTML = `
            <div class="alert alert-warning mb-0">
              No hay habitaciones disponibles en este hotel para las fechas seleccionadas. Probá cambiando el check-in, el check-out o la cantidad de camas.
            </div>
          `;
          return;
        }

        const precioMinimo = Math.min(...delHotel.map((h) => Number(h.precio_noche)));
        document.getElementById("hotel-precio-desde").textContent = `$ ${formatearPesos(precioMinimo)}`;
        document.getElementById("bloque-tarifa-desde").classList.remove("d-none");

        contHab.innerHTML = "";
        delHotel.forEach((hab) => {
          const descripcionHab = hab.descripcion_habitacion || hab.descripcion || "";
          const serviciosHab = hab.servicios_habitacion || hab.servicios || "";
          const precioNoche = Number(hab.precio_noche);
          const totalEstadia = precioNoche * noches;
          const parametrosReserva = new URLSearchParams({
            id_habitacion: hab.id_habitacion,
            fecha_ingreso: ingreso,
            fecha_salida: salida,
          });
          const serviciosHtml = serviciosHab
            .split(/[;,]/)
            .map((s) => s.trim())
            .filter(Boolean)
            .map((s) => `<span><i class="fa ${iconoParaServicio(s)} mr-1"></i>${s}</span>`)
            .join("");

          const card = document.createElement("div");
          card.className = "habitacion-card";
          card.innerHTML = `
            <div class="row align-items-center">
              <div class="col-md-8">
                <h5 class="font-weight-bold mb-2">Habitación ${hab.numero} &middot; ${hab.tipo_cama}</h5>
                <div class="mb-2">
                  <span class="badge-hab"><i class="fa fa-user"></i> ${hab.capacidad} huésped${hab.capacidad > 1 ? "es" : ""}</span>
                  <span class="badge-hab"><i class="fa fa-bed"></i> ${hab.cantidad_camas} cama${hab.cantidad_camas > 1 ? "s" : ""}</span>
                  ${hab.desayuno_incluido ? `<span class="badge-hab badge-desayuno"><i class="fa fa-coffee"></i> Desayuno incluido</span>` : ""}
                </div>
                  ${descripcionHab ? `<p class="text-muted small mb-2">${descripcionHab}</p>` : ""}
                  <div class="hab-servicios-linea">${serviciosHtml}</div>
              </div>
              <div class="col-md-4 text-md-right borde-precio mt-3 mt-md-0 pt-3 pt-md-0">
                <div class="habitacion-precio">$ ${formatearPesos(precioNoche)} <small class="text-muted font-weight-normal">/ noche</small></div>
                <p class="text-muted small mb-3">Total ${noches} noche${noches > 1 ? "s" : ""}: <strong>$ ${formatearPesos(totalEstadia)}</strong></p>
                <a href="reservas.html?${parametrosReserva.toString()}" class="btn btn-turquesa btn-block">Reservar habitación</a>
              </div>
            </div>
          `;
          contHab.appendChild(card);
        });
      } catch (err) {
        console.error(err);
        contHab.innerHTML = "<div class='alert alert-danger mb-0'>No se pudieron cargar las habitaciones disponibles.</div>";
      }
    }

    document.getElementById("form-fechas-hotel").addEventListener("submit", (e) => {
      e.preventDefault();
      const servicios = Array.from(document.querySelectorAll('#form-fechas-hotel input[name="servicios"]:checked')).map((c) => c.value);
      sessionStorage.setItem(
        "buendescanso_busqueda",
        JSON.stringify({
          destino: destinoPrevio || "",
          fecha_ingreso: inputIngreso.value,
          fecha_salida: inputSalida.value,
          camas: selectCamas.value,
          servicios,
        })
      );
      cargarHabitaciones();
    });

    await cargarHabitaciones();
  } catch (err) {
    console.error(err);
    estado.className = "alert alert-danger text-center";
    estado.textContent = err.message || "Error al conectar con el servidor.";
  }
});