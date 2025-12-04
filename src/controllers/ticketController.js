const { ObjectId } = require('mongodb');
const db = require('../config/db');

const ticketController = {};

// --- LEER TICKETS (READ) ---
ticketController.verPanel = async (req, res) => {
    try {
        const database = db.obtenerDb();
        const ticketsCollection = database.collection('tickets');
        const usuario = req.usuario;

        let tickets;

        if (usuario.rol === 'admin') {
            // Si es Admin: Traer TODOS los tickets (find sin filtro)
            tickets = await ticketsCollection.find({}).toArray();
            res.render('panelAdmin', { tickets, usuario });
        } else {
            // Si es Usuario: Traer SOLO SUS tickets (find con filtro)
            // Se convierte el ID del token a ObjectId para buscar en la BD
            tickets = await ticketsCollection.find({ creador_id: new ObjectId(usuario.id) }).toArray();
            res.render('panelUsuario', { tickets, usuario });
        }

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al cargar el panel");
    }
};

// --- CREAR TICKET (CREATE) ---
ticketController.crearTicket = async (req, res) => {
    try {
        const { titulo, descripcion } = req.body;
        const usuario = req.usuario;
        
        const database = db.obtenerDb();
        const ticketsCollection = database.collection('tickets');

        // Insertar documento
        await ticketsCollection.insertOne({
            titulo: titulo,
            descripcion: descripcion,
            estado: 'pendiente', // Estado inicial
            fecha: new Date(),
            creador_id: new ObjectId(usuario.id), 
            creador_nombre: usuario.username 
        });

        res.redirect('/panel');

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al crear el ticket");
    }
};

// --- ACTUALIZAR TICKET (UPDATE) - Solo Admin ---
ticketController.resolverTicket = async (req, res) => {
    try {
        const { id } = req.params; // ID del ticket que viene en la URL
        const database = db.obtenerDb();
        const ticketsCollection = database.collection('tickets');

        // Actualizar documento
        await ticketsCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: { estado: 'resuelto' } }
        );

        res.redirect('/panel');

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al resolver el ticket");
    }
};

// --- ELIMINAR TICKET (DELETE) ---
ticketController.eliminarTicket = async (req, res) => {
    try {
        const { id } = req.params;
        const database = db.obtenerDb();
        const ticketsCollection = database.collection('tickets');

        // Eliminar documento
        await ticketsCollection.deleteOne({ _id: new ObjectId(id) });

        res.redirect('/panel');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error al eliminar");
    }
}

module.exports = ticketController;