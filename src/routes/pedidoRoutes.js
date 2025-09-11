const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');

// Listar todos los pedidos
router.get('/', pedidoController.getAllPedidos);

// Crear nuevo pedido
router.post('/', pedidoController.createPedido);

// Obtener detalle de pedido por ID
router.get('/:id', pedidoController.getPedidoById);

module.exports = router;
