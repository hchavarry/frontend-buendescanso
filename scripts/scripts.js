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


function formularios() {
    const puntero = document.getElementById("inputRoom")
    const puntero_2 = document.getElementById("inputAdult")
    const puntero_3 = document.getElementById("inputChildren")
    let i;
    for(i=0;i<10;i++){
        const opciones = document.createElement("option");
        const opciones_habitaciones = document.createElement("option")
        const opciones_chicos = document.createElement("option");
        opciones.value = i;
        opciones.textContent= i;

        opciones_habitaciones.value = i ;
        opciones_habitaciones.textContent = `${i} habitaciones` ;
        
        opciones_chicos.value = i
        opciones_chicos.textContent = i;
        
        puntero.appendChild(opciones_habitaciones);

        puntero_3.appendChild(opciones);
        
        if (i!=0){
            puntero_2.appendChild(opciones_chicos);
        }
        ;

    }
}
function mostrar_descripcion(provincias){
  const contenedor = document.getElementById("tm-section-2");
  let i;
  let j ;
  for(i=0 ; i<provincias.length;i+=2){
    contenedor.innerHTML +=`
      <section class="tm-slideshow-section">
        <div class="tm-slideshow" id="imagenes_${i}">

        </div>
        <div class="tm-slideshow-description tm-bg-primary">
          <h2>${provincias[i].provincia}</h2>
          <p>${provincias[i].descripcion}</p>
          <a href="#tm-section-3" class="text-uppercase tm-btn tm-btn-white tm-btn-white-primary">Mas informacion</a>
        </div>
      </section>`
    const imagenes_par = document.getElementById(`imagenes_${i}`);
    for (j=0 ; j<provincias[i].imagen.length;j++){
      const img = document.createElement("img");
      img.src =`img/${provincias[i].imagen[j].trim()}`;
      img.alt = "Image";
      img.className = "imagen"
      imagenes_par.appendChild(img);
    }
    contenedor.innerHTML +=`
      <section class="clearfix tm-slideshow-section tm-slideshow-section-reverse">
        <div class="tm-right tm-slideshow tm-slideshow-highlight" id="imagenes_${i+1}">

        </div>
        <div class="tm-slideshow-description tm-slideshow-description-left tm-bg-highlight">
          <h2>${provincias[i+1].provincia}</h2>
          <p>${provincias[i+1].descripcion}</p>
          <a href="#tm-section-3" class="text-uppercase tm-btn tm-btn-white tm-btn-white-highlight">Mas informacion</a>
        </div>
      </section>`
    const imagenes_impar = document.getElementById(`imagenes_${i+1}`);
    for (j=0 ; j<provincias[i+1].imagen.length;j++){
      const img_impar = document.createElement("img");
      img_impar.src =`img/${provincias[i+1].imagen[j].trim()}`;
      img_impar.alt = "Image";
      img_impar.className = "imagen"
      imagenes_impar.appendChild(img_impar);
    }
  }
}



function main(algo){
    formularios();
    mostrar_descripcion(algo);
}



main(provincias)