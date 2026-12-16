/**
 * Maneja el formulario de búsqueda del index.
 * - Inicializa calendarios en las fechas (UI de calendario)
 * - Guarda el filtro para que otras páginas (resultados / detalle hotel) lo usen
 * - Redirige a hoteles.html con los parámetros de búsqueda
 */
(function () {
  const STORAGE_KEY = "buendescanso_busqueda";

  function hoyISO() {
    // Usamos la fecha local, no UTC, para no corrernos un día de noche.
    return formatoFecha(new Date());
  }

  function sumarDiasISO(dias) {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return formatoFecha(d);
  }

  function formatoFecha(date) {
    // YYYY-MM-DD para que el backend lo entienda directo
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function convertirFechaISOaDate(valor) {
    if (!valor) return null;
    const d = new Date(valor + "T00:00:00");
    return isNaN(d.getTime()) ? null : d;
  }

  function sumarDias(fecha, dias) {
    const d = new Date(fecha);
    d.setDate(d.getDate() + dias);
    return d;
  }

  function guardarFiltro(filtro) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(filtro));
  }

  function leerFiltroGuardado() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || null;
    } catch {
      return null;
    }
  }

  function mostrarError(mensaje) {
    let el = document.getElementById("busqueda-error");
    if (!el) {
      el = document.createElement("p");
      el.id = "busqueda-error";
      el.style.color = "#b00020";
      el.style.marginTop = "10px";
      const form = document.querySelector(".tm-search-form");
      if (form) form.appendChild(el);
    }
    el.textContent = mensaje;
    el.style.display = mensaje ? "block" : "none";
  }

  function initCalendarios() {
    const inputIngreso = document.getElementById("inputCheckIn");
    const inputSalida = document.getElementById("inputCheckOut");
    if (!inputIngreso || !inputSalida) return;

    const hoy = convertirFechaISOaDate(hoyISO());
    const guardado = leerFiltroGuardado();

    // Fechas iniciales: las guardadas o, si no hay, mañana y pasado mañana.
    // Si la fecha guardada ya pasó, arrancamos desde mañana.
    let ingresoInicial = convertirFechaISOaDate(guardado?.fecha_ingreso) || convertirFechaISOaDate(sumarDiasISO(1));
    if (!ingresoInicial || ingresoInicial < hoy) {
      ingresoInicial = convertirFechaISOaDate(sumarDiasISO(1));
    }

    let salidaInicial = convertirFechaISOaDate(guardado?.fecha_salida);
    if (!salidaInicial || salidaInicial <= ingresoInicial) {
      salidaInicial = sumarDias(ingresoInicial, 1);
    }

    // Si la librería datepicker está disponible, la usamos (calendario visual).
    // Si no, dejamos el input como type="date" (fallback nativo).
    if (typeof datepicker === "function") {
      inputIngreso.type = "text";
      inputSalida.type = "text";
      inputIngreso.readOnly = true;
      inputSalida.readOnly = true;
      inputIngreso.setAttribute("autocomplete", "off");
      inputSalida.setAttribute("autocomplete", "off");
      inputIngreso.placeholder = "Elegí la fecha de ingreso";
      inputSalida.placeholder = "Elegí la fecha de salida";
      inputIngreso.style.cursor = "pointer";
      inputSalida.style.cursor = "pointer";
      inputIngreso.style.backgroundColor = "#fff";
      inputSalida.style.backgroundColor = "#fff";

      let pickerSalida;

      // La salida siempre debe ser al menos un día posterior al ingreso.
      function actualizarMinimoSalida(desdeIngreso) {
        const minimo = sumarDias(desdeIngreso, 1);
        pickerSalida.minDate = minimo;

        const salidaActual = convertirFechaISOaDate(inputSalida.value);
        const salidaElegida = salidaActual && salidaActual > desdeIngreso
          ? salidaActual
          : minimo;

        // setDate vuelve a dibujar el calendario para aplicar el nuevo mínimo.
        pickerSalida.setDate(salidaElegida);
      }

      const pickerIngreso = datepicker(inputIngreso, {
        minDate: hoy,
        dateSelected: ingresoInicial,
        formatter: (input, date) => { input.value = formatoFecha(date); },
        onSelect: (instancia) => {
          actualizarMinimoSalida(instancia.dateSelected);
        },
        position: "bl",
      });

      pickerSalida = datepicker(inputSalida, {
        minDate: sumarDias(ingresoInicial, 1),
        dateSelected: salidaInicial,
        formatter: (input, date) => { input.value = formatoFecha(date); },
        position: "bl",
      });

      // Valores iniciales visibles y calendario de salida con el mínimo correcto.
      pickerIngreso.setDate(ingresoInicial);
      pickerSalida.setDate(salidaInicial);

      // Al hacer click en el input, abrimos el calendario.
      [inputIngreso, inputSalida].forEach((inp) => {
        inp.addEventListener("click", () => inp.focus());
      });

      // Exponer por si se quiere depurar
      window.__pickers = { ingreso: pickerIngreso, salida: pickerSalida };
    } else {
      // Fallback: calendario nativo del navegador
      inputIngreso.type = "date";
      inputSalida.type = "date";
      inputIngreso.min = hoyISO();
      inputSalida.min = formatoFecha(sumarDias(ingresoInicial, 1));
      inputIngreso.value = formatoFecha(ingresoInicial);
      inputSalida.value = formatoFecha(salidaInicial);
      inputIngreso.addEventListener("change", () => {
        if (inputIngreso.value) {
          const minSalida = sumarDias(convertirFechaISOaDate(inputIngreso.value), 1);
          const minStr = formatoFecha(minSalida);
          inputSalida.min = minStr;
          if (!inputSalida.value || inputSalida.value <= inputIngreso.value) {
            inputSalida.value = minStr;
          }
        }
      });
    }
  }

  function initFormulario() {
    const form = document.querySelector(".tm-search-form");
    if (!form) return;

    // precargar destino/camas/servicios si había una búsqueda guardada
    const guardado = leerFiltroGuardado();
    if (guardado) {
      const destino = document.getElementById("inputCity");
      const camas = document.getElementById("inputRoom");
      if (destino && guardado.destino) destino.value = guardado.destino;
      if (camas && guardado.camas) camas.value = guardado.camas;
      if (guardado.servicios && guardado.servicios.length) {
        const checks = document.querySelectorAll('input[name="servicios"]');
        checks.forEach((c) => {
          if (guardado.servicios.includes(c.value)) c.checked = true;
        });
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      mostrarError("");

      const destino = (document.getElementById("inputCity")?.value || "").trim();
      const camasRaw = document.getElementById("inputRoom")?.value || "";
      const camas = (camasRaw && camasRaw !== "0") ? camasRaw : "";
      const fecha_ingreso = document.getElementById("inputCheckIn")?.value || "";
      const fecha_salida = document.getElementById("inputCheckOut")?.value || "";
      const servicios = Array.from(document.querySelectorAll('input[name="servicios"]:checked')).map((c) => c.value);

      if (!fecha_ingreso || !fecha_salida) {
        mostrarError("Elegí la fecha de ingreso y la fecha de salida.");
        return;
      }
      if (fecha_salida <= fecha_ingreso) {
        mostrarError("La fecha de salida debe ser posterior a la de ingreso.");
        return;
      }

      const filtro = { destino, fecha_ingreso, fecha_salida, camas, servicios };
      guardarFiltro(filtro);

      const params = new URLSearchParams();
      if (destino) params.set("destino", destino);
      params.set("fecha_ingreso", fecha_ingreso);
      params.set("fecha_salida", fecha_salida);
      if (camas) params.set("camas", camas);
      if (servicios.length) params.set("servicios", servicios.join(","));

      window.location.href = `hoteles.html?${params.toString()}`;
    });
  }

  function asegurarEstilosDatepicker() {
    if (document.getElementById('qs-datepicker-fix')) return;
    const style = document.createElement('style');
    style.id = 'qs-datepicker-fix';
    style.textContent = `
      .qs-datepicker-container { position: relative; }
      .qs-datepicker { z-index: 99999 !important; }
      .tm-search-form .form-group { overflow: visible !important; }
      .tm-search-form { overflow: visible !important; }
    `;
    document.head.appendChild(style);
  }

  document.addEventListener("DOMContentLoaded", function () {
    asegurarEstilosDatepicker();
    initCalendarios();
    initFormulario();
  });

  // Exponer helpers por si otro script/compañero los necesita
  window.BuenDescansoBusqueda = {
    STORAGE_KEY,
    leerFiltro: leerFiltroGuardado,
    guardarFiltro,
  };
})();
