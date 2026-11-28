const modelo = require('../models/tarea.model');

function listar(req, res) {
    res.status(200).json(modelo.obtenerTodas());
}

function obtenerPorId(req, res) {
    const tarea = modelo.obtenerPorId(req.params.id);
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

    const nuevaTarea = modelo.crear(texto.trim());
    res.status(201).json(nuevaTarea);
}

function actualizar(req, res) {
    const tarea = modelo.obtenerPorId(req.params.id);

    if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada.' });
    }

    const texto = req.body?.texto;
    const completada = req.body?.completada;

    if (typeof texto !== 'string' || texto.trim() === '' || texto.trim().length > 100 || typeof completada !== 'boolean') {
        return res.status(400).json({ error: 'Envía texto de 1 a 100 caracteres y completada como booleano.' });
    }

    const actualizada = modelo.actualizar(req.params.id, texto.trim(), completada);
    res.status(200).json(actualizada);
}

function eliminar(req, res) {
    if (!modelo.eliminar(req.params.id)) {
        return res.status(404).json({ error: 'Tarea no encontrada.' });
    }

    res.status(204).send();
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
