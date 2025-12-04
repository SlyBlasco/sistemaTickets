const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');
const { verificarToken, esAdmin } = require('../middleware/auth');

// Todas estas rutas requieren estar logueado (verificarToken)

// Ver el panel (Usuario/Admin)
router.get('/panel', verificarToken, ticketController.verPanel);

// Crear ticket (Usuario)
router.post('/crear-ticket', verificarToken, ticketController.crearTicket);

// Resolver ticket (SOLO ADMIN)
router.get('/resolver/:id', verificarToken, esAdmin, ticketController.resolverTicket);

// Eliminar ticket (SOLO ADMIN)
router.get('/eliminar/:id', verificarToken, esAdmin, ticketController.eliminarTicket);

module.exports = router;