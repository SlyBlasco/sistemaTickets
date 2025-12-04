const { MongoClient } = require('mongodb');
require('dotenv').config();

const client = new MongoClient(process.env.MONGODB_URI);

let dbConnection;

module.exports = {
  conectarServidor: async function () {
    try {
      await client.connect();
      dbConnection = client.db('sistema_tickets'); 
      console.log("Conectado exitosamente a MongoDB");
    } catch (err) {
      console.error("Error conectando a MongoDB:", err);
      process.exit(1);
    }
  },

  obtenerDb: function () {
    return dbConnection;
  }
};