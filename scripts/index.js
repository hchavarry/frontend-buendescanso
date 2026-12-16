const provincias = [
  {
    "provincia": "Tucumán",
    "descripcion": "Tucumán es el destino ideal para una escapada corta porque al ser la provincia más chica del país tenés todo a mano: podés disfrutar de una gastronomía única con las mejores empanadas y sándwiches de milanesa, pasar de la selva de San Javier a los cerros de Tafí del Valle en pocas horas, y recorrer puntos históricos clave como la Casa de la Independencia y las Ruinas de Quilmes en un mismo viaje.",
    "imagen":["tucuman_1.jpeg","tucuman_2.jpeg","tucuman_3.jpeg"]
  },
  {
    "provincia": "Buenos Aires",
    "descripcion": "Buenos Aires es el destino ideal para una escapada o viaje lleno de contrastes porque combina una oferta cultural y nocturna inagotable con rincones históricos y naturales: podés recorrer barrios icónicos con arquitecturas únicas como San Telmo, La Boca o Palermo, disfrutar de su famosa gastronomía (desde parrillas clásicas y bodegones hasta pizzerías tradicionales), asistir a obras de teatro en la calle Corrientes y escapar rápidamente a la tranquilidad del Delta del Tigre o a pueblos de campo tradicionales a pocos kilómetros de la ciudad.",
    "imagen":[" buenos_aires_1.jpeg"," buenos_aires_2.jpeg"," buenos_aires_3.jpeg"]
},
  {
    "provincia": "Tierra del Fuego",
    "descripcion": "Tierra del Fuego es el destino ideal para una aventura inolvidable en el \"Fin del Mundo\" porque combina paisajes imponentes y actividades únicas en distancias cortas: podés navegar por el Canal Beagle, recorrer los bosques y lagos del Parque Nacional Tierra del Fuego, viajar en el histórico Tren del Fin del Mundo, practicar deportes de nieve en el Cerro Castor y disfrutar de una gastronomía patagónica incomparable con centolla fresca y cordero fueguino.",
    "imagen":["tierra_fuego_1.jpeg","tierra_fuego_2.jpeg","tierra_fuego_3.jpeg"]
},
  {
    "provincia": "Formosa",
    "descripcion": "Formosa es el destino ideal para los amantes de la naturaleza virgen y el ecoturismo porque ofrece paisajes salvajes poco explorados y una biodiversidad única: podés recorrer el Bañado La Estrella (una de las siete maravillas naturales de Argentina) para avistar yacarés, carpinchos y cientos de aves, explorar los senderos del Parque Nacional Río Pilcomayo, disfrutar de su costanera frente al río Paraguay y probar platos regionales auténticos a base de pescado de río, mandioca y chipá.",
    "imagen":["formosa_1.jpeg","formosa_2.jpeg","formosa_3.jpeg"]
}
]
const hoteles = [{
    "provincia": "Cordoba",
    "imagenes": {
      "1": "Hotel_Serrania_del_Sol_1.jpeg",
      "2": "Hotel_Serrania_del_Sol_2.jpeg",
      "3": "Hotel_Serrania_del_Sol_3.jpeg"
    },
    "nombre": "Hotel Serrania del Sol",
    "id": 1,
    "calle": "Av. de los Algarrobos 412",
    "estrellas": 4,
    "Descripcion": "Alojamiento tranquilo con vistas a las sierras y desayuno regional incluido.",
    "precio": 78000
  },
  {
    "provincia": "Cordoba",
    "imagenes": {
      "1": "Posada_El_Mirador_de_Punilla_1.jpeg",
      "2": "Posada_El_Mirador_de_Punilla_2.jpeg",
      "3": "Posada_El_Mirador_de_Punilla_3.jpeg"
    },
    "nombre": "Posada El Mirador de Punilla",
    "id": 2,
    "calle": "Camino del Tala 185",
    "estrellas": 3,
    "Descripcion": "Posada acogedora con patio arbolado y acceso rápido a senderos serranos.",
    "precio": 54000
  },
  {
    "provincia": "Cordoba",
    "imagenes": {
      "1": "Gran_Hotel_Valle_Encantado_1.jpeg",
      "2": "Gran_Hotel_Valle_Encantado_2.jpeg",
      "3": "Gran_Hotel_Valle_Encantado_3.jpeg"
    },
    "nombre": "Gran Hotel Valle Encantado",
    "id": 3,
    "calle": "Bv. San Martin 930",
    "estrellas": 5,
    "Descripcion": "Hotel de categoría con piscina climatizada, spa y restaurante de cocina local.",
    "precio": 125000
  },
  {
    "provincia": "Cordoba",
    "imagenes": {
      "1": "Hosteria_Brisas_del_Rio_1.jpeg",
      "2": "Hosteria_Brisas_del_Rio_2.jpeg",
      "3": "Hosteria_Brisas_del_Rio_3.jpeg"
    },
    "nombre": "Hosteria Brisas del Rio",
    "id": 4,
    "calle": "Calle Los Molles 74",
    "estrellas": 2,
    "Descripcion": "Opción sencilla y funcional a pocos pasos de la costanera para descansar.",
    "precio": 36000
  },
  {
    "provincia": "Formosa",
    "imagenes": {
      "1": "Hotel_Portal_del_Bermejo_1.jpeg",
      "2": "Hotel_Portal_del_Bermejo_2.jpeg",
      "3": "Hotel_Portal_del_Bermejo_3.jpeg"
    },
    "nombre": "Hotel Portal del Bermejo",
    "id": 5,
    "calle": "Av. Juan Domingo Peron 1120",
    "estrellas": 4,
    "Descripcion": "Habitaciones amplias con aire acondicionado y galería fresca para el descanso.",
    "precio": 72000
  },
  {
    "provincia": "Formosa",
    "imagenes": {
      "1": "Posada_Lapacho_Blanco_1.jpeg",
      "2": "Posada_Lapacho_Blanco_2.jpeg",
      "3": "Posada_Lapacho_Blanco_3.jpeg"
    },
    "nombre": "Posada Lapacho Blanco",
    "id": 6,
    "calle": "Calle Belgrano 508",
    "estrellas": 3,
    "Descripcion": "Ambiente familiar y atención cercana en una zona residencial tranquila.",
    "precio": 49000
  },
  {
    "provincia": "Formosa",
    "imagenes": {
      "1": "Hotel_Brisa_del_Paraguay_1.jpeg",
      "2": "Hotel_Brisa_del_Paraguay_2.jpeg",
      "3": "Hotel_Brisa_del_Paraguay_3.jpeg"
    },
    "nombre": "Hotel Brisa del Paraguay",
    "id": 7,
    "calle": "Costanera Sur 260",
    "estrellas": 4,
    "Descripcion": "Ideal para escapadas de fin de semana con pileta exterior y estacionamiento.",
    "precio": 75000
  },
  {
    "provincia": "Formosa",
    "imagenes": {
      "1": "Apart_Hotel_Estrella_del_Norte_1.jpeg",
      "2": "Apart_Hotel_Estrella_del_Norte_2.jpeg",
      "3": "Apart_Hotel_Estrella_del_Norte_3.jpeg"
    },
    "nombre": "Apart Hotel Estrella del Norte",
    "id": 8,
    "calle": "Calle Fontana 789",
    "estrellas": 3,
    "Descripcion": "Unidades equipadas pensadas para estadías cortas o viajes de trabajo.",
    "precio": 52000
  },
  {
    "provincia": "Tucuman",
    "imagenes": {
      "1": "Hotel_Jardines_del_Aconquija_1.jpeg",
      "2": "Hotel_Jardines_del_Aconquija_2.jpeg",
      "3": "Hotel_Jardines_del_Aconquija_3.jpeg"
    },
    "nombre": "Hotel Jardines del Aconquija",
    "id": 9,
    "calle": "Av. Mate de Luna 1540",
    "estrellas": 5,
    "Descripcion": "Elegancia clásica con amplios jardines y vistas despejadas hacia los cerros.",
    "precio": 118000
  },
  {
    "provincia": "Tucuman",
    "imagenes": {
      "1": "Posada_del_Naranjal_1.jpeg",
      "2": "Posada_del_Naranjal_2.jpeg",
      "3": "Posada_del_Naranjal_3.jpeg"
    },
    "nombre": "Posada del Naranjal",
    "id": 10,
    "calle": "Calle Crisostomo Alvarez 322",
    "estrellas": 3,
    "Descripcion": "Pequeña posada de estilo tradicional con aroma a azahar y desayuno casero.",
    "precio": 51000
  },
  {
    "provincia": "Tucuman",
    "imagenes": {
      "1": "Hotel_Senderos_de_Taficillo_1.jpeg",
      "2": "Hotel_Senderos_de_Taficillo_2.jpeg",
      "3": "Hotel_Senderos_de_Taficillo_3.jpeg"
    },
    "nombre": "Hotel Senderos de Taficillo",
    "id": 11,
    "calle": "Ruta de los Cerros 615",
    "estrellas": 4,
    "Descripcion": "Entorno verde y sereno, perfecto para desconectar y recorrer la naturaleza.",
    "precio": 81000
  },
  {
    "provincia": "Tucuman",
    "imagenes": {
      "1": "Hostal_Sol_de_la_Plaza_1.jpeg",
      "2": "Hostal_Sol_de_la_Plaza_2.jpeg",
      "3": "Hostal_Sol_de_la_Plaza_3.jpeg"
    },
    "nombre": "Hostal Sol de la Plaza",
    "id": 12,
    "calle": "Calle 24 de Septiembre 445",
    "estrellas": 2,
    "Descripcion": "Ubicación práctica y habitaciones cómodas para recorrer la ciudad a pie.",
    "precio": 34000
  },
  {
    "provincia": "Buenos Aires",
    "imagenes": {
      "1": "Hotel_Costa_y_Medanos_1.jpeg",
      "2": "Hotel_Costa_y_Medanos_2.jpeg",
      "3": "Hotel_Costa_y_Medanos_3.jpeg"
    },
    "nombre": "Hotel Costa y Medanos",
    "id": 13,
    "calle": "Av. del Libertador 2105",
    "estrellas": 4,
    "Descripcion": "Hotel moderno con habitaciones luminosas y excelente conectividad urbana.",
    "precio": 89000
  },
  {
    "provincia": "Buenos Aires",
    "imagenes": {
      "1": "Posada_Quinta_de_los_Robles_1.jpeg",
      "2": "Posada_Quinta_de_los_Robles_2.jpeg",
      "3": "Posada_Quinta_de_los_Robles_3.jpeg"
    },
    "nombre": "Posada Quinta de los Robles",
    "id": 14,
    "calle": "Calle Las Heras 812",
    "estrellas": 3,
    "Descripcion": "Espacio apacible rodeado de árboles, ideal para descansar lejos del ruido.",
    "precio": 59000
  },
  {
    "provincia": "Buenos Aires",
    "imagenes": {
      "1": "Gran_Hotel_Faro_del_Sur_1.jpeg",
      "2": "Gran_Hotel_Faro_del_Sur_2.jpeg",
      "3": "Gran_Hotel_Faro_del_Sur_3.jpeg"
    },
    "nombre": "Gran Hotel Faro del Sur",
    "id": 15,
    "calle": "Rambla Atlantica 1090",
    "estrellas": 5,
    "Descripcion": "Servicios completos, spa y salón de estar con vista al mar y relax total.",
    "precio": 140000
  },
  {
    "provincia": "Buenos Aires",
    "imagenes": {
      "1": "Hotel_Urbano_del_Parque_1.jpeg",
      "2": "Hotel_Urbano_del_Parque_2.jpeg",
      "3": "Hotel_Urbano_del_Parque_3.jpeg"
    },
    "nombre": "Hotel Urbano del Parque",
    "id": 16,
    "calle": "Av. Colon 670",
    "estrellas": 3,
    "Descripcion": "Propuesta práctica y confortable cerca de áreas verdes y comercios.",
    "precio": 62000
  },
  {
    "provincia": "Tierra Del Fuego",
    "imagenes": {
      "1": "Hotel_Austral_del_Beagle_1.jpeg",
      "2": "Hotel_Austral_del_Beagle_2.jpeg",
      "3": "Hotel_Austral_del_Beagle_3.jpeg"
    },
    "nombre": "Hotel Austral del Beagle",
    "id": 17,
    "calle": "Av. Maipu 945",
    "estrellas": 5,
    "Descripcion": "Diseño cálido en madera y piedra con vistas panorámicas al canal.",
    "precio": 165000
  },
  {
    "provincia": "Tierra Del Fuego",
    "imagenes": {
      "1": "Hosteria_Lenga_y_Nieve_1.jpeg",
      "2": "Hosteria_Lenga_y_Nieve_2.jpeg",
      "3": "Hosteria_Lenga_y_Nieve_3.jpeg"
    },
    "nombre": "Hosteria Lenga y Nieve",
    "id": 18,
    "calle": "Calle Gob. Paz 318",
    "estrellas": 3,
    "Descripcion": "Refugio acogedor con calefacción impecable y ambiente de montaña.",
    "precio": 74000
  },
  {
    "provincia": "Tierra Del Fuego",
    "imagenes": {
      "1": "Hotel_Fin_del_Mundo_Lodge_1.jpeg",
      "2": "Hotel_Fin_del_Mundo_Lodge_2.jpeg",
      "3": "Hotel_Fin_del_Mundo_Lodge_3.jpeg"
    },
    "nombre": "Hotel Fin del Mundo Lodge",
    "id": 19,
    "calle": "Camino del Glaciar 120",
    "estrellas": 4,
    "Descripcion": "Lodge tranquilo rodeado de bosques australes para viajeros aventureros.",
    "precio": 112000
  },
  {
    "provincia": "Tierra Del Fuego",
    "imagenes": {
      "1": "Posada_Bahía_Blanca_Austral_1.jpeg",
      "2": "Posada_Bahía_Blanca_Austral_2.jpeg",
      "3": "Posada_Bahía_Blanca_Austral_3.jpeg"
    },
    "nombre": "Posada Bahía Blanca Austral",
    "id": 20,
    "calle": "Calle San Martin 554",
    "estrellas": 2,
    "Descripcion": "Alojamiento sobrio y cálido, práctico para excursiones por la zona.",
    "precio": 48000
  },
  {
    "provincia": "Santa Cruz",
    "imagenes": {
      "1": "Hotel_Glaciar_y_Estepa_1.jpeg",
      "2": "Hotel_Glaciar_y_Estepa_2.jpeg",
      "3": "Hotel_Glaciar_y_Estepa_3.jpeg"
    },
    "nombre": "Hotel Glaciar y Estepa",
    "id": 21,
    "calle": "Av. del Libertador Gral. San Martin 1420",
    "estrellas": 4,
    "Descripcion": "Confort moderno y espacios amplios para reponer energías en la Patagonia.",
    "precio": 105000
  },
  {
    "provincia": "Santa Cruz",
    "imagenes": {
      "1": "Posada_Viento_Patagonico_1.jpeg",
      "2": "Posada_Viento_Patagonico_2.jpeg",
      "3": "Posada_Viento_Patagonico_3.jpeg"
    },
    "nombre": "Posada Viento Patagonico",
    "id": 22,
    "calle": "Calle Roca 289",
    "estrellas": 3,
    "Descripcion": "Atención amable y desayuno abundante en un entorno sereno y prolijo.",
    "precio": 68000
  },
  {
    "provincia": "Santa Cruz",
    "imagenes": {
      "1": "Gran_Hotel_Cumbres_del_Lago_1.jpeg",
      "2": "Gran_Hotel_Cumbres_del_Lago_2.jpeg",
      "3": "Gran_Hotel_Cumbres_del_Lago_3.jpeg"
    },
    "nombre": "Gran Hotel Cumbres del Lago",
    "id": 23,
    "calle": "Av. Costanera 730",
    "estrellas": 5,
    "Descripcion": "Hotel de primer nivel con vistas privilegiadas y spa para relajarse.",
    "precio": 155000
  },
  {
    "provincia": "Santa Cruz",
    "imagenes": {
      "1": "Hosteria_Piedra_Negra_1.jpeg",
      "2": "Hosteria_Piedra_Negra_2.jpeg",
      "3": "Hosteria_Piedra_Negra_3.jpeg"
    },
    "nombre": "Hosteria Piedra Negra",
    "id": 24,
    "calle": "Calle Sarmiento 198",
    "estrellas": 2,
    "Descripcion": "Habitaciones limpias y funcionales, ideales para estadías breves.",
    "precio": 45000
  },
  {
    "provincia": "Santiago Del Estero",
    "imagenes": {
      "1": "Hotel_Termas_y_Quebracho_1.jpeg",
      "2": "Hotel-Termas-y-Quebracho_2.jpeg",
      "3": "Hotel-Termas-y-Quebracho_3.jpeg"
    },
    "nombre": "Hotel Termas y Quebracho",
    "id": 25,
    "calle": "Av. Alsina 875",
    "estrellas": 4,
    "Descripcion": "Enfoque en el descanso y el bienestar con piscina y áreas de relax.",
    "precio": 76000
  },
  {
    "provincia": "Santiago Del Estero",
    "imagenes": {
      "1": "Posada_del_Sol_Santiagueno_1.jpeg",
      "2": "Posada_del_Sol_Santiagueno_2.jpeg",
      "3": "Posada_del_Sol_Santiagueno_3.jpeg"
    },
    "nombre": "Posada del Sol Santiagueno",
    "id": 26,
    "calle": "Calle Independencia 410",
    "estrellas": 3,
    "Descripcion": "Ambiente cálido y tradicional con patio fresco y trato cordial.",
    "precio": 48000
  },
  {
    "provincia": "Santiago Del Estero",
    "imagenes": {
      "1": "Gran_Hotel_Dulce_Amanecer_1.jpeg",
      "2": "Gran_Hotel_Dulce_Amanecer_2.jpeg",
      "3": "Gran_Hotel_Dulce_Amanecer_3.jpeg"
    },
    "nombre": "Gran Hotel Dulce Amanecer",
    "id": 27,
    "calle": "Av. Moreno 1260",
    "estrellas": 5,
    "Descripcion": "Hotel elegante con servicios completos, piscina y gastronomía regional.",
    "precio": 115000
  },
  {
    "provincia": "Santiago Del Estero",
    "imagenes": {
      "1": "Hotel_Brisas_del_Salado_1.jpeg",
      "2": "Hotel_Brisas_del_Salado_2.jpeg",
      "3": "Hotel_Brisas_del_Salado_3.jpeg"
    },
    "nombre": "Hotel Brisas del Salado",
    "id": 28,
    "calle": "Calle Rivadavia 530",
    "estrellas": 2,
    "Descripcion": "Alternativa económica y cómoda para moverse con facilidad por la ciudad.",
    "precio": 33000
  }
];
/* crea los elementos del option de las camas ,q se muestra en el inicio de las paginas  */
function formularios() {
    const puntero = document.getElementById("inputRoom")
    let i;
    for(i=0;i<10;i++){
        const opciones_habitaciones = document.createElement("option")
        opciones_habitaciones.value = i ;
        opciones_habitaciones.textContent = i === 0 ? "cualquier cantidad" : `${i} cama${i > 1 ? "s" : ""}` ;

        if (puntero) puntero.appendChild(opciones_habitaciones);
    }
}
function mostrar_descripcion(provincias){
  const contenedor = document.getElementById("tm-section-2");
  const tags = [
    "JARDÍN DE LA REPÚBLICA",
    "CULTURA Y GASTRONOMÍA",
    "FIN DEL MUNDO",
    "NATURALEZA VIRGEN"
  ];
  let i;
  let j;
  for(i=0 ; i<provincias.length;i+=2){
    contenedor.innerHTML +=`
      <section class="tm-slideshow-section">
        <div class="tm-slideshow" id="imagenes_${i}">

        </div>
        <div class="tm-slideshow-description tm-bg-primary">
          <span class="bd-destino-tag bd-tag-teal">${tags[i] || "DESTINO DESTACADO"}</span>
          <h2>${provincias[i].provincia}</h2>
          <p>${provincias[i].descripcion}</p>
          <a href="#tm-section-3" class="text-uppercase tm-btn tm-btn-white tm-btn-white-primary">Más información</a>
        </div>
      </section>`
    const imagenes_par = document.getElementById(`imagenes_${i}`);
    for (j=0 ; j<provincias[i].imagen.length;j++){
      const img = document.createElement("img");
      img.src =`img/${provincias[i].imagen[j].trim()}`;
      img.alt = provincias[i].provincia;
      img.className = "imagen"
      imagenes_par.appendChild(img);
    }
    contenedor.innerHTML +=`
      <section class="clearfix tm-slideshow-section tm-slideshow-section-reverse">
        <div class="tm-right tm-slideshow tm-slideshow-highlight" id="imagenes_${i+1}">

        </div>
        <div class="tm-slideshow-description tm-slideshow-description-left tm-bg-highlight">
          <span class="bd-destino-tag bd-tag-rose">${tags[i+1] || "DESTINO DESTACADO"}</span>
          <h2>${provincias[i+1].provincia}</h2>
          <p>${provincias[i+1].descripcion}</p>
          <a href="#tm-section-3" class="text-uppercase tm-btn tm-btn-white tm-btn-white-highlight">Más información</a>
        </div>
      </section>`
    const imagenes_impar = document.getElementById(`imagenes_${i+1}`);
    for (j=0 ; j<provincias[i+1].imagen.length;j++){
      const img_impar = document.createElement("img");
      img_impar.src =`img/${provincias[i+1].imagen[j].trim()}`;
      img_impar.alt = provincias[i+1].provincia;
      img_impar.className = "imagen"
      imagenes_impar.appendChild(img_impar);
    }
  }

  if (window.jQuery && $.fn.slick) {
    requestAnimationFrame(() => {
      $("#tm-section-2 .tm-slideshow").slick({
        dots: true,
        arrows: true,
        infinite: true,
        speed: 400,
        slidesToShow: 1,
        slidesToScroll: 1
      });
    });
  }
}
function normalizarProvincia(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function renderizarHotelesPorProvincia(listaHoteles) {
  const contenedores = {
    "cordoba": document.getElementById("Cordoba"),
    "formosa": document.getElementById("Formosa"),
    "tucuman": document.getElementById("Tucuman"),
    "buenos aires": document.getElementById("Buenos"),
    "tierra del fuego": document.getElementById("Tierra"),
    "santa cruz": document.getElementById("Santa"),
    "santiago del estero": document.getElementById("Santiago")
  };

  Object.values(contenedores).forEach((el) => {
    if (el) el.innerHTML = "";
  });

  const contadores = {};

  for (let i = 0; i < listaHoteles.length; i++) {
    const h = listaHoteles[i];
    const clave = normalizarProvincia(h.provincia);
    const destino = contenedores[clave];
    if (!destino) continue;

    // Máximo 4 hoteles por provincia para mantener parejo el diseño del index
    contadores[clave] = (contadores[clave] || 0) + 1;
    if (contadores[clave] > 4) continue;

    const urlDetalle = h.id_hotel ? `hotel.html?id=${h.id_hotel}` : "#";
    const imagenSrc = h.foto_url || (h.imagenes && h.imagenes["1"] ? `img/${h.imagenes["1"]}` : "img/bg-img-1.jpg");
    const direccion = h.direccion || h.calle || "";
    const ubicacionCompleta = [direccion, h.ciudad, h.provincia].filter(Boolean).join(", ");
    const descRaw = h.descripcion || h.Descripcion || "";
    const descripcion = descRaw.length > 130 ? descRaw.slice(0, 127).trimEnd() + "..." : descRaw;
    const precio = Number(h.precio_minimo ?? h.precio ?? 0).toLocaleString("es-AR");
    const estrellas = Number(h.categoria || h.estrellas || 0) > 0
      ? `<p class="tm-hotel-stars" style="color: #f59e0b; margin: 4px 0 6px; font-size: 0.9rem; letter-spacing: 2px;">${"★".repeat(Number(h.categoria || h.estrellas))}</p>`
      : "";

    destino.innerHTML += `
      <div class="tm-recommended-place">
        <img src="${imagenSrc}" alt="${h.nombre}" class="img-fluid tm-recommended-img">
        <div class="tm-recommended-description-box">
          <h3 class="tm-recommended-title">${h.nombre}</h3>
          ${estrellas}
          <p class="tm-text-highlight" style="display: flex; align-items: center; gap: 6px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0;">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>${ubicacionCompleta}</span>
          </p>
          <p class="tm-text-gray">${descripcion}</p>
        </div>
        <a href="${urlDetalle}" class="tm-recommended-price-box">
          <span style="display: block; font-size: 0.78rem; color: #64748b; text-transform: none; font-weight: 500; margin-bottom: 2px;">Desde</span>
          <p class="tm-recommended-price">$ ${precio} <span style="font-size: 0.82rem; font-weight: 400; color: #64748b;">/ noche</span></p>
          <p class="tm-recommended-price-link">Quiero saber más</p>
        </a>
      </div>`;
  }
}

async function mostrar_hoteles(hotelesFallback) {
  try {
    const base = typeof API_URL !== "undefined" ? API_URL : "http://localhost:3000/api";
    const res = await fetch(`${base}/habitaciones/disponibles`);
    if (!res.ok) throw new Error("Error HTTP al consultar hoteles");

    const habitaciones = await res.json();
    const mapaHoteles = new Map();

    for (const hab of habitaciones) {
      const id = hab.id_hotel;
      if (!id) continue;

      const precioHab = Number(hab.precio_noche || 0);
      if (!mapaHoteles.has(id)) {
        mapaHoteles.set(id, {
          id_hotel: id,
          nombre: hab.hotel || hab.nombre,
          ciudad: hab.ciudad,
          provincia: hab.provincia,
          direccion: hab.direccion,
          categoria: hab.categoria,
          descripcion: hab.descripcion_hotel || hab.descripcion,
          foto_url: hab.foto_url,
          precio_minimo: precioHab
        });
      } else {
        const actual = mapaHoteles.get(id);
        if (precioHab > 0 && (actual.precio_minimo === 0 || precioHab < actual.precio_minimo)) {
          actual.precio_minimo = precioHab;
        }
      }
    }

    // Priorizamos los 28 hoteles nuevos (fotos locales img/...) en orden ascendente
    const hotelesDB = Array.from(mapaHoteles.values()).sort((a, b) => {
      const aLocal = String(a.foto_url || "").startsWith("img/") ? 0 : 1;
      const bLocal = String(b.foto_url || "").startsWith("img/") ? 0 : 1;
      if (aLocal !== bLocal) return aLocal - bLocal;
      return a.id_hotel - b.id_hotel;
    });

    if (hotelesDB.length > 0) {
      renderizarHotelesPorProvincia(hotelesDB);
      return;
    }
  } catch (err) {
    console.warn("No se pudo conectar al backend, usando hoteles locales:", err);
  }

  renderizarHotelesPorProvincia(hotelesFallback);
}

function main(algo, hoteles) {
  formularios();
  mostrar_descripcion(algo);
  mostrar_hoteles(hoteles);
}

main(provincias, hoteles);