const express = require('../utils/core')['route']['express'];
const {
  requestRefund,
  approveRefund
} = require('../controllers/refundController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

const router = express.Router();

router.post('/:orderId', protect, requestRefund);
router.put('/:orderId/approve', protect, admin, approveRefund);

module.exports = router;
