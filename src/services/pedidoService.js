const { pool } = require('../config/database'); // Para hacer consultas SQL

const createPedido = async (cliente, productos) => {
    // 1. Buscar o crear cliente
    const clienteId = await buscarOCrearCliente(cliente);
    
    // 2. Calcular total
    const total = await calcularTotal(productos);
    
    // 3. Crear pedido
    const fecha = new Date();
    const result = await pool.query(
        'INSERT INTO pedidos (cliente_id, total, created_at) VALUES ($1, $2, $3) RETURNING *',
        [clienteId, total, fecha] // Datos del frontend
    );
    
    const pedidoId = result.rows[0].id;
    
    // 4. Insertar productos del pedido en pedido_productos
    for (const producto of productos) {
        // Obtener el precio actual del producto
        const precioResult = await pool.query(
            'SELECT precio FROM productos WHERE id = $1',
            [producto.id]
        );
        const precioUnitario = precioResult.rows[0].precio;
        const subtotal = precioUnitario * producto.cantidad;
        
        await pool.query(
            'INSERT INTO pedido_productos (pedido_id, producto_id, cantidad, precio_unitario, subtotal) VALUES ($1, $2, $3, $4, $5)',
            [pedidoId, producto.id, producto.cantidad, precioUnitario, subtotal]
        );
    }
    
    return result.rows[0]; // Retornar el pedido creado
};

// Obtener detalles completos de un pedido por ID
const getPedidoById = async (pedidoId) => {
    // 1. Obtener pedido básico
    const pedido = await pool.query('SELECT * FROM pedidos WHERE id = $1', [pedidoId]);
    
    // 2. Obtener cliente
    const cliente = await pool.query('SELECT * FROM clientes WHERE id = $1', [pedido.rows[0].cliente_id]);
    
    // 3. Obtener productos del pedido
    const productos = await pool.query(`
        SELECT pp.*, prod.nombre, prod.precio 
        FROM pedido_productos pp
        JOIN productos prod ON pp.producto_id = prod.id  
        WHERE pp.pedido_id = $1
    `, [pedidoId]);
    
    // 4. Construir respuesta
    return {
        id: pedido.rows[0].id,
        cliente: cliente.rows[0],
        productos: productos.rows,// Obtiene todos los productos del pedido, puede ser varios.
        total: pedido.rows[0].total,
        fecha_creacion: pedido.rows[0].fecha_creacion
    };
};

const getAllPedidos = async () => {
    const result = await pool.query(`
        SELECT p.id, p.total, p.fecha_creacion, c.nombre as cliente_nombre
        FROM pedidos p
        JOIN clientes c ON p.cliente_id = c.id
        ORDER BY p.fecha_creacion DESC
    `);
    return result.rows;
};

const buscarOCrearCliente = async (nombreCliente) => {
    // Verificar si nombre existe en la bd
    const buscar = await pool.query(
        'SELECT id FROM clientes WHERE nombre = $1', 
        [nombreCliente]
    );
    
    
    if (buscar.rows.length > 0) {
        
        return buscar.rows[0].id;
    } else {
        
        const crear = await pool.query(
            'INSERT INTO clientes (nombre) VALUES ($1) RETURNING id',
            [nombreCliente]
        );
        return crear.rows[0].id;
    }
};


const calcularTotal = async (productos) => {
    let total = 0;
    
    
    for (const producto of productos) {
        //Buscar el precio del producto en la BD
        const result = await pool.query(
            'SELECT precio FROM productos WHERE id = $1',
            [producto.id]
        );
        
        const precio = result.rows[0].precio;
        
        //Calcular subtotal: precio × cantidad
        const subtotal = precio * producto.cantidad;
        
        //Sumar al total
        total += subtotal;
    }
    
    //Retornar total final
    return total;
};

module.exports = { 
    createPedido, 
    getPedidoById, 
    getAllPedidos,
    buscarOCrearCliente,
    calcularTotal
};