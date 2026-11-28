# Taller DOM + API con Node.js y Express

Proyecto desarrollado en grupo por Sayi Ramirez y Giuliano Jaramillo.

## ¿De qué trata el proyecto?

Para este taller juntamos dos páginas que ya habíamos trabajado: una lista de tareas y una lista de contactos. La idea era que no se quedaran solo funcionando con JavaScript en el navegador, sino conectarlas a una API hecha con Node.js y Express.

En la lista de tareas podemos agregar, editar, marcar como completadas y eliminar tareas. También aparecen los contadores de pendientes y completadas. En la de contactos podemos registrar personas con sus datos, verlas, editarlas y eliminarlas.

## ¿Cómo lo hicimos?

Usamos **HTML** para la estructura de las páginas, **CSS** para el diseño y **JavaScript** para manejar los formularios y actualizar la información en pantalla. Después configuramos un servidor con **Node.js y Express**.

Para comunicar las páginas con el servidor utilizamos `fetch()`.

### Organización de la API

En `src/routes/` definimos las rutas de tareas y contactos. En `src/controllers/` pusimos las funciones que reciben las solicitudes, validan los datos y responden. En `src/models/` dejamos los arreglos donde se guardan los registros temporalmente.

### Endpoints

Tenemos dos contratos sobre los mismos datos: `/tareas` y `/contactos` usan los campos de la API del profesor; `/api/tareas` y `/api/contactos` usan los campos que consumen nuestras páginas con `fetch()`.

| Método | Endpoint del profesor | Función |
| --- | --- | --- |
| GET | `/tareas` | Consultar todas las tareas con `titulo`. |
| GET | `/tareas/:id` | Consultar una tarea. |
| POST | `/tareas` | Agregar una tarea con `titulo`. |
| PUT | `/tareas/:id` | Actualizar `titulo`, `completada` o ambos. |
| DELETE | `/tareas/:id` | Eliminar una tarea. |
| GET | `/contactos` | Consultar todos los contactos con los campos del profesor. |
| GET | `/contactos/:id` | Consultar un contacto. |
| POST | `/contactos` | Agregar un contacto. |
| PUT | `/contactos/:id` | Actualizar un contacto. |
| DELETE | `/contactos/:id` | Eliminar un contacto. |

| Método | Endpoint | Función |
| --- | --- | --- |
| GET | `/api/tareas` | Consultar todas las tareas. |
| GET | `/api/tareas/:id` | Consultar una tarea. |
| POST | `/api/tareas` | Agregar una tarea. |
| PUT | `/api/tareas/:id` | Actualizar el texto y el estado de una tarea. |
| DELETE | `/api/tareas/:id` | Eliminar una tarea. |
| GET | `/api/contactos` | Consultar todos los contactos. |
| GET | `/api/contactos/:id` | Consultar un contacto. |
| POST | `/api/contactos` | Agregar un contacto. |
| PUT | `/api/contactos/:id` | Actualizar un contacto. |
| DELETE | `/api/contactos/:id` | Eliminar un contacto. |

En [api.http](api.http) dejamos 36 solicitudes para probar respuestas exitosas y errores de ambos contratos. Primero creamos un registro para usar su ID en las pruebas de actualización y eliminación.

## ¿Cómo se ejecuta?

Desde la carpeta principal del proyecto, abrimos la terminal y escribimos:

```powershell
npm.cmd install
npm.cmd run dev
```

También podemos iniciar el servidor con `npm.cmd start`, ejecutar las 27 pruebas oficiales y las 10 propias con `npm.cmd test`, y correr la práctica de SQLite en memoria con `npm.cmd run sql`. El workflow de GitHub Actions está configurado para ejecutar las pruebas al publicar cambios; todavía no afirmamos que haya pasado en GitHub.

Con el servidor encendido, podemos entrar a:

- **Tareas:** [http://localhost:3000/tareas/](http://localhost:3000/tareas/)
- **Contactos:** [http://localhost:3000/contactos/](http://localhost:3000/contactos/)

Las rutas `/tareas/` y `/contactos/`, con barra final, muestran las interfaces HTML. Las rutas sin barra final de la tabla del profesor responden JSON.

Por ahora, los datos de la API se guardan en arreglos del servidor. **Si reiniciamos Node.js, se pierden los registros**, porque todavía no hay una base de datos permanente.

## ¿Qué aprendimos y cómo utilizamos la IA?

Con este trabajo practicamos la manipulación del DOM, los eventos de JavaScript y la diferencia entre una página web y una API. También entendimos mejor cómo funcionan las peticiones HTTP y las respuestas del servidor.

Utilizamos ChatGPT y Codex como apoyo para planear los cambios, revisar el código, implementar las funciones por etapas y verificar los resultados. Por ejemplo, pedimos organizar la API en rutas, controladores y modelos sin cambiar su comportamiento, y crear solicitudes HTTP válidas e inválidas para tareas y contactos.

Después revisamos las respuestas HTTP y las validaciones, comprobamos que las dos páginas siguieran funcionando y revisamos los commits. Fuimos guardando los avances por separado en GitHub.

## Dificultades y soluciones

Al comienzo, las listas de tareas y contactos guardaban los datos en `localStorage`. Cuando pasamos a Express, tuvimos que conectar las dos páginas con la API mediante `fetch()`. Fuimos cambiando cada operación por separado y comprobando que agregar, consultar, editar y eliminar siguieran funcionando.

También aprendimos a revisar los códigos de respuesta HTTP, validar los datos y mostrar errores. Así evitamos que la página mostrara un cambio como guardado cuando el servidor no respondía o rechazaba una solicitud. Después organizamos la API en rutas, controladores y modelos. Revisamos los endpoints antes y después para conservar sus respuestas y el funcionamiento de las aplicaciones.

En PowerShell tuvimos un problema al ejecutar `npm run dev`. Lo resolvimos usando `npm.cmd run dev`, que nos permitió iniciar el servidor desde la terminal.
