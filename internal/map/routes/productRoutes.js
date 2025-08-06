const {core} = require('../../../skyware.js'),
      express = core['route'].express;
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productController.js');
const { protectAdmin } = require('../middleware/adminMiddleware.js');

const router = express.Router();

// Public: list or get product
router.get('/', getProducts);
router.get('/:id', getProductById);

// Protected: create, update, delete
router.post('/', protectAdmin, createProduct);
router.put('/:id', protectAdmin, updateProduct);
router.delete('/:id', protectAdmin, deleteProduct);

module.exports = router;