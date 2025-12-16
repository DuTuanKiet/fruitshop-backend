const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

/* USER */
router.post('/', auth, orderController.createOrder);
router.get('/my-orders', auth, orderController.getMyOrders);

/* ADMIN */
router.get('/', auth, role('admin'), orderController.getAllOrders);
router.get('/:id', auth, role('admin'), orderController.getOrderById);

module.exports = router;
