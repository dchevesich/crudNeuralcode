const { pool } = require('../config/database');

// Obtener todos los productos con stock mayor a 0 dado requerimiento tecnico
const getAllProducts = async () => {
    const result = await pool.query('SELECT * FROM productos WHERE stock > 0 ORDER BY id');
    return result.rows;
};

// Crear un nuevo producto
const createProduct = async (nombre, precio, stock) => {
    const result = await pool.query(
        'INSERT INTO productos (nombre, precio, stock) VALUES ($1, $2, $3) RETURNING *',
        [nombre, precio, stock]
    );
    return result.rows[0];
};

// Actualizar un producto
const updateProduct = async (id, nombre, precio, stock) => {
    const result = await pool.query(
        'UPDATE productos SET nombre = $1, precio = $2, stock = $3 WHERE id = $4 RETURNING *',
        [nombre, precio, stock, id]
    );
    return result.rows[0];
};

// Eliminar un producto
const deleteProduct = async (id) => {
    const result = await pool.query(
        'DELETE FROM productos WHERE id = $1 RETURNING *',
        [id]
    );
    return result.rows[0];
};

module.exports = {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct
};
