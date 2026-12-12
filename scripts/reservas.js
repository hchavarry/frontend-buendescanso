const formulario = document.getElementById("formReserva");
const mensaje = document.getElementById("mensaje");
const habitacionSeleccionada = document.getElementById("habitacionSeleccionada");
const usuarioActual = document.getElementById("usuarioActual");
const estadoFechas = document.getElementById("estadoFechas");
const botonConfirmar = document.getElementById("btnConfirmarReserva");
const fechaIngreso = document.getElementById("fechaIngreso");
const fechaSalida = document.getElementById("fechaSalida");

const parametros = new URLSearchParams(window.location.search);
const idHabitacion = Number(parametros.get("id_habitacion"));
const STORAGE_KEY = "buendescanso_busqueda";

let idUsuario;
let fechasDisponibles = true;

function mostrarError(texto) {
    mensaje.textContent = texto;
    mensaje.classList.add("error");
    botonConfirmar.disabled = true;
}

function cargarUsuario() {
    const usuarioGuardado = localStorage.getItem("usuario");

    if (!usuarioGuardado) {
        mostrarError("Iniciá sesión para poder realizar una reserva.");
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
        mostrarError(error.message);
        usuarioActual.textContent = "No se pudieron leer los datos de la cuenta.";
    }
}

function cargarHabitacion() {
    if (!Number.isInteger(idHabitacion) || idHabitacion <= 0) {
        mostrarError("Falta seleccionar una habitación válida.");
        habitacionSeleccionada.textContent = "No se recibió una habitación.";
        return;
    }

    habitacionSeleccionada.textContent = `Habitación seleccionada: #${idHabitacion}`;
}

function leerFiltroBusqueda() {
    try {
        return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function fechaValida(valor) {
    if (!valor || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        return false;
    }

    const fecha = new Date(`${valor}T00:00:00`);
    const [anio, mes, dia] = valor.split("-").map(Number);

    return !Number.isNaN(fecha.getTime())
        && fecha.getFullYear() === anio
        && fecha.getMonth() + 1 === mes
        && fecha.getDate() === dia;
}

function cargarFechas() {
    const filtroBusqueda = leerFiltroBusqueda();
    const ingresoDesdeUrl = parametros.get("fecha_ingreso");
    const salidaDesdeUrl = parametros.get("fecha_salida");
    const ingreso = ingresoDesdeUrl || filtroBusqueda.fecha_ingreso || "";
    const salida = salidaDesdeUrl || filtroBusqueda.fecha_salida || "";

    if (!ingreso && !salida) {
        estadoFechas.textContent = "Indicá la fecha de ingreso y la fecha de salida.";
        return;
    }

    if (!fechaValida(ingreso) || !fechaValida(salida) || salida <= ingreso) {
        fechasDisponibles = false;
        mostrarError("Las fechas guardadas no son válidas.");
        estadoFechas.textContent = "Revisá las fechas de ingreso y salida.";
        return;
    }

    fechaIngreso.value = ingreso;
    fechaIngreso.defaultValue = ingreso;
    fechaSalida.value = salida;
    fechaSalida.defaultValue = salida;
    fechaIngreso.readOnly = true;
    fechaSalida.readOnly = true;
    estadoFechas.textContent = "Fechas cargadas desde la búsqueda.";
}

cargarUsuario();
cargarHabitacion();
cargarFechas();

if (idUsuario && fechasDisponibles && Number.isInteger(idHabitacion) && idHabitacion > 0) {
    botonConfirmar.disabled = false;
}

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const ingreso = fechaIngreso.value;
    const salida = fechaSalida.value;

    if (salida <= ingreso) {
        mensaje.textContent = "La fecha de salida debe ser posterior a la fecha de ingreso.";
        return;
    }

    const datosReserva = {
        id_usuario: idUsuario,
        id_habitacion: idHabitacion,
        fecha_ingreso: ingreso,
        fecha_salida: salida,
        cantidad_huespedes: Number(document.getElementById("cantidadHuespedes").value)
    };

    try {
        const resultado = await enviarReserva(datosReserva);

        mensaje.textContent = resultado.mensaje || "Reserva creada correctamente";
        mensaje.classList.remove("error");
        mensaje.classList.add("exito");
        formulario.reset();
    } catch (error) {
        mensaje.textContent = error.message;
    }
});