# Backend Sistema de Turnos y Reservas

API de turnos y reservas construida con Node.js, Express y **MongoDB Atlas**
(Mongoose), con **vistas server-side en Handlebars** y **tiempo real con
Socket.io**, organizada con **arquitectura en capas**:
`router → controller → service → repository → DAO → MongoDB`.

## Estructura del proyecto

```
src/
  config/
    env.config.js             # Configuración del entorno (PORT, MONGO_URI)
    db.config.js              # Conexión a MongoDB Atlas con Mongoose
  models/
    service.model.js          # Modelo de Mongoose para servicios
    booking.model.js          # Modelo de Mongoose para reservas
    message.model.js          # Modelo de Mongoose para mensajes
  controllers/
    services.controller.js    # API REST de services (lee req, responde res)
    bookings.controller.js    # API REST de bookings (lee req, responde res)
    views.controller.js       # Renderiza las vistas Handlebars
  services/
    services.service.js       # Reglas de negocio de services
    bookings.service.js       # Reglas de negocio de bookings (ej: quantity)
  repositories/
    services.repository.js    # Acceso a datos de services (delega en el DAO)
    bookings.repository.js    # Acceso a datos de bookings (delega en el DAO)
  dao/
    services.dao.js           # Persistencia de services con Mongoose
    bookings.dao.js           # Persistencia de bookings con Mongoose
  routes/
    services.router.js        # Define endpoints de /api/services
    bookings.router.js        # Define endpoints de /api/bookings
    views.router.js           # Define endpoints de /views/*
  views/
    layouts/main.handlebars   # Layout principal con nav y Socket.io
    services.handlebars       # Listado de servicios desde MongoDB
    availability.handlebars   # Disponibilidad y reservas (datos reales)
    error.handlebars          # Vista de error
  socket/
    io.config.js              # Inicializa Socket.io y expone getIO()
  app.js                      # Configura Express, Handlebars y estáticos
  server.js                   # Conecta a la base, levanta HTTP + Socket.io
public/
  css/styles.css              # Estilos de las vistas
  js/socket.js                # Escucha eventos de Socket.io en el cliente
```

## Vistas (Handlebars)

Handlebars está configurado como motor de vistas en `app.js`.

| Ruta                | Vista                | Qué muestra                                             |
|---------------------|----------------------|---------------------------------------------------------|
| GET /views/services | services.handlebars  | Servicios desde MongoDB: nombre, descripción, categoría, duración, precio y disponibilidad |
| GET /views/availability | availability.handlebars | Turnos reservados y disponibles por servicio + reservas recientes (datos reales) |

Las vistas no tienen datos hardcodeados: los controllers de vistas usan las
mismas capas que la API (`controller → service → repository → DAO → model`).

## Tiempo real (Socket.io)

- Socket.io está configurado en `server.js` sobre el servidor HTTP.
- `public/js/socket.js` (incluido en el layout) escucha el evento `newService`.
- Al crear un servicio vía `POST /api/services`, el controller emite el evento
  `newService` y la vista `services` se actualiza en el navegador **sin
  recargar la página**.

### Probar el tiempo real

1. Abrí `http://localhost:3000/views/services` en el navegador.
2. En otra terminal ejecutá:
   ```bash
   curl -X POST http://localhost:3000/api/services -H "Content-Type: application/json" -d '{"name":"Masaje","description":"Relajante","category":"Bienestar","price":2500,"duration":50}'
   ```
3. El nuevo servicio aparece solo en la lista abierta.

## Arquitectura en capas

```
router → controller → service → repository → DAO → MongoDB (Mongoose)
```

| Capa        | Responsabilidad                                                        |
|-------------|------------------------------------------------------------------------|
| Router      | Define los endpoints y los conecta con su controller.                  |
| Controller  | Lee `req` (params, query, body), llama al service y responde con `res`.|
| Service     | Contiene las reglas de negocio; no conoce `req` ni `res`.              |
| Repository  | Ofrece métodos de acceso a datos sin reglas de negocio.                |
| DAO         | Lee y escribe directamente en MongoDB mediante los modelos de Mongoose.|

