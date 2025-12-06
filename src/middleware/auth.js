const jwt = require('jsonwebtoken');

// Middleware para validar si está logueado
const verificarToken = (req, res, next) => {
    const token = req.cookies.jwt;

    if (!token) {
        return res.redirect('/'); // Si no hay token, al login
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded;
        res.locals.usuario = decoded; // Para que EJS lo vea
        next();
    } catch (error) {
        console.log('Token inválido o expirado');
        res.clearCookie('jwt');
        res.redirect('/');
    }
};

// Middleware para autorización (Solo Admin)
const esAdmin = (req, res, next) => {
    if (req.usuario && req.usuario.rol === 'admin') {
        return next();
    }
    // Deniega el acceso
    res.status(403).send("<h1>403 - Acceso Denegado: Se requieren permisos de Administrador</h1>");
};

// Middleware para redirigir si ya existe sesion activa
const redirigirSiAutenticado = (req, res, next) => {
    const token = req.cookies.jwt;

    if (token) {
        try {
            // Validar token
            jwt.verify(token, process.env.JWT_SECRET);
            //Redegirigir al panel
            return res.redirect('/panel');
        } catch (error) {
            // Si el token existe pero no sirve, borramos cookie y next
            res.clearCookie('jwt');
            return next();
        }
    }
    // Si no hay token pasa al Login/Registro
    next();
};

module.exports = { verificarToken, esAdmin, redirigirSiAutenticado };