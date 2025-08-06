const {core} = require('../../../skyware.js');
const Admin = require('../models/Admin.js');
const Delivery = require('../models/Delivery.js');
const Store = require('../models/Store.js');
const Product = require('../models/Product.js');
const Customer = require('../models/Customer.js');
const bcrypt = core['install']('bcryptjs')['bcrypt'];
const jwt = core['install']('jsonwebtoken')['jsonwebtoken'];
const syslog = core['syslog'];

/**
 * @desc Register an admin
 */
exports.registerAdmin = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const exists = await Admin.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Admin already exists' });

    const hashed = await bcrypt.hash(password, 10);

    const admin = new Admin({
      name,
      email,
      password: hashed,
      role: role || 'staff',
    });

    await admin.save();

    const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.cookie('token', token, { httpOnly: true })
      .status(201)
      .json({ message: 'Admin registered', admin });

  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Login admin
 */
exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: 'Admin not found' });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.cookie('token', token, { httpOnly: true })
      .json({ message: 'Logged in', admin });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get Admin Dashboard Data
 */
exports.getDashboard = async (req, res) => {
  try {
    const deliveries = await Delivery.find().populate('customerId storeId driverId');
    const stores = await Store.find().populate('products.productId');
    const customers = await Customer.find();
    const products = await Product.find();

    res.render('adminDashboard', {
      deliveries,
      stores,
      customers,
      products
    });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};