const formulario = document.getElementById("formReserva");
const mensaje = document.getElementById("mensaje");
const habitacionSeleccionada = document.getElementById("habitacionSeleccionada");
const usuarioActual = document.getElementById("usuarioActual");
const estadoFechas = document.getElementById("estadoFechas");
const precioTotal = document.getElementById("precioTotal");
const detallePrecio = document.getElementById("detallePrecio");
const botonConfirmar = document.getElementById("btnConfirmarReserva");
const fechaIngreso = document.getElementById("fechaIngreso");
const fechaSalida = document.getElementById("fechaSalida");

const parametros = new URLSearchParams(window.location.search);
const idHabitacion = Number(parametros.get("id_habitacion"));
const STORAGE_KEY = "buendescanso_busqueda";

let idUsuario;
let fechasDisponibles = false;
let habitacionVerificada = false;
let reservaCreada = false;
let consultaTarifa = 0;
let errorUsuario = "";

function mostrarMensaje(texto, tipo = "") {
    mensaje.textContent = texto;
    mensaje.classList.remove("error", "exito");

    if (tipo) mensaje.classList.add(tipo);
}

function actualizarBoton() {
    botonConfirmar.disabled = !(
        idUsuario
        && Number.isInteger(idHabitacion)
        && idHabitacion > 0
        && fechasDisponibles
        && habitacionVerificada
        && !reservaCreada
    );
}

function cargarUsuario() {
    const usuarioGuardado = localStorage.getItem("usuario");

    if (!usuarioGuardado) {
        errorUsuario = "Iniciá sesión para poder realizar una reserva.";
        mostrarMensaje(errorUsuario, "error");
        usuarioActual.textContent = "No hay una cuenta iniciada.";
        return;
    }

    try {
        const usuario = JSON.parse(usuarioGuardado);
        idUsuario = Number(usuario.id_usuario || usuario.id);

        if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
            throw new Error("La cuenta guardada no tiene un ID válido.");
        }

        usuarioActual.textContent = `Cuenta: ${usuario.nombre || "Usuario"} ${usuario.apellido || ""}`.trim();
    } catch (error) {
        errorUsuario = error.message;
        mostrarMensaje(errorUsuario, "error");
        usuarioActual.textContent = "No se pudieron leer los datos de la cuenta.";
    }
}

function cargarHabitacion() {
    if (!Number.isInteger(idHabitacion) || idHabitacion <= 0) {
        mostrarMensaje("Falta seleccionar una habitación válida.", "error");
        habitacionSeleccionada.textContent = "No se recibió una habitación.";
        return;
    }

    habitacionSeleccionada.textContent = `Habitación #${idHabitacion}`;
}

