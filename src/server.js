const express = require('express');
const path = require('path');
const tareasRoutes = require('./routes/tareas.routes');
const tareasProfesorRoutes = require('./routes/tareasProfesor');
const contactosRoutes = require('./routes/contactos.routes');
const contactosProfesorRoutes = require('./routes/contactosProfesor');
const tareasController = require('./controllers/tareasProfesor');
const contactosController = require('./controllers/contactosProfesor');

const app = express();
const PORT = process.env.PORT ?? 3000;

app.enable('strict routing');
app.use(express.json());

app.use('/api/tareas', tareasRoutes);
app.use('/api/contactos', contactosRoutes);

app.get('/', (req, res) => {
    res.redirect('/tareas/');
});

app.get('/tareas', tareasController.listar);
app.post('/tareas', tareasController.crear);
app.get('/contactos', contactosController.listar);
app.post('/contactos', contactosController.crear);

app.use('/tareas', express.static(path.join(__dirname, '..', 'tareas')));
app.use('/contactos', express.static(path.join(__dirname, '..', 'contactos')));

app.use('/tareas', tareasProfesorRoutes);
app.use('/contactos', contactosProfesorRoutes);

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor disponible en http://localhost:${PORT}`);
    });
}

module.exports = app;
