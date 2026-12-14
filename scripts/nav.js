const usuarioGuardado = localStorage.getItem("usuario");

if (usuarioGuardado) {
    try {
        JSON.parse(usuarioGuardado);

        document.querySelectorAll("[data-auth-link]").forEach((enlace) => {
            enlace.textContent = "Ver perfil";
            enlace.href = "perfil.html";
        });
    } catch {
        localStorage.removeItem("usuario");
    }
}
