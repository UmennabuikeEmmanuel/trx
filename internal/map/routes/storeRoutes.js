const {core} = require('../../../skyware.js'),
      express = core['route'].express;
const {
  createStore,
  getStores,
  getStoreById,
  updateStore,
  deleteStore,
  getStoreProducts
} = require('../controllers/storeController.js');
const { protectAdmin } = require('../middleware/adminMiddleware.js');

const router = express.Router();

// Public: get all stores or store by id
router.get('/', getStores);
router.get('/:id', getStoreById);
router.get('/:id/products', getStoreProducts);

// Protected: admin
router.post('/', protectAdmin, createStore);
router.put('/:id', protectAdmin, updateStore);
router.delete('/:id', protectAdmin, deleteStore);
module.exports = router;