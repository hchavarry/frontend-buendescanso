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
    const contenido = document.createElement("span");
    texto.textContent = `${etiqueta}: `;
    contenido.textContent = String(valor);
    detalle.append(texto, contenido);
    return detalle;
}

function reservaCancelable(reserva) {
    if (String(reserva.estado || "").toLowerCase() !== "confirmada") {
        return false;
    }

    const fechaIngreso = String(reserva.fecha_ingreso || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaIngreso)) {
        return false;
    }

    const [anio, mes, dia] = fechaIngreso.split("-").map(Number);
    const fecha = new Date(anio, mes - 1, dia);
    if (fecha.getFullYear() !== anio || fecha.getMonth() + 1 !== mes || fecha.getDate() !== dia) {
        return false;
    }

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    return fecha > hoy;
}

async function cancelarReserva(idReserva, idUsuario, boton, estadoAccion) {
    if (!window.confirm("¿Querés cancelar esta reserva?")) {
        return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
        estadoAccion.textContent = "Iniciá sesión nuevamente para cancelar la reserva.";
        estadoAccion.classList.add("error");
        return;
    }

    const textoOriginal = boton.textContent;
    boton.disabled = true;
    boton.textContent = "Cancelando...";
    estadoAccion.textContent = "";
    estadoAccion.classList.remove("error");

    try {
        const respuesta = await fetch(
            `${API_URL}/reservas/${encodeURIComponent(idReserva)}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        const resultado = await respuesta.json().catch(() => null);

        if (!respuesta.ok) {
            throw new Error(resultado?.error || `No se pudo cancelar la reserva (HTTP ${respuesta.status}).`);
        }
        if (!resultado || typeof resultado !== "object") {
            throw new Error("El servidor devolvió una respuesta inválida al cancelar la reserva.");
        }

        const tarjeta = boton.closest(".reserva-item");
        tarjeta.querySelector("[data-estado-reserva] span").textContent = "Cancelada";
        estadoAccion.textContent = resultado.mensaje || "La reserva fue cancelada.";
        boton.remove();
    } catch (error) {
        estadoAccion.textContent = error.message;
        estadoAccion.classList.add("error");
        boton.disabled = false;
        boton.textContent = textoOriginal;
    }
}

//Toma las reservas recibidas y las muestra
function mostrarReservas(reservas, idUsuario) {
    if (!Array.isArray(reservas)) {
        throw new Error("La respuesta del servidor no tiene un formato válido.");
    }

    listaReservas.replaceChildren();

    if (reservas.length === 0) {
        mensajeReservas.textContent = "Todavía no tenés reservas.";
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
        const detalleEstado = crearDetalle("Estado", reserva.estado || "Confirmada");
        detalleEstado.dataset.estadoReserva = "";

        detalles.append(
            crearDetalle("Habitación", reserva.id_habitacion || reserva.habitacion || "No especificada"),
            crearDetalle("Ingreso", formatearFecha(reserva.fecha_ingreso)),
            crearDetalle("Salida", formatearFecha(reserva.fecha_salida)),
            crearDetalle("Huéspedes", reserva.cantidad_huespedes || "No especificado"),
            detalleEstado
        );

        tarjeta.append(titulo, detalles);

        if (reservaCancelable(reserva) && reserva.id_reserva) {
            const botonCancelar = document.createElement("button");
            botonCancelar.className = "boton-cancelar-reserva";
            botonCancelar.type = "button";
            botonCancelar.textContent = "Cancelar reserva";
            botonCancelar.setAttribute("aria-label", `Cancelar reserva ${reserva.id_reserva}`);

            const estadoAccion = document.createElement("p");
            estadoAccion.className = "cancelacion-mensaje";
            estadoAccion.setAttribute("role", "status");
            estadoAccion.setAttribute("aria-live", "polite");

            botonCancelar.addEventListener("click", () => {
                cancelarReserva(reserva.id_reserva, idUsuario, botonCancelar, estadoAccion);
            });

            tarjeta.append(botonCancelar, estadoAccion);
        }

        listaReservas.append(tarjeta);
    });
}

//Llamada al back para pedir las reservas del usuario
async function cargarReservas(usuario) {
    const idUsuario = usuario.id_usuario || usuario.id;
    if (!idUsuario) {
        throw new Error("no se encontró el id de la cuenta para consultar las reservas.");
    }

    const token = localStorage.getItem("token");
    if (!token) {
        throw new Error("Iniciá sesión nuevamente para consultar tus reservas.");
    }

    const respuesta = await fetch(
        `${API_URL}/reservas?id_usuario=${idUsuario}`,
        { headers: { Authorization: `Bearer ${token}` } }
    );
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error);
    }

    mostrarReservas(Array.isArray(resultado) ? resultado : resultado.reservas, idUsuario);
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
