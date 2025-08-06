const {core} = require('../../../skyware.js'),
      express = core['route'].express;
const {
  createDelivery,
  getDeliveries,
  getDeliveryById,
  updateDeliveryStatus,
  updateDriverLocation
} = require('../controllers/deliveryController.js');

const { protectAdmin } = require('../middleware/adminMiddleware.js');
const { protectCustomer } = require('../middleware/authMiddleware.js');

const router = express.Router();

// Admin routes
router.post('/', protectAdmin, createDelivery);
router.get('/', protectAdmin, getDeliveries);
router.put('/:id/status', protectAdmin, updateDeliveryStatus);
router.put('/:id/location', protectAdmin, updateDriverLocation);

// Customer routes
router.get('/:id', protectCustomer, getDeliveryById);

module.exports = router;