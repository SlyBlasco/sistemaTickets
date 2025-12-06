const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { redirigirSiAutenticado } = require('../middleware/auth');

// Rutas GET para mostrar las vistas
router.get('/', redirigirSiAutenticado, (req, res) => res.render('login'));
router.get('/registro', redirigirSiAutenticado, (req, res) => res.render('registro'));

// Rutas POST para procesar datos
router.post('/registro', authController.registrar);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

module.exports = router;