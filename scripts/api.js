//Archivo para hacer todos los post y gets defaults


const API_URL = "http://localhost:3000/api";



//llamada al backend para enviar la reserva
async function enviarReserva(datos) {
    const token = localStorage.getItem("token");
    if (!token) {
        throw new Error("Iniciá sesión para poder realizar una reserva.");
    }

    const respuesta = await fetch(`${API_URL}/reservas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al crear la reserva");
    }

    return resultado;
}

async function obtenerHabitacionesDisponibles(fechaIngreso, fechaSalida) {
    const parametros = new URLSearchParams({
        fecha_ingreso: fechaIngreso,
        fecha_salida: fechaSalida
    });
    const respuesta = await fetch(`${API_URL}/habitaciones/disponibles?${parametros.toString()}`);
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo consultar la tarifa de la habitación.");
    }

    if (!Array.isArray(resultado)) {
        throw new Error("La respuesta de disponibilidad no tiene un formato válido.");
    }

    return resultado;
}
