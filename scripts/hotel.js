const API_URL = "http://localhost:3000/api/hoteles";

document.addEventListener("DOMContentLoaded", async () => {
  // agarro el id que viene en la url (ej: hotel.html?id=2)
  const params = new URLSearchParams(window.location.search);
  const hotelId = params.get("id");

  const contenedorDetalle = document.getElementById("detalle-hotel");
  const mensajeEstado = document.getElementById("estado-carga");

  // si entraron directo a hotel.html sin pasarle ningun id freno aca
  if (!hotelId) {
    mensajeEstado.textContent = "Falta el id del hotel en la url (ej: hotel.html?id=1).";
    return;
  }

  try {
    const respuesta = await fetch(`${API_URL}/${hotelId}`);

    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error("Ese hotel no existe en la base.");
      }
      throw new Error("No se pudo conectar con el servidor.");
    }

    const hotel = await respuesta.json();

    // saco el cartel de cargando y muestro la ficha del hotel
    mensajeEstado.style.display = "none";
    contenedorDetalle.style.display = "block";

    // cargo los datos basicos en el html
    document.title = `${hotel.nombre} - El Buen Descanso`;
    document.getElementById("hotel-nombre").textContent = hotel.nombre;
    document.getElementById("hotel-estrellas").textContent = "★".repeat(hotel.categoria || 0);
    document.getElementById("hotel-ubicacion").textContent =
      `${hotel.direccion}, ${hotel.ciudad}, ${hotel.provincia}`;
    document.getElementById("hotel-descripcion").textContent = hotel.descripcion;

    // si en la base no cargaron foto_url pongo una de relleno del template para que no quede rota
    const imgPrincipal = document.getElementById("hotel-foto");
    imgPrincipal.src = hotel.foto_url || "img/tm-img-01.jpg";
    imgPrincipal.alt = hotel.nombre;

    // en la tabla 'fotos' viene como texto separado por comas, asi que lo parto para armar la galeria
    const galeria = document.getElementById("hotel-galeria");
    galeria.innerHTML = "";
    if (hotel.fotos) {
      hotel.fotos
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean)
        .forEach((url) => {
          const col = document.createElement("div");
          col.className = "col-md-4 mb-3";
          col.innerHTML = `<img src="${url}" alt="${hotel.nombre}" class="img-fluid rounded" style="width: 100%; height: 220px; object-fit: cover;">`;
          galeria.appendChild(col);
        });
    }

    // lo mismo con 'servicios', los separo por coma y armo una etiqueta por cada uno
    const listaServicios = document.getElementById("hotel-servicios");
    listaServicios.innerHTML = "";
    if (hotel.servicios) {
      hotel.servicios
        .split(/[;,]/)
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((servicio) => {
          const li = document.createElement("li");
          li.className = "list-inline-item badge badge-info p-2 mr-2 mb-2";
          li.textContent = servicio;
          listaServicios.appendChild(li);
        });
    } else {
      listaServicios.innerHTML = "<li>Sin servicios detallados.</li>";
    }
  } catch (error) {
    console.error(error);
    mensajeEstado.textContent = error.message;
  }
});
