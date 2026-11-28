const { randomUUID } = require('crypto');

// Almacenamiento temporal en memoria.
const contactos = [];

for (const datos of [
    { firstName: 'Ejemplo', lastName: 'Uno', phone: '3000000001', city: 'Cali', address: 'Calle 1', gender: 'Female' },
    { firstName: 'Ejemplo', lastName: 'Dos', phone: '3000000002', city: 'Cali', address: 'Calle 2', gender: 'Male' },
    { firstName: 'Ejemplo', lastName: 'Tres', phone: '3000000003', city: 'Palmira', address: 'Calle 3', gender: 'Female' }
]) {
    crear(datos);
}

function obtenerTodos() { return contactos; }
function obtenerPorId(id) { return contactos.find((contacto) => contacto.id === id) ?? null; }
function crear(datos) {
    const contacto = { id: randomUUID(), ...datos };
    contactos.push(contacto);
    return contacto;
}
function actualizar(id, datos) {
    const contacto = obtenerPorId(id);
    if (!contacto) return null;
    Object.assign(contacto, datos);
    return contacto;
}
function eliminar(id) {
    const indice = contactos.findIndex((contacto) => contacto.id === id);
    if (indice === -1) return false;
    contactos.splice(indice, 1);
    return true;
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
