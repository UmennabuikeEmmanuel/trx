const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const syslog = require('../utils/core')['syslog'];
const User = require('../models/User');
const Coupon = require('../models/Coupon');
const Order = require('../models/Order');

const Dashboard = asyncHandler(async (req, res)=>{
    const users = await User.find(),
          coupon = await Coupon.find(),
          cart = await Cart.find(),
          product = await Product.find(),
          order = await Order.find();

    res.status(200).json({
        users, cart, product,
        order, coupon
    })
});

module.exports = Dashboard;