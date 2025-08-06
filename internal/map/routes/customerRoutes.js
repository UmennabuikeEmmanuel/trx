const {core} = require('../../../skyware.js'),
      express = core['route'].express;
const {
  registerCustomer,
  loginCustomer,
  getProfile,
  updateAddress
} = require('../controllers/customerController.js');
const { protectCustomer } = require('../middleware/authMiddleware.js');

const router = express.Router();

router.post('/register', registerCustomer);
router.post('/login', loginCustomer);
router.get('/profile', protectCustomer, getProfile);
router.put('/address', protectCustomer, updateAddress);

module.exports = router;