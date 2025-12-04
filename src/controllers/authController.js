const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const authController = {};

// --- REGISTRO ---
authController.registrar = async (req, res) => {
    try {
        const { username, password, rol } = req.body;
        
        // 1. Obtener la conexión a la base de datos
        const database = db.obtenerDb();
        const usuarios = database.collection('usuarios');

        // 2. Verificar si el usuario ya existe
        const existe = await usuarios.findOne({ username: username });
        if (existe) {
            return res.render('registro', { error: 'El usuario ya existe' });
        }

        // 3. Hashear la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Insertar el nuevo usuario (Operación CREATE)
        await usuarios.insertOne({
            username: username,
            password: hashedPassword,
            rol: rol || 'usuario'
        });

        res.redirect('/');

    } catch (error) {
        console.error(error);
        res.render('registro', { error: 'Error en el servidor' });
    }
};

// --- LOGIN ---
authController.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const database = db.obtenerDb();
        const usuarios = database.collection('usuarios');

        // 1. Buscar usuario (Operación READ)
        const usuarioEncontrado = await usuarios.findOne({ username: username });

        if (!usuarioEncontrado) {
            return res.render('login', { error: 'Usuario no encontrado' });
        }

        // 2. Comparar contraseñas
        const esCorrecta = await bcrypt.compare(password, usuarioEncontrado.password);
        if (!esCorrecta) {
            return res.render('login', { error: 'Contraseña incorrecta' });
        }

        // 3. Generar Token JWT
        // Se guarda ID, username y rol en el token
        const token = jwt.sign(
            { 
                id: usuarioEncontrado._id, 
                username: usuarioEncontrado.username,
                rol: usuarioEncontrado.rol 
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // 4. Guardar token en Cookie HTTPOnly
        res.cookie('jwt', token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
        res.redirect('/panel');

    } catch (error) {
        console.error(error);
        res.render('login', { error: 'Error al iniciar sesión' });
    }
};

// --- LOGOUT ---
authController.logout = (req, res) => {
    res.clearCookie('jwt');
    res.redirect('/');
};

module.exports = authController;