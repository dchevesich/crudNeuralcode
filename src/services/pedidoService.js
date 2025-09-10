const { pool } = require('../config/database'); // Para hacer consultas SQL

const createPedido = async (cliente, productos) => {
    // 1. Buscar o crear cliente
    const clienteId = await buscarOCrearCliente(cliente);
    
    // 2. Calcular total
    const total = await calcularTotal(productos);
    
    // 3. Crear pedido
    const fecha = new Date();
    const result = await pool.query(
        'INSERT INTO pedidos (cliente_id, total, fecha_creacion) VALUES ($1, $2, $3) RETURNING *',
        [clienteId, total, fecha]
    );
    
    return result.rows[0];
};


module.exports = { createPedido };