# Modelo de datos de la Parte A

Este documento describe las tablas de [practica.sql](sql/practica.sql), que trabajé con SQLite en memoria.

## Tabla: tareas

| Campo | Tipo | Restricciones | Explicación |
| --- | --- | --- | --- |
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identifica cada tarea; SQLite genera el número. |
| `titulo` | `TEXT` | `NOT NULL` | Texto obligatorio de la tarea. |
| `completada` | `INTEGER` | `NOT NULL DEFAULT 0` | `0` indica pendiente y `1`, completada. Si no se envía, queda en `0`. |

## Tabla: contactos

| Campo | Tipo | Restricciones | Explicación |
| --- | --- | --- | --- |
| `id` | `INTEGER` | `PRIMARY KEY AUTOINCREMENT` | Identifica cada contacto; SQLite genera el número. |
| `nombre` | `TEXT` | `NOT NULL` | Nombre obligatorio. |
| `apellido` | `TEXT` | Ninguna adicional | Apellido del contacto. |
| `telefono` | `TEXT` | `NOT NULL` | Teléfono obligatorio; como texto conserva los ceros iniciales. |
| `email` | `TEXT` | Ninguna adicional | Correo del contacto. |
| `ciudad` | `TEXT` | Ninguna adicional | Ciudad del contacto. |

La clave primaria identifica una fila sin repetir su `id`; `AUTOINCREMENT` hace que SQLite asigne el siguiente número. `NOT NULL` impide omitir un valor obligatorio, pero no impide escribir una cadena vacía. Solo `completada` tiene un valor por defecto en este ejercicio. Las dos tablas son independientes: no hay relación ni clave foránea entre ellas.

## Operaciones CRUD

En la práctica usé `INSERT` para crear filas, `SELECT` para consultarlas, `UPDATE` para cambiar una fila y `DELETE` para eliminarla. En `UPDATE` y `DELETE` usé `WHERE id = ...` para no afectar todos los registros. También probé que una inserción sin `telefono` falla por `NOT NULL`.

## Diferencias con nuestra API

El SQL del ejercicio usa IDs enteros autoincrementales; nuestra API Express genera IDs UUID como cadenas. La tabla `tareas` usa `titulo`, mientras la API usa `texto`. La tabla `contactos` usa `nombre`, `apellido`, `telefono` y `ciudad`; la API usa `firstName`, `lastName`, `phone` y `city`, además de `address` y `gender`. El SQL incluye `email`, que no está en la API.

La Parte A se ejecutó con SQLite en memoria y **no está conectada al servidor Express**. La API sigue guardando tareas y contactos en arreglos temporales, que se pierden al reiniciar Node.js.
