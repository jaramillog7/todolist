# Taller DOM + API con Node.js y Express

Hecho por Sayi Ramirez y Giuliano Jaramillo

## ¿De qué trata el proyecto?

Para este taller junté dos páginas que ya había trabajado: una lista de tareas y una lista de contactos. La idea era que no se quedaran solo funcionando con JavaScript en el navegador, sino conectarlas a una API hecha con Node.js y Express.

En la lista de tareas puedo agregar, editar, marcar como completadas y eliminar tareas. También aparecen los contadores de pendientes y completadas. En la de contactos puedo registrar personas con sus datos, verlas, editarlas y eliminarlas.

## ¿Cómo lo hice?

Usé **HTML** para la estructura de las páginas, **CSS** para el diseño y **JavaScript** para manejar los formularios y actualizar la información en pantalla. Después configuré un servidor con **Node.js y Express**.

Para comunicar las páginas con el servidor utilicé `fetch()`.

### Organización de la API

En `src/routes/` definí las rutas de tareas y contactos. En `src/controllers/` puse las funciones que reciben las solicitudes, validan los datos y responden. En `src/models/` dejé los arreglos donde se guardan los registros temporalmente.

### Endpoints

| Método | Endpoint | Función |
| --- | --- | --- |
| GET | `/api/tareas` | Consultar todas las tareas. |
| POST | `/api/tareas` | Agregar una tarea. |
| PUT | `/api/tareas/:id` | Actualizar el texto y el estado de una tarea. |
| DELETE | `/api/tareas/:id` | Eliminar una tarea. |
| GET | `/api/contactos` | Consultar todos los contactos. |
| POST | `/api/contactos` | Agregar un contacto. |
| PUT | `/api/contactos/:id` | Actualizar un contacto. |
| DELETE | `/api/contactos/:id` | Eliminar un contacto. |

En [api.http](api.http) dejé solicitudes para probar respuestas exitosas y errores. Primero creo un registro para usar su ID en las pruebas de actualización y eliminación.

## ¿Cómo se ejecuta?

Desde la carpeta principal del proyecto, abro la terminal y escribo:

```powershell
npm.cmd install
npm.cmd run dev
```

Con el servidor encendido, puedo entrar a:

- **Tareas:** [http://localhost:3000/tareas/](http://localhost:3000/tareas/)
- **Contactos:** [http://localhost:3000/contactos/](http://localhost:3000/contactos/)

Por ahora, los datos de la API se guardan en arreglos del servidor. **Si reinicio Node.js, se pierden los registros**, porque todavía no hay una base de datos permanente.

## ¿Qué aprendí y cómo utilicé la IA?

Con este trabajo practiqué la manipulación del DOM, los eventos de JavaScript y la diferencia entre una página web y una API. También entendí mejor cómo funcionan las peticiones HTTP y las respuestas del servidor.

Utilicé **ChatGPT y Codex** como apoyo para planear los cambios, revisar el código, implementar las funciones por etapas y verificar los resultados. Por ejemplo, pedí: “Organiza la API Express en rutas, controladores y modelos sin cambiar su comportamiento” y “Crea pruebas HTTP válidas e inválidas para tareas y contactos”.

Después revisé las respuestas HTTP y las validaciones, comprobé que las dos páginas siguieran funcionando y revisé los commits. Fui guardando los avances por separado en GitHub.
