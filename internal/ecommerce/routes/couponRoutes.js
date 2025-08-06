const express = require('../utils/core')['route']['express'];
const {
  createCoupon,
  getCoupons,
  validateCoupon,
  updateCoupon
} = require('../controllers/couponController');

const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, admin, createCoupon); // Admin only
router.get('/', protect, admin, getCoupons);    // Admin only
router.put('/:id', protect, admin, updateCoupon); // Admin only
router.post('/validate', validateCoupon);       // Public

module.exports = router;
