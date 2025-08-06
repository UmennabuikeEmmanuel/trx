const express = require('../utils/core')['route']['express'];
const { protect, superAdmin } = require('../middleware/authMiddleware');
const superAdminController = require('../controllers/superAdminController');
const router = express.Router();

router.get('/superAdmin', protect, superAdmin, superAdminController);

module.exports = router;