function leerFiltroBusqueda() {
    try {
        return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function fechaValida(valor) {
    if (!valor || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;

    const fecha = new Date(`${valor}T00:00:00`);
    const [anio, mes, dia] = valor.split("-").map(Number);

    return !Number.isNaN(fecha.getTime())
        && fecha.getFullYear() === anio
        && fecha.getMonth() + 1 === mes
        && fecha.getDate() === dia;
}

function cargarFechas() {
    const filtroBusqueda = leerFiltroBusqueda();
    const ingreso = parametros.get("fecha_ingreso") || filtroBusqueda.fecha_ingreso || "";
    const salida = parametros.get("fecha_salida") || filtroBusqueda.fecha_salida || "";

    if (fechaValida(ingreso)) fechaIngreso.value = ingreso;
    if (fechaValida(salida)) fechaSalida.value = salida;

    if (fechaValida(ingreso) && fechaValida(salida) && salida > ingreso) {
        fechaIngreso.readOnly = true;
        fechaSalida.readOnly = true;
        estadoFechas.textContent = "Fechas cargadas desde la búsqueda.";
        return;
    }

    estadoFechas.textContent = "Elegí una fecha de ingreso y otra de salida.";
}

function calcularNoches(ingreso, salida) {
    const [anioIngreso, mesIngreso, diaIngreso] = ingreso.split("-").map(Number);
    const [anioSalida, mesSalida, diaSalida] = salida.split("-").map(Number);
    const inicio = Date.UTC(anioIngreso, mesIngreso - 1, diaIngreso);
    const fin = Date.UTC(anioSalida, mesSalida - 1, diaSalida);

    return Math.round((fin - inicio) / (24 * 60 * 60 * 1000));
}

function formatearPesos(valor) {
    return Number(valor).toLocaleString("es-AR", { maximumFractionDigits: 0 });
}

function formatearFecha(valor) {
    const [anio, mes, dia] = valor.split("-");
    return `${dia}/${mes}/${anio}`;
}

async function actualizarTarifa() {
    const consultaActual = ++consultaTarifa;
    const ingreso = fechaIngreso.value;
    const salida = fechaSalida.value;

    habitacionVerificada = false;
    actualizarBoton();

    if (!Number.isInteger(idHabitacion) || idHabitacion <= 0) {
        precioTotal.textContent = "—";
        detallePrecio.textContent = "Seleccioná una habitación para consultar el total.";
        return;
    }

    if (!fechaValida(ingreso) || !fechaValida(salida) || salida <= ingreso) {
        fechasDisponibles = false;
        precioTotal.textContent = "—";
        detallePrecio.textContent = "Completá fechas válidas para consultar el total.";
        estadoFechas.textContent = "Elegí una fecha de ingreso y otra de salida.";
        actualizarBoton();
        return;
    }

    fechasDisponibles = true;
    const noches = calcularNoches(ingreso, salida);
    precioTotal.textContent = "Verificando tarifa...";
    detallePrecio.textContent = "";
    estadoFechas.textContent = `${formatearFecha(ingreso)} al ${formatearFecha(salida)} · ${noches} ${noches === 1 ? "noche" : "noches"}`;

    try {
        const habitaciones = await obtenerHabitacionesDisponibles(ingreso, salida);
        if (consultaActual !== consultaTarifa) return;

        const habitacion = habitaciones.find((item) => String(item.id_habitacion) === String(idHabitacion));
        if (!habitacion) {
            throw new Error("La habitación ya no está disponible para esas fechas.");
        }

        const precioNoche = Number(habitacion.precio_noche);
        if (!Number.isFinite(precioNoche) || precioNoche < 0) {
            throw new Error("No se pudo obtener una tarifa válida para esta habitación.");
        }

        precioTotal.textContent = `$ ${formatearPesos(precioNoche * noches)}`;
        detallePrecio.textContent = `$ ${formatearPesos(precioNoche)} por noche × ${noches} ${noches === 1 ? "noche" : "noches"}`;
        habitacionSeleccionada.textContent = habitacion.numero
            ? `Habitación ${habitacion.numero} · #${idHabitacion}`
            : `Habitación #${idHabitacion}`;
        habitacionVerificada = true;
        mostrarMensaje(errorUsuario, errorUsuario ? "error" : "");
    } catch (error) {
        if (consultaActual !== consultaTarifa) return;
        precioTotal.textContent = "No disponible";
        detallePrecio.textContent = "No se pudo confirmar la tarifa para estas fechas.";
        mostrarMensaje(error.message, "error");
    }

    actualizarBoton();
}

cargarUsuario();
cargarHabitacion();
cargarFechas();
actualizarTarifa();
actualizarBoton();

fechaIngreso.addEventListener("change", actualizarTarifa);
fechaSalida.addEventListener("change", actualizarTarifa);

document.querySelectorAll('input[name="metodo_pago"]').forEach((opcion) => {
    opcion.addEventListener("change", () => {
        document.querySelectorAll(".metodo-pago").forEach((metodo) => {
            metodo.classList.toggle("seleccionado", metodo.querySelector("input").checked);
        });
    });
});

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const ingreso = fechaIngreso.value;
    const salida = fechaSalida.value;

    if (!fechaValida(ingreso) || !fechaValida(salida) || salida <= ingreso) {
        mostrarMensaje("La fecha de salida debe ser posterior a la fecha de ingreso.", "error");
        return;
    }

    if (!habitacionVerificada) {
        mostrarMensaje("Esperá a que se confirme la disponibilidad y el precio de la habitación.", "error");
        return;
    }

    const metodoPago = formulario.querySelector('input[name="metodo_pago"]:checked')?.value;
    if (!metodoPago) {
        mostrarMensaje("Elegí un método de pago preferido.", "error");
        return;
    }

    const datosReserva = {
        id_usuario: idUsuario,
        id_habitacion: idHabitacion,
        fecha_ingreso: ingreso,
        fecha_salida: salida,
        cantidad_huespedes: Number(document.getElementById("cantidadHuespedes").value),
        metodo_pago: metodoPago
    };

    try {
        const resultado = await enviarReserva(datosReserva);

        mostrarMensaje(resultado.mensaje || "Reserva creada correctamente", "exito");
        reservaCreada = true;
        botonConfirmar.textContent = "Reserva confirmada";
        actualizarBoton();
    } catch (error) {
        mostrarMensaje(error.message, "error");
    }
});
