# Cine Aurora API

Este proyecto es una API REST para administrar un cine. Permite registrar salas, generos, peliculas, funciones, clientes y boletos, y tambien incluye autenticacion con JWT para que solamente el personal autorizado pueda crear, modificar o eliminar informacion. El proyecto fue realizado para la practica de **TAW-251 Desarrollo Web Backend** y esta guia contunia los pasos necesarios para instalarlo y probarlo de forma local.

## Tecnologias utilizadas

La API esta desarrollada con NestJS, TypeORM, MySQL o MariaDB, class-validator, bcrypt y JWT. La documentacion se muestra con OpenAPI y Scalar. Se uso una estructura por modulos para que cada parte tenga su controller, service, entity y sus DTO, asi el codigo queda mas ordenado y tambien es mas facil encontrar cada funcion.

## Modelo y relaciones

El sistema tiene cuatro relaciones principales. Una sala puede tener muchas funciones y cada funcion pertenece a una sala. Una pelicula tambien puede tener muchas funciones y cada funcion corresponde a una pelicula. Peliculas y generos tienen una relacion muchos a muchos automatica mediante la tabla `pelicula_genero`. Finalmente, funciones y clientes se relacionan muchos a muchos por medio de la entidad `Boleto`, esta tabla fue creada de forma manual porque necesita guardar el numero de asiento, el precio pagado y sus fechas de control.

```mermaid
erDiagram
  SALA ||--o{ FUNCION : programa
  PELICULA ||--o{ FUNCION : proyecta
  PELICULA }o--o{ GENERO : clasifica
  FUNCION ||--o{ BOLETO : vende
  CLIENTE ||--o{ BOLETO : compra
```

## Requisitos antes de comenzar

Se necesita Node.js 22 o superior, npm y MySQL 8 o MariaDB. En este proyecto se trabajo con MariaDB de XAMPP, usuario `root`, puerto `3306` y una base llamada `cine_db`. Si se usa otra instalacion solo se deben cambiar los datos del archivo `.env`.

## Instalacion y ejecucion

Primero se debe descargar o clonar el repositorio y abrir una terminal dentro de la carpeta del proyecto. Luego se instalan todas las dependencias con el siguiente comando:

```bash
npm install
```

Despues se crea la base de datos y sus tablas. Los archivos ya estan preparados, por eso se pueden ejecutar en este orden:

```bash
mysql -u root -p < database/crear-base-datos.sql
mysql -u root -p cine_db < schema.sql
mysql -u root -p cine_db < database/datos-ejemplo.sql
```

El ultimo archivo carga datos de ejemplo y tambien crea el usuario de demostracion. Si la base ya tiene datos no es nesesario volver a ejecutar `datos-ejemplo.sql`. A continuacion se copia `.env.example` como `.env`; en PowerShell se puede hacer asi:

```powershell
Copy-Item .env.example .env
```

El archivo `.env` debe quedar parecido a este ejemplo. La clave JWT puede tener otro valor, pero conviene que sea larga y que no se publique en GitHub.

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=tu_contrasena
DB_DATABASE=cine_db
DB_SYNCHRONIZE=false
JWT_SECRET=cambia_esta_clave_por_una_larga_y_aleatoria
```

Para iniciar el servidor se usa `npm run start:dev`. Si PowerShell bloquea `npm.ps1` se puede usar `npm.cmd run start:dev`, funciona de la misma forma.

```bash
npm run start:dev
```

Cuando el servidor inicia, la portada esta en <http://localhost:3000> y la documentacion completa esta en <http://localhost:3000/docs>. Scalar funciona de manera local y no necesita cargar sus archivos desde un CDN externo.

## Endpoints disponibles

La API tiene 34 endpoints en total. Los 32 endpoints principales corresponden a los seis modulos del cine y los otros dos son para registro e inicio de sesion.

| Modulo | Rutas principales |
|---|---|
| Autenticacion | `POST /auth/register` y `POST /auth/login` |
| Salas | `GET/POST /salas` y `GET/PATCH/DELETE /salas/:id` |
| Generos | `GET/POST /generos` y `GET/PATCH/DELETE /generos/:id` |
| Peliculas | CRUD en `/peliculas`, asignar y quitar generos |
| Funciones | CRUD en `/funciones` |
| Clientes | CRUD en `/clientes` |
| Boletos | CRUD en `/boletos` |

Los endpoints retornan la informacion relacionada cuando corresponde. Por ejemplo una funcion retorna su sala y pelicula, una pelicula retorna sus generos, y un boleto retorna la funcion y el cliente. Cuando un registro no existe la API responde con `NotFoundException` y un mensaje que explica cual fue el recurso que no se encontro.

## Autenticacion con JWT

Los endpoints `GET` son publicos y se pueden consultar sin iniciar sesion. Los `POST`, `PATCH` y `DELETE` de salas, generos, peliculas, funciones, clientes y boletos estan protegidos. Si no se envia el token, si esta mal escrito o si ya vencio, la API responde con HTTP 401.

Para probar el login se puede usar el usuario de demostracion:

```text
username: administrador
password: CineAurora2026!
```

Se envia el usuario y la contrasena a `POST /auth/login`, luego se copia el valor de `access_token`. En Scalar se abre la seccion **Authentication**, se selecciona Bearer y se pega el token. Tambien se puede provar desde otro cliente enviando el encabezado `Authorization: Bearer <access_token>`. Las contrasenas nunca se guardan como texto normal, se transforman con bcrypt antes de guardarse y tampoco aparecen en las respuestas.

## Reglas para la venta de boletos

Antes de vender un boleto deben existir la funcion y el cliente. El numero de asiento debe estar dentro de la capacidad de la sala y un mismo asiento no puede venderse dos veces para la misma funcion. Si no se envia `precioPagado`, se usa el precio de la funcion. Estas mismas validaciones se vuelven a revisar al actualizar un boleto, porque no alcanza con validarlas solamente al crear. La venta usa una transaccion con bloqueo y la base de datos tambien tiene una restriccion para evitar asientos activos repetidos.

Todas las entidades usan borrado logico con `eliminadoEn`. Esto quiere decir que un `DELETE` no borra fisicamente el registro, solamente deja de mostrarlo en las consultas normales. Cuando se anula un boleto el asiento vuelve a quedar disponible para otra venta.

## Estructura principal

```text
src/
|-- auth/
|-- boletos/
|-- clientes/
|-- common/
|-- funciones/
|-- generos/
|-- peliculas/
|-- salas/
|-- app.module.ts
`-- main.ts
database/
|-- crear-base-datos.sql
`-- datos-ejemplo.sql
schema.sql
```

Cada peticion llega al controller, pasa al service y finalmente usa el repository de TypeORM para consultar o modificar la base de datos. Los DTO validan la informacion con class-validator antes de que llegue a la logica principal.

## Verificacion y evidencias

Antes de entregar se puede comprobar el proyecto con estos comandos:

```bash
npm run build
npm test
npm run test:e2e
npm run lint
```

El repositorio incluye `schema.sql`, los datos de ejemplo y `.env.example`, por eso tiene todo lo necesario para levantar el proyecto en otra computadora. Antes de entregar se recomienda ejecutar los comandos de verificacion y abrir Scalar para confirmar que se vean los siete grupos de endpoints.
