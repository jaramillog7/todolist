const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/server');
const modelo = require('../src/models/tareas');

let server;
let baseUrl;

before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}/api/tareas`;
});

after(async () => {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

function solicitar(method, url = baseUrl, datos) {
    return fetch(url, {
        method,
        ...(datos === undefined ? {} : {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        })
    });
}

async function crearTarea(t) {
    const response = await solicitar('POST', baseUrl, { texto: 'Tarea de prueba' });
    assert.equal(response.status, 201);
    const tarea = await response.json();
    t.after(() => modelo.eliminar(tarea.id));
    return tarea;
}

test('GET lista tareas', async () => {
    const response = await solicitar('GET');
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
});

test('GET tarea por ID y 404', async (t) => {
    const tarea = await crearTarea(t);
    const response = await solicitar('GET', `${baseUrl}/${tarea.id}`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), tarea);
    assert.equal((await solicitar('GET', `${baseUrl}/inexistente`)).status, 404);
});

test('POST tarea válida e inválida', async (t) => {
    const tarea = await crearTarea(t);
    assert.equal(tarea.completada, false);
    assert.match(tarea.id, /^[0-9a-f-]{36}$/);
    assert.equal((await solicitar('POST', baseUrl, { texto: '   ' })).status, 400);
});

test('PUT tarea completa, validación y 404', async (t) => {
    const tarea = await crearTarea(t);
    const response = await solicitar('PUT', `${baseUrl}/${tarea.id}`, { texto: '  Editada  ', completada: true });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { id: tarea.id, texto: 'Editada', completada: true });
    assert.equal((await solicitar('PUT', `${baseUrl}/${tarea.id}`, { texto: 'Sin estado' })).status, 400);
    assert.equal((await solicitar('PUT', `${baseUrl}/inexistente`, { texto: 'Otra', completada: false })).status, 404);
});

test('DELETE tarea, 204 sin contenido y 404', async (t) => {
    const tarea = await crearTarea(t);
    const response = await solicitar('DELETE', `${baseUrl}/${tarea.id}`);
    assert.equal(response.status, 204);
    assert.equal(await response.text(), '');
    assert.equal((await solicitar('DELETE', `${baseUrl}/${tarea.id}`)).status, 404);
});
