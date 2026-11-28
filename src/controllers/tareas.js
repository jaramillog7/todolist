const { randomUUID } = require('crypto');
const tareas = require('../models/tareas');

function listar(req, res) {
    res.status(200).json(tareas);
}

function obtenerPorId(req, res) {
    const tarea = tareas.find((tarea) => tarea.id === req.params.id);
    if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada.' });
    }
    res.status(200).json(tarea);
}

function crear(req, res) {
    const texto = req.body?.texto;

    if (typeof texto !== 'string' || texto.trim() === '' || texto.trim().length > 100) {
        return res.status(400).json({ error: 'El texto debe tener entre 1 y 100 caracteres.' });
    }

    const nuevaTarea = {
        id: randomUUID(),
        texto: texto.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
}

function actualizar(req, res) {
    const tarea = tareas.find((tarea) => tarea.id === req.params.id);

    if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada.' });
    }

    const texto = req.body?.texto;
    const completada = req.body?.completada;

    if (typeof texto !== 'string' || texto.trim() === '' || texto.trim().length > 100 || typeof completada !== 'boolean') {
        return res.status(400).json({ error: 'Envía texto de 1 a 100 caracteres y completada como booleano.' });
    }

    tarea.texto = texto.trim();
    tarea.completada = completada;
    res.status(200).json(tarea);
}

function eliminar(req, res) {
    const indice = tareas.findIndex((tarea) => tarea.id === req.params.id);

    if (indice === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada.' });
    }

    tareas.splice(indice, 1);
    res.status(204).send();
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
