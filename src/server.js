//Se importan las dependencias y configuraciones
const { testConnection } = require('./config/database');
const express = require('express');  
const cors = require('cors');        

// Importar routes 
const productRoutes = require('./routes/productRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

//Middlewares globales

const app = express();
app.use(cors()); // Permitir peticiones desde el frontend
app.use(express.json());  // Para parsear JSON en requests drf en django

// Conectar las routes pedidoRoutes.js y productRoutes.js
app.use('/api/products', productRoutes);
app.use('/api/pedidos', pedidoRoutes);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
    await testConnection();
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
};

startServer();