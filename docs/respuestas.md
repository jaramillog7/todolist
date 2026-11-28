# Respuestas de la Parte 1

## 1. ¿Qué hace `??` en `req.body.titulo ?? tarea.titulo`? ¿Qué pasaría con `||` si envías `"completada": false`?

`??` usa el valor anterior solo si el nuevo es `null` o `undefined`. En cambio, `||` también reemplaza `false`, así que impediría guardar una tarea como no completada. En nuestra API, `PUT` exige enviar tanto `texto` como `completada`.

## 2. ¿Por qué `DELETE` responde `204` y no `200`? ¿Por qué `res.status(204).send()` no lleva JSON?

`204` indica que la eliminación salió bien y que no hay contenido para devolver. Por eso `res.status(204).send()` termina la respuesta sin enviar un objeto JSON. `200` se usaría si se devolviera contenido.

## 3. ¿Qué hace `splice(indice, 1)`?

Quita un elemento del arreglo en la posición `indice`. El `1` indica que se elimina un solo elemento. Así se borra la tarea encontrada sin quitar las demás.

## 4. ¿en qué se diferencian `PUT` y `PATCH`?

`PUT` se usa para enviar la representación completa de un recurso y `PATCH` para cambiar solo algunos campos. En nuestra API, `PUT /api/tareas/:id` exige `texto` y `completada`; no tenemos una ruta `PATCH`.

## 5. ¿por qué?

`parseInt('1abc')` devuelve `1`, mientras que `Number('1abc')` devuelve `NaN`. En el ejemplo de la guía, usar `parseInt` podría hacer que una ruta con un ID inválido afecte la tarea 1. Nuestro proyecto utiliza UUID como texto, por lo que busca el ID directamente y no necesita convertirlo a número.
