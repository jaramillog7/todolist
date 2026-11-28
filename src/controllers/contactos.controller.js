const modelo = require('../models/contacto.model');

function presentar(contacto) {
    const { id, firstName, lastName, phone, city, address, gender } = contacto;
    return { id, firstName, lastName, phone, city, address, gender };
}

function validarContacto(datos) {
    const { firstName, lastName, phone, city, address, gender } = datos ?? {};
    const campos = [firstName, lastName, phone, city, address, gender];

    if (campos.some((campo) => typeof campo !== 'string' || campo.trim() === '')) {
        return 'Todos los campos son obligatorios y deben ser texto.';
    }

    if (!['Female', 'Male'].includes(gender.trim())) {
        return 'El género debe ser Female o Male.';
    }

    return null;
}

function prepararContacto(datos) {
    return {
        firstName: datos.firstName.trim(),
        lastName: datos.lastName.trim(),
        phone: datos.phone.trim(),
        city: datos.city.trim(),
        address: datos.address.trim(),
        gender: datos.gender.trim()
    };
}

function listar(req, res) {
    res.status(200).json(modelo.obtenerTodos().map(presentar));
}

function obtenerPorId(req, res) {
    const contacto = modelo.obtenerPorId(req.params.id);
    if (!contacto) {
        return res.status(404).json({ error: 'Contacto no encontrado.' });
    }
    res.status(200).json(presentar(contacto));
}

function crear(req, res) {
    const error = validarContacto(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const nuevoContacto = modelo.crear(prepararContacto(req.body));
    res.status(201).json(presentar(nuevoContacto));
}

function actualizar(req, res) {
    const contacto = modelo.obtenerPorId(req.params.id);
    if (!contacto) {
        return res.status(404).json({ error: 'Contacto no encontrado.' });
    }

    const error = validarContacto(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const actualizado = modelo.actualizar(req.params.id, prepararContacto(req.body));
    res.status(200).json(presentar(actualizado));
}

function eliminar(req, res) {
    if (!modelo.eliminar(req.params.id)) {
        return res.status(404).json({ error: 'Contacto no encontrado.' });
    }

    res.status(204).send();
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
