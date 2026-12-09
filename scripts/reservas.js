const formulario = document.getElementById("formReserva");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fechaIngreso = document.getElementById("fechaIngreso").value;
    const fechaSalida = document.getElementById("fechaSalida").value;

    if (fechaSalida <= fechaIngreso) {
        mensaje.textContent = "La fecha de salida debe ser posterior a la fecha de ingreso.";
        return;
    }

    const datosReserva = {
        id_usuario: Number(document.getElementById("idUsuario").value),
        id_habitacion: Number(document.getElementById("idHabitacion").value),
        fecha_ingreso: fechaIngreso,
        fecha_salida: fechaSalida,
        cantidad_huespedes: Number(document.getElementById("cantidadHuespedes").value)
    };

    try {
        const resultado = await enviarReserva(datosReserva);

        mensaje.textContent = resultado.mensaje || "Reserva creada correctamente";
        formulario.reset();
    } catch (error) {
        mensaje.textContent = error.message;
    }
});