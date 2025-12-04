const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Rutas GET para mostrar las vistas
router.get('/', (req, res) => res.render('login'));
router.get('/registro', (req, res) => res.render('registro'));

// Rutas POST para procesar datos
router.post('/registro', authController.registrar);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

module.exports = router;