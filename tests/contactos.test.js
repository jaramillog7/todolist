const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/server');
const modelo = require('../src/models/contactos');

let server;
let baseUrl;

before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}/api/contactos`;
});

after(async () => {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

const datos = {
    firstName: 'Ana', lastName: 'Pérez', phone: '001234',
    city: 'Cali', address: 'Calle 1', gender: 'Female'
};

function solicitar(method, url = baseUrl, cuerpo) {
    return fetch(url, {
        method,
        ...(cuerpo === undefined ? {} : {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cuerpo)
        })
    });
}

async function crearContacto(t) {
    const response = await solicitar('POST', baseUrl, datos);
    assert.equal(response.status, 201);
    const contacto = await response.json();
    t.after(() => modelo.eliminar(contacto.id));
    return contacto;
}

test('GET lista contactos', async () => {
    const response = await solicitar('GET');
    assert.equal(response.status, 200);
    const contactos = await response.json();
    assert.ok(contactos.length >= 3);
    assert.ok(contactos.every((contacto) => contacto.id && contacto.firstName && contacto.phone));
});

test('GET contacto por ID y 404', async (t) => {
    const contacto = await crearContacto(t);
    const response = await solicitar('GET', `${baseUrl}/${contacto.id}`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), contacto);
    assert.equal((await solicitar('GET', `${baseUrl}/inexistente`)).status, 404);
});

test('POST contacto válido e inválido', async (t) => {
    const contacto = await crearContacto(t);
    assert.equal(contacto.phone, '001234');
    assert.match(contacto.id, /^[0-9a-f-]{36}$/);
    assert.equal((await solicitar('POST', baseUrl, { ...datos, gender: 'Other' })).status, 400);
});

test('PUT contacto completo, validación y 404', async (t) => {
    const contacto = await crearContacto(t);
    const response = await solicitar('PUT', `${baseUrl}/${contacto.id}`, { ...datos, city: '  Bogotá  ' });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ...contacto, city: 'Bogotá' });
    assert.equal((await solicitar('PUT', `${baseUrl}/${contacto.id}`, { ...datos, phone: 123 })).status, 400);
    assert.equal((await solicitar('PUT', `${baseUrl}/inexistente`, datos)).status, 404);
});

test('DELETE contacto, 204 sin contenido y 404', async (t) => {
    const contacto = await crearContacto(t);
    const response = await solicitar('DELETE', `${baseUrl}/${contacto.id}`);
    assert.equal(response.status, 204);
    assert.equal(await response.text(), '');
    assert.equal((await solicitar('DELETE', `${baseUrl}/${contacto.id}`)).status, 404);
});
