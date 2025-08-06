const {core} = require('../../../skyware.js');
const syslog = {core}['syslog'];
const Product = require('../models/Product.js');

/**
 * @desc Create product
 */
exports.createProduct = async (req, res) => {
  const { name, description, price } = req.body;

  try {
    const product = new Product({
      name,
      description,
      price
    });
    await product.save();
    res.status(201).json({ message: 'Product created', product });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get all products
 */
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get product by ID
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Update product
 */
exports.updateProduct = async (req, res) => {
  const { name, description, price } = req.body;
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price },
      { new: true }
    );
    res.json({ message: 'Product updated', product: updated });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Delete product
 */
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};