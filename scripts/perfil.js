const API_URL = "http://localhost:3000/api";

const mensajeReservas = document.getElementById("mensajeReservas");
const listaReservas = document.getElementById("listaReservas");


//Funcion que obtiene los id de las etiquetas para poner los datos del usuario
function cargarDatosPerfil(usuario) {
    document.getElementById("perfilNombre").textContent = usuario.nombre || "—";
    document.getElementById("perfilApellido").textContent = usuario.apellido || "—";
    document.getElementById("perfilEmail").textContent = usuario.email || "—";
    document.getElementById("perfilTelefono").textContent = usuario.telefono || "—";
}

//Funcion que le da formato a la fecha recibida del backend
function formatearFecha(fecha) {
    if (!fecha) return "No especificada";

    const partes = String(fecha).slice(0, 10).split("-");
    if (partes.length !== 3) return String(fecha);

    const [anio, mes, dia] = partes;
    return `${dia}/${mes}/${anio}`;
}

//Funcion auxiliar para mostrar el detalle de la reserva
function crearDetalle(etiqueta, valor) {
    const detalle = document.createElement("div");
    const texto = document.createElement("strong");
    texto.textContent = `${etiqueta}: `;
    detalle.append(texto, document.createTextNode(String(valor)));
    return detalle;
}

//Toma las reservas recibidas y las muestra
function mostrarReservas(reservas) {
    if (!Array.isArray(reservas)) {
        throw new Error("La respuesta del servidor no tiene un formato válido.");
    }

    listaReservas.replaceChildren();

    if (reservas.length === 0) {
        mensajeReservas.textContent = "Todavía no tenés reservas. Cuando hagas una, la vas a encontrar acá.";
        return;
    }

    mensajeReservas.textContent = "";

    reservas.forEach((reserva, indice) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "reserva-item";

        const titulo = document.createElement("h3");
        titulo.textContent = `Reserva ${reserva.id_reserva || reserva.id || indice + 1}`;

        const detalles = document.createElement("div");
        detalles.className = "reserva-detalles";
        detalles.append(
            crearDetalle("Habitación", reserva.id_habitacion || reserva.habitacion || "No especificada"),
            crearDetalle("Ingreso", formatearFecha(reserva.fecha_ingreso)),
            crearDetalle("Salida", formatearFecha(reserva.fecha_salida)),
            crearDetalle("Huéspedes", reserva.cantidad_huespedes || "No especificado"),
            crearDetalle("Estado", reserva.estado || "Confirmada")
        );

        tarjeta.append(titulo, detalles);
        listaReservas.append(tarjeta);
    });
}

//Llamada al back para pedir las reservas del usuario
async function cargarReservas(usuario) {
    const idUsuario = usuario.id_usuario || usuario.id;
    if (!idUsuario) {
        throw new Error("no se encontró el id de la cuenta para consultar las reservas.");
    }

    const respuesta = await fetch(
        `${API_URL}/reservas?id_usuario=${idUsuario}`
    );
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error);
    }

    mostrarReservas(Array.isArray(resultado) ? resultado : resultado.reservas);
}


//Tomamos los datos del usuario
const usuarioGuardado = localStorage.getItem("usuario");

if (!usuarioGuardado) {
    window.location.replace("usuario.html");
} else {
    try {
        const usuario = JSON.parse(usuarioGuardado);
        cargarDatosPerfil(usuario);
        cargarReservas(usuario).catch((error) => {
            mensajeReservas.textContent = error.message;
            mensajeReservas.classList.add("error");
        });
    } catch (error) {
        mensajeReservas.textContent = "No se pudieron leer los datos de tu cuenta.";
        mensajeReservas.classList.add("error");
    }
}

//Cerrar sesion
document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    window.location.replace("usuario.html");
});