### Migración FileSystem → MongoDB

La migración cambió **únicamente la capa de persistencia**: los DAOs pasaron de
leer/escribir archivos JSON a usar los modelos de Mongoose (`service.model.js`,
`booking.model.js`, `message.model.js`). El comportamiento externo de los
endpoints se mantiene intacto.

En `booking.model.js`, los servicios se referencian por **ObjectId**, no como
objeto completo:

```js
services: [{ service: Schema.Types.ObjectId, quantity: Number }]
```

### Regla de negocio de quantity

Al agregar un servicio ya presente en una reserva (`POST /api/bookings/:bid/services/:sid`),
la capa de service (`bookings.service.js`) incrementa su `quantity` en vez de
duplicar el elemento.

## Configuración de MongoDB Atlas

1. Creá un cluster en https://www.mongodb.com/atlas
2. Copiá la URI de conexión (Connection String)
3. Configurala en el archivo `.env`:

```
PORT=3000
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<nombre-base>
```

> Nunca se sube `.env` ni `node_modules` al repositorio. El archivo `.env.example`
> documenta las variables necesarias.

## Instalación y ejecución

```bash
npm install
cp .env.example .env    # y completar MONGO_URI
npm run dev             # con nodemon
npm start               # sin nodemon
```

En PowerShell (en lugar de `cp`): `Copy-Item .env.example .env`

## Endpoints

### Services

| Método | Ruta                  | Descripción                                  |
|--------|-----------------------|----------------------------------------------|
| GET    | /api/services         | Lista todos los servicios                    |
| GET    | /api/services/:sid    | Obtiene un servicio por id                   |
| POST   | /api/services         | Crea un servicio                             |
| PUT    | /api/services/:sid    | Actualiza un servicio por id                 |
| DELETE | /api/services/:sid    | Elimina un servicio por id                   |

Ejemplo de body para `POST /api/services`:

```json
{
  "name": "Corte de cabello",
  "price": 1500,
  "duration": 45
}
```

### Bookings

| Método | Ruta                          | Descripción                                       |
|--------|-------------------------------|---------------------------------------------------|
| POST   | /api/bookings                 | Crea una reserva                                  |
| GET    | /api/bookings/:bid            | Obtiene una reserva por id                        |
| POST   | /api/bookings/:bid/services/:sid | Agrega un servicio a una reserva (valida que exista) |

Ejemplo de body para `POST /api/bookings`:

```json
{
  "user": "juan.perez@mail.com",
  "date": "2026-08-20",
  "time": "15:30"
}
```

## Ejemplos de prueba (curl)

```bash
# Services
curl http://localhost:3000/api/services
curl http://localhost:3000/api/services/1
curl -X POST http://localhost:3000/api/services -H "Content-Type: application/json" -d '{"name":"Masaje","price":2500,"duration":50}'
curl -X PUT http://localhost:3000/api/services/1 -H "Content-Type: application/json" -d '{"price":1800}'
curl -X DELETE http://localhost:3000/api/services/3

# Bookings
curl -X POST http://localhost:3000/api/bookings -H "Content-Type: application/json" -d '{"user":"juan.perez@mail.com","date":"2026-08-25","time":"17:00"}'
curl http://localhost:3000/api/bookings/1
curl -X POST http://localhost:3000/api/bookings/1/services/2

# Regla de negocio: agregar 2 veces el mismo servicio incrementa quantity
curl -X POST http://localhost:3000/api/bookings/1/services/1
curl -X POST http://localhost:3000/api/bookings/1/services/1
```

> Nota: los `id` (`sid`/`bid`) ahora son ObjectIds de MongoDB (24 caracteres
> hexadecimales), no números.
