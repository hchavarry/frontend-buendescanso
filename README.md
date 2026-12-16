# frontend-buendescanso

Frontend del proyecto **El Buen Descanso**, una plataforma para buscar y reservar habitaciones en distintos hoteles.

Es un sitio estático hecho con HTML, CSS y JavaScript (sin framework ni build). Los datos se piden al backend y se muestran en el navegador (client-side rendering).

Repositorio del backend:
<https://github.com/hchavarry/backend-buendescanso>
<https://github.com/hchavarry/frontend-buendescanso>

## Levantar todo con Docker 

El proyecto completo (base + backend + frontend) se levanta con un solo comando desde el repo del backend. Esta es la forma principal de ejecutarlo y no necesita Neon ni una base externa.

Requisito: tener los dos repos clonados al lado:

```text
Proyecto/
  backend-buendescanso/
  frontend-buendescanso/
```

Después:

```bash
cd ../backend-buendescanso
docker compose up --build
```

Cuando termina de levantar, abrir <http://localhost:5500>.

Este repo incluye un `Dockerfile` con Nginx para servir los archivos estáticos. El `docker-compose.yml` del backend lo construye y lo publica en el puerto 5500.

Comandos útiles:

```bash
# Apagar todo (la base conserva los datos)
docker compose down

# Apagar y borrar la base
docker compose down -v

# Ver logs
docker compose logs -f frontend
```

> Si se modifica algún archivo del frontend, hay que reconstruir la imagen con `docker compose up --build`.

## Desarrollo sin Docker (alternativa)

Esto es opcional. La forma oficial de ejecutar el proyecto es con `docker compose up --build`.

También se puede servir el frontend por separado, con el backend corriendo en `http://localhost:3000`.

Primero levantar el backend (ver su README):

```bash
cd ../backend-buendescanso
npm install
npm run dev
```

Después, desde esta carpeta:

```bash
python3 -m http.server 5500
```

Abrir <http://localhost:5500>.

También se puede usar la extensión **Live Server** de VS Code, que por defecto sirve en el puerto 5500.

### Por qué el puerto 5500

El backend tiene CORS configurado para aceptar pedidos solamente desde:

- `http://localhost:5500`
- `http://127.0.0.1:5500`
- `http://localhost:4200`
- `http://127.0.0.1:4200`

Si el frontend se sirve desde otro puerto, el navegador va a bloquear las llamadas a la API. En ese caso hay que agregar el origen a la lista en `backend-buendescanso/src/app.js`.

> No abrir los HTML con doble clic (`file://`): las llamadas `fetch` al backend no funcionan desde ese origen.

## Páginas

| Archivo | Descripción |
| --- | --- |
| `index.html` | Página principal, con el formulario de búsqueda y las secciones de destinos. |
| `hoteles.html` | Resultados de la búsqueda, agrupados por hotel. |
| `hotel.html` | Detalle de un hotel según su id. |
| `reservas.html` | Formulario para crear una reserva. |
| `usuario.html` | Registro e inicio de sesión. |

## Flujo de búsqueda

1. En `index.html` se completa el destino, la cantidad de camas y las fechas de ingreso y salida.
2. `scripts/busqueda.js` valida las fechas, guarda el filtro en `sessionStorage` y redirige a:

   ```text
   hoteles.html?destino=...&fecha_ingreso=...&fecha_salida=...&camas=...
   ```

3. `scripts/hoteles.js` lee los parámetros de la URL (o el filtro guardado) y consulta:

   ```text
   GET http://localhost:3000/api/habitaciones/disponibles
   ```

4. El backend devuelve las habitaciones disponibles y el frontend las agrupa por hotel para mostrar una tarjeta por hotel, con la cantidad de habitaciones, la capacidad y el precio mínimo.
5. El botón **Ver hotel** lleva a `hotel.html?id=<id_hotel>`, conservando el filtro en la URL. Esa página consulta:

   ```text
   GET http://localhost:3000/api/hoteles/<id_hotel>
   ```

> La búsqueda no distingue mayúsculas de minúsculas ni tildes: `Junin`, `junín` y `JUNÍN` encuentran el mismo hotel.

### Probar una búsqueda directo desde la URL

Con el backend y el frontend levantados (con Docker o manualmente):

```text
http://localhost:5500/hoteles.html?destino=Junin&fecha_ingreso=2026-12-10&fecha_salida=2026-12-14&camas=1
```

Con los datos de prueba del compose:

- **Junín del 10 al 14 de diciembre:** la habitación 101 tiene una reserva confirmada, así que solo debería aparecer la 102.
- **Junín del 15 al 17 de diciembre:** deberían aparecer las dos habitaciones.
- **Mendoza:** tiene una habitación libre en esas fechas.

Si no se envían fechas, `hoteles.html` pide `GET /api/hoteles` y muestra todos los hoteles que coincidan con el destino, sin comprobar disponibilidad.

Para comprobar qué está devolviendo la API sin pasar por la página:

```bash
curl "http://localhost:3000/api/habitaciones/disponibles?destino=Junin&fecha_ingreso=2026-12-10&fecha_salida=2026-12-14"
```

Y para verlo en la base de datos, revisar el README del backend o el archivo `backend-buendescanso/db/consultas_utiles.sql`.

## Archivos principales

```text
index.html, hoteles.html, hotel.html, reservas.html, usuario.html
scripts/
  busqueda.js   -> formulario del inicio, calendario y redirección
  hoteles.js    -> resultados y filtros
  hotel.js      -> detalle del hotel
  reservas.js   -> alta de reserva
  usuario.js    -> registro / login
  api.js        -> función para enviar reservas
css/, styles/, js/, img/  -> estilos, librerías e imágenes
Dockerfile                 -> imagen Nginx para el stack completo
```

## Problemas comunes

- **"No se pudo conectar con el backend":** el backend no está levantado o no responde en `http://localhost:3000`. Probarlo con `curl http://localhost:3000/api/hoteles`.
- **Error de CORS:** el frontend se está sirviendo desde un puerto que no está permitido. Usar 5500 o agregar el puerto en `src/app.js` del backend.
- **No aparecen resultados:** revisar que las fechas sean válidas, que la fecha de salida sea posterior a la de ingreso y que los scripts de `db/` se hayan cargado en la base que está usando el backend.
- **No aparecen los mismos datos que en Neon:** el `docker compose` usa su propia base local. Neon es opcional y puede no estar sincronizado con los cambios del repo.
- **La API apunta a otro puerto:** la URL `http://localhost:3000/api` está escrita directamente en `scripts/hoteles.js`, `scripts/hotel.js` y `scripts/api.js`. Si cambia el puerto del backend, hay que actualizarla en esos archivos.
- **El compose no encuentra el frontend:** el `docker-compose.yml` del backend espera que esta carpeta se llame `frontend-buendescanso` y esté al lado de `backend-buendescanso`. Si cambió el nombre, ajustar `build.context` en el compose.
