const { pool } = require('../config/database'); // Para hacer consultas SQL

const createPedido = async (cliente, productos) => {
    
    const clienteId = await buscarOCrearCliente(cliente);
    
    
    const total = await calcularTotal(productos);
    
    // 3. Crear pedido principal en tabla 'pedidos'
    const fecha = new Date(); // Fecha desde JavaScript (no BD)
    const result = await pool.query(
        'INSERT INTO pedidos (cliente_id, total, created_at) VALUES ($1, $2, $3) RETURNING *',
        [clienteId, total, fecha] // Array construido en backend, NO viene del front
    );
    
    // Extraer ID del pedido recién creado para usarlo en paso 4
    const pedidoId = result.rows[0].id;
    
    // Insertar cada producto en tabla 'pedido_productos' 
    for (const producto of productos) {
        // Buscar precio actual del producto en BD
        const precioResult = await pool.query(
            'SELECT precio FROM productos WHERE id = $1',
            [producto.id]
        );
        const precioUnitario = precioResult.rows[0].precio;
        const subtotal = precioUnitario * producto.cantidad; // Cálculo simple: precio × cantidad
        
        // Insertar cada producto del pedido con sus datos calculados
        await pool.query(
            'INSERT INTO pedido_productos (pedido_id, producto_id, cantidad, precio_unitario, subtotal) VALUES ($1, $2, $3, $4, $5)',
            [pedidoId, producto.id, producto.cantidad, precioUnitario, subtotal]
        );
    }
    
    // Retornar el pedido completo con ID y total
    return result.rows[0];
};


const getPedidoById = async (pedidoId) => {
    try {
        console.log(' Buscando pedido ID:', pedidoId);
        
        // 1. Obtener pedido básico
        const pedido = await pool.query('SELECT * FROM pedidos WHERE id = $1', [pedidoId]);
        
        if (pedido.rows.length === 0) {
            throw new Error('Pedido no encontrado');
        }
        
        console.log(' Pedido encontrado:', pedido.rows[0]);
        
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
            productos: productos.rows,
            total: pedido.rows[0].total,
           
        };
    } catch (error) {
        console.error(' Error en getPedidoById:', error.message);
        throw error;
    }
};

const getAllPedidos = async () => {
    try {
        console.log(' Ejecutando getAllPedidos...');
        
        // Primero veamos qué columnas tiene la tabla pedidos
        const tableInfo = await pool.query(`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'pedidos'
        `);
        console.log(' Columnas de tabla pedidos:', tableInfo.rows.map(row => row.column_name));
        
        // Query más simple sin fecha por ahora
        const result = await pool.query(`
            SELECT p.id, p.total, c.nombre as cliente_nombre
            FROM pedidos p
            JOIN clientes c ON p.cliente_id = c.id
        `);
        
        console.log(' Pedidos encontrados:', result.rows.length);
        return result.rows;
    } catch (error) {
        console.error(' Error en getAllPedidos:', error.message);
        throw error;
    }
};

const buscarOCrearCliente = async (nombreCliente) => {
    // Verificar si nombre existe en la bd
    const buscar = await pool.query(
        'SELECT id FROM clientes WHERE nombre = $1', 
        [nombreCliente]
    );
    
    // Retorna el nombre, id
    if (buscar.rows.length > 0) {
        
        return buscar.rows[0].id;
    } else {
        // Sino existe, lo crea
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

const deletePedido = async (pedidoId) => {
    try {
        console.log(' Eliminando pedido y sus productos asociados...');
        
        // 1. Primero eliminar los productos del pedido (tabla intermedia)
        await pool.query('DELETE FROM pedido_productos WHERE pedido_id = $1', [pedidoId]);
        console.log('Productos del pedido eliminados');
        
        // 2. Luego eliminar el pedido principal
        const result = await pool.query('DELETE FROM pedidos WHERE id = $1 RETURNING *', [pedidoId]);
        
        if (result.rows.length === 0) {
            return null; // Pedido no encontrado
        }
        
        console.log(' Pedido eliminado exitosamente');
        return result.rows[0];
    } catch (error) {
        console.error(' Error en deletePedido:', error.message);
        throw error;
    }
};

module.exports = { 
    createPedido, 
    getPedidoById, 
    getAllPedidos,
    deletePedido,
    buscarOCrearCliente,
    calcularTotal
};