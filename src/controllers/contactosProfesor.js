const modelo = require('../models/contacto.model');

function presentar(contacto) {
    return {
        id: contacto.id,
        nombre: contacto.firstName,
        apellido: contacto.lastName,
        telefono: contacto.phone,
        email: contacto.email ?? '',
        ciudad: contacto.city
    };
}

function validar(datos) {
    if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return 'Envía un contacto válido.';
    if (typeof datos.nombre !== 'string' || !datos.nombre.trim()) return 'El nombre es obligatorio.';
    if (typeof datos.telefono !== 'string' || !/^\d{7,10}$/.test(datos.telefono.trim())) return 'El teléfono debe tener entre 7 y 10 dígitos.';
    for (const campo of ['apellido', 'email', 'ciudad']) {
        if (datos[campo] !== undefined && typeof datos[campo] !== 'string') return `${campo} debe ser texto.`;
    }
    if (datos.email !== undefined && datos.email.trim() && !datos.email.includes('@')) return 'El email debe contener @.';
    return null;
}

function preparar(datos) {
    return {
        firstName: datos.nombre.trim(),
        lastName: datos.apellido?.trim() ?? '',
        phone: datos.telefono.trim(),
        city: datos.ciudad?.trim() ?? '',
        address: '',
        gender: '',
        email: datos.email?.trim() ?? ''
    };
}

function listar(req, res) {
    res.status(200).json(modelo.obtenerTodos().map(presentar));
}

function obtenerPorId(req, res) {
    const contacto = modelo.obtenerPorId(req.params.id);
    if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado.' });
    res.status(200).json(presentar(contacto));
}

function crear(req, res) {
    const error = validar(req.body);
    if (error) return res.status(400).json({ error });
    res.status(201).json(presentar(modelo.crear(preparar(req.body))));
}

function actualizar(req, res) {
    if (!modelo.obtenerPorId(req.params.id)) return res.status(404).json({ error: 'Contacto no encontrado.' });
    const error = validar(req.body);
    if (error) return res.status(400).json({ error });
    const anterior = modelo.obtenerPorId(req.params.id);
    const datos = preparar(req.body);
    datos.address = anterior.address;
    datos.gender = anterior.gender;
    res.status(200).json(presentar(modelo.actualizar(req.params.id, datos)));
}

function eliminar(req, res) {
    if (!modelo.eliminar(req.params.id)) return res.status(404).json({ error: 'Contacto no encontrado.' });
    res.status(204).send();
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
