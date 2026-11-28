const express = require('express');
const controller = require('../controllers/contactosProfesor');

const router = express.Router();

router.get('/:id', controller.obtenerPorId);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;
