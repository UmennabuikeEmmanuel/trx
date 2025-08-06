const express = require('../utils/core')['route']['express'];
const {
  placeOrder,
  getUserOrders,
  getAllOrders,
  markAsPaid,
  markAsDelivered
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, placeOrder);
router.get('/my-orders', protect, getUserOrders);
router.get('/admin', protect, admin, getAllOrders);
router.put('/:id/pay', protect, markAsPaid);
router.put('/:id/deliver', protect, admin, markAsDelivered);

module.exports = router;
