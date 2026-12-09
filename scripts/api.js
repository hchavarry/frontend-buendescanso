//Archivo para hacer todos los post y gets defaults


const API_URL = "http://localhost:3000/api";



//llamada al backend para enviar la reserva
async function enviarReserva(datos) {

    const respuesta = await fetch(`${API_URL}/reservas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.error || "Error al crear la reserva");
    }

    return resultado;
}