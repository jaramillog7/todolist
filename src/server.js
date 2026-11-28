const express = require('express');
const path = require('path');
const tareasRoutes = require('./routes/tareas');
const contactosRoutes = require('./routes/contactos');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/tareas', tareasRoutes);
app.use('/api/contactos', contactosRoutes);

app.get('/', (req, res) => {
    res.redirect('/tareas/');
});

app.use('/tareas', express.static(path.join(__dirname, '..', 'tareas')));
app.use('/contactos', express.static(path.join(__dirname, '..', 'contactos')));

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor disponible en http://localhost:${PORT}`);
    });
}

module.exports = app;
