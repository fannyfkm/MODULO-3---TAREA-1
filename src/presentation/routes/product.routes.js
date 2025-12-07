const { Router } = require('express');
const OrderController = require('../controller/order.controller');

// Inyección de dependencias
const OrderService = require('../../application/services/order.service');
const OrderMongoRepository = require('../../infrastructure/repositories/database/mongo/order.mongo.repository');

const orderRepository = new OrderMongoRepository();
const orderService = new OrderService(orderRepository);
const orderController = new OrderController(orderService);

const router = Router();

router.get('/', orderController.getAllOrders.bind(orderController));
router.get('/:id', orderController.getOrderById.bind(orderController));
router.post('/', orderController.createOrder.bind(orderController));
router.put('/:id', orderController.updateOrder.bind(orderController));
router.delete('/:id', orderController.deleteOrder.bind(orderController));

module.exports = router;
