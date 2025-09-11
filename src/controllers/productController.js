const productService = require('../services/productService');


const getAllProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener productos' });
    }
};


const createProduct = async (req, res) => {
    try {
        const { nombre, precio, stock } = req.body;
        const newProduct = await productService.createProduct(nombre, precio, stock);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear producto' });
    }
};

// Actualizar producto
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, precio, stock } = req.body;
        const updatedProduct = await productService.updateProduct(id, nombre, precio, stock);
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar producto' });
    }
};

// Eliminar producto
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await productService.deleteProduct(id);
        
        if (!deletedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        
        res.json({ message: 'Producto eliminado', product: deletedProduct });
    } catch (error) {
        console.error('Error al eliminar:', error);
        if (error.code === '23503') {
            res.status(400).json({ error: 'No se puede eliminar: el producto está en pedidos existentes' });
        } else {
            res.status(500).json({ error: 'Error al eliminar producto', details: error.message });
        }
    }
};

module.exports = {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct
};
