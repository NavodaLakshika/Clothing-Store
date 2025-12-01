const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  createOrder,
  getUserOrders,
  getOrderById
} = require('../controllers/orderController');

// All order routes require authentication
router.use(authMiddleware);

router.post('/checkout', createOrder);
router.get('/', getUserOrders);
router.get('/:id', getOrderById);

module.exports = router;