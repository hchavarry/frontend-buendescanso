const usuarioGuardado = localStorage.getItem("usuario");

if (usuarioGuardado) {
    try {
        JSON.parse(usuarioGuardado);

        document.querySelectorAll("[data-auth-link]").forEach((enlace) => {
            enlace.innerHTML = '<i class="fa fa-user-circle-o mr-1"></i>Ver perfil';
            enlace.href = "perfil.html";
        });
    } catch {
        localStorage.removeItem("usuario");
    }
}
