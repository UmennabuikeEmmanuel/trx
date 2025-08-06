const express = require('../utils/core')['route']['express'];
const { initPayment, handleWebhook } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/init', protect, initPayment);
// NOTE: Raw parser for signature check
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

module.exports = router;
