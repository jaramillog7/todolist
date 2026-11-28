const modelo = require('../models/tarea.model');

function presentar(tarea) {
    return { id: tarea.id, titulo: tarea.texto, completada: tarea.completada };
}

function listar(req, res) {
    res.status(200).json(modelo.obtenerTodas().map(presentar));
}

function obtenerPorId(req, res) {
    const tarea = modelo.obtenerPorId(req.params.id);
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada.' });
    res.status(200).json(presentar(tarea));
}

function crear(req, res) {
    const titulo = req.body?.titulo;
    if (typeof titulo !== 'string' || titulo.trim() === '' || titulo.trim().length > 100) {
        return res.status(400).json({ error: 'El título debe tener entre 1 y 100 caracteres.' });
    }
    res.status(201).json(presentar(modelo.crear(titulo.trim())));
}

function actualizar(req, res) {
    const tarea = modelo.obtenerPorId(req.params.id);
    if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada.' });

    const { titulo, completada } = req.body ?? {};
    if ((titulo === undefined && completada === undefined) ||
        (titulo !== undefined && (typeof titulo !== 'string' || titulo.trim() === '' || titulo.trim().length > 100)) ||
        (completada !== undefined && typeof completada !== 'boolean')) {
        return res.status(400).json({ error: 'Envía un título válido o completada como booleano.' });
    }

    const texto = titulo === undefined ? tarea.texto : titulo.trim();
    const estado = completada === undefined ? tarea.completada : completada;
    res.status(200).json(presentar(modelo.actualizar(req.params.id, texto, estado)));
}

function eliminar(req, res) {
    if (!modelo.eliminar(req.params.id)) {
        return res.status(404).json({ error: 'Tarea no encontrada.' });
    }
    res.status(204).send();
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
