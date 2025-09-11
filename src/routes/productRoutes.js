const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Listar productos disponibles
router.get('/', productController.getAllProducts);

// Crear nuevo producto  
router.post('/', productController.createProduct);

// Actualizar producto
router.put('/:id', productController.updateProduct);

// Eliminar producto
router.delete('/:id', productController.deleteProduct);

module.exports = router;
