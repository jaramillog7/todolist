const { randomUUID } = require('crypto');
const contactos = require('../models/contactos');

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
    res.status(200).json(contactos);
}

function obtenerPorId(req, res) {
    const contacto = contactos.find((contacto) => contacto.id === req.params.id);
    if (!contacto) {
        return res.status(404).json({ error: 'Contacto no encontrado.' });
    }
    res.status(200).json(contacto);
}

function crear(req, res) {
    const error = validarContacto(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const nuevoContacto = { id: randomUUID(), ...prepararContacto(req.body) };
    contactos.push(nuevoContacto);
    res.status(201).json(nuevoContacto);
}

function actualizar(req, res) {
    const contacto = contactos.find((contacto) => contacto.id === req.params.id);
    if (!contacto) {
        return res.status(404).json({ error: 'Contacto no encontrado.' });
    }

    const error = validarContacto(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    Object.assign(contacto, prepararContacto(req.body));
    res.status(200).json(contacto);
}

function eliminar(req, res) {
    const indice = contactos.findIndex((contacto) => contacto.id === req.params.id);

    if (indice === -1) {
        return res.status(404).json({ error: 'Contacto no encontrado.' });
    }

    contactos.splice(indice, 1);
    res.status(204).send();
}

module.exports = { listar, obtenerPorId, crear, actualizar, eliminar };
