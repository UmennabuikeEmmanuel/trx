const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const Product = require('../models/Product');

exports.getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new Error('Product not found');
  res.json(product);
});

exports.createProduct = asyncHandler(async (req, res) => {
  const product = new Product(req.body);
  const saved = await product.save();
  res.status(201).json(saved);
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) throw new Error('Product not found');
  res.json(updated);
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw new Error('Product not found');
  res.json({ message: 'Product removed' });
});
