const pedidoService = require('../services/pedidoService');

//Crear nuevo pedido
const createPedido = async (req, res) => {
    try {
        const { cliente, productos } = req.body;
        console.log('Datos recibidos:', { cliente, productos });
        const newPedido = await pedidoService.createPedido(cliente, productos);
        res.status(201).json(newPedido);
    } catch (error) {
        console.error('Error detallado:', error);
        res.status(500).json({ error: 'Error al crear pedido', details: error.message });
    }
};

//Obtener detalle de pedido por ID
const getPedidoById = async (req, res) => {
    try {
        const { id } = req.params;
        const pedido = await pedidoService.getPedidoById(id);
        res.json(pedido);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener pedido' });
    }
};

//Listar todos los pedidos
const getAllPedidos = async (req, res) => {
    try {
        const pedidos = await pedidoService.getAllPedidos();
        res.json(pedidos); // Lo devuelve como JSON
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener pedidos' });
    }
};

//Eliminar pedido por ID
const deletePedido = async (req, res) => {
    try {
        const { id } = req.params;
        console.log('Eliminando pedido ID:', id);
        
        const deletedPedido = await pedidoService.deletePedido(id);
        
        if (!deletedPedido) {
            return res.status(404).json({ error: 'Pedido no encontrado' });
        }
        
        res.json({ message: 'Pedido eliminado exitosamente', pedido: deletedPedido });
    } catch (error) {
        console.error(' Error al eliminar pedido:', error.message);
        res.status(500).json({ error: 'Error al eliminar pedido', details: error.message });
    }
};

module.exports = {
    createPedido,
    getPedidoById,
    getAllPedidos,
    deletePedido
};
