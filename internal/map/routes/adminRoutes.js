const {core} = require('../../../skyware.js'),
      express = core['route'].express;
const {
  registerAdmin,
  loginAdmin,
  getDashboard
} = require('../controllers/adminController.js');
const { protectAdmin } = require('../middleware/adminMiddleware.js');

const router = express.Router();

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.get('/dashboard', protectAdmin, getDashboard);

module.exports = router;