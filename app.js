require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const db = require('./src/config/db');

const app = express();

// --- Configuración ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// --- Middlewares Globales ---
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true })); // Para leer formularios
app.use(express.json()); // Para leer JSON
app.use(cookieParser()); // Para leer el JWT de la cookie

// Middleware para pasar usuario a todas las vistas
app.use((req, res, next) => {
    // middleware de auth
    res.locals.usuario = null; 
    next();
});

// --- Rutas Modulares ---
//app.use('/', require('./src/routes/authRoutes'));
//app.use('/', require('./src/routes/ticketRoutes'));

const PORT = process.env.PORT;

db.connectToServer().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
});