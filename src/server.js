const { pool, testConnection } = require('./config/database');
const express = require('express');  
const cors = require('cors');        

// Importar routes
const productRoutes = require('./routes/productRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();
app.use(cors());
app.use(express.json());  // Para parsear JSON en requests drf en django

// Conectar las routes
app.use('/api/products', productRoutes);
app.use('/api/pedidos', pedidoRoutes);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await testConnection();
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
};

startServer();