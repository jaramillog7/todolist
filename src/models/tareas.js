const { randomUUID } = require('crypto');

// Almacenamiento temporal en memoria.
const tareas = [];

function obtenerTodas() { return tareas; }
function obtenerPorId(id) { return tareas.find((tarea) => tarea.id === id) ?? null; }
function crear(texto) {
    const tarea = { id: randomUUID(), texto, completada: false };
    tareas.push(tarea);
    return tarea;
}
function actualizar(id, texto, completada) {
    const tarea = obtenerPorId(id);
    if (!tarea) return null;
    tarea.texto = texto;
    tarea.completada = completada;
    return tarea;
}
function eliminar(id) {
    const indice = tareas.findIndex((tarea) => tarea.id === id);
    if (indice === -1) return false;
    tareas.splice(indice, 1);
    return true;
}

module.exports = { obtenerTodas, obtenerPorId, crear, actualizar, eliminar };
