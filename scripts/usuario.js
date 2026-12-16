
const API_URL = "http://localhost:3000/api/usuarios";

const btnLogin = document.getElementById("btnLogin");
const btnRegistro = document.getElementById("btnRegistro");

const formLogin = document.getElementById("formLogin");
const formRegistro = document.getElementById("formRegistro");

const mensaje = document.getElementById("mensaje");


// CAMBIAR ENTRE LOGIN Y REGISTRO
btnLogin.addEventListener("click", () => {
    formLogin.classList.remove("oculto");
    formRegistro.classList.add("oculto");

    btnLogin.classList.add("activa");
    btnRegistro.classList.remove("activa");

    mensaje.textContent = "";
    mensaje.className = "mensaje";
});

btnRegistro.addEventListener("click", () => {
    formRegistro.classList.remove("oculto");
    formLogin.classList.add("oculto");

    btnRegistro.classList.add("activa");
    btnLogin.classList.remove("activa");

    mensaje.textContent = "";
    mensaje.className = "mensaje";
});


// REGISTRAR USUARIO
formRegistro.addEventListener("submit", async (event) => {
    event.preventDefault();

    const datosUsuario = {
        nombre: document.getElementById("nombre").value.trim(),
        apellido: document.getElementById("apellido").value.trim(),
        email: document.getElementById("emailRegistro").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        contrasena: document.getElementById("contrasenaRegistro").value
    };

    try {
        const respuesta = await fetch(`${API_URL}/registro`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datosUsuario)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            const mensajeError = respuesta.status === 409
                ? "El usuario ya está registrado"
                : resultado.error || "No se pudo registrar el usuario";

            throw new Error(mensajeError);
        }

        mensaje.textContent = resultado.mensaje;
        mensaje.className = "mensaje exito";

        formRegistro.reset();

        // Cambiar al login después del registro
        setTimeout(() => {
            btnLogin.click();
            document.getElementById("emailLogin").value = datosUsuario.email;
        }, 1200);

    } catch (error) {
        mensaje.textContent = error.message;
        mensaje.className = "mensaje error";
    }
});


// INICIAR SESIÓN
formLogin.addEventListener("submit", async (event) => {
    event.preventDefault();

    const datosLogin = {
        email: document.getElementById("emailLogin").value.trim(),
        contrasena: document.getElementById("contrasenaLogin").value
    };

    try {
        const respuesta = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datosLogin)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || "No se pudo iniciar sesión");
        }

        // Guardar token y datos básicos del usuario
        localStorage.setItem("token", resultado.token);
        localStorage.setItem("usuario", JSON.stringify(resultado.usuario));

        mensaje.textContent = `¡Bienvenido, ${resultado.usuario.nombre}!`;
        mensaje.className = "mensaje exito";

        formLogin.reset();

        console.log("Usuario autenticado:", resultado.usuario);
        console.log("Token recibido:", resultado.token);

    } catch (error) {
        mensaje.textContent = error.message;
        mensaje.className = "mensaje error";
    }
});
