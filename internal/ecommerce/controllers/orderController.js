const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon'); // import at top
const syslog = require('../utils/core')['syslog'];


// exports.placeOrder = asyncHandler(async (req, res) => {
// //   const { shippingAddress, paymentMethod } = req.body;
//   const { orderItems, shippingAddress, paymentMethod, couponCode } = req.body;


//   const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
//   if (!cart || cart.items.length === 0) {
//     res.status(400);
//     throw new Error('Cart is empty');
//   }


//  if (!orderItems || orderItems.length === 0) {
//     res.status(400);
//     throw new Error('No order items');
//   }

//     let itemsPrice = orderItems.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   const items = cart.items.map(item => ({
//     product: item.product._id,
//     quantity: item.quantity
//   }));

//   const totalPrice = cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

//   const order = new Order({
//     user: req.user._id,
//     items,
//     shippingAddress,
//     paymentMethod,
//     totalPrice,
//     isPaid: false
//   });


//   const savedOrder = await order.save();

//   await Cart.deleteOne({ user: req.user._id }); // Clear cart after order

//   res.status(201).json(savedOrder);
// });

exports.placeOrder = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    couponCode,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  let itemsPrice = orderItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  let discount = 0;
  let appliedCoupon = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({
      code: couponCode.toUpperCase(),
      isActive: true,
    });

    if (coupon && new Date(coupon.expiresAt) > Date.now()) {
      appliedCoupon = couponCode.toUpperCase();
      if (coupon.discountType === 'percent') {
        discount = (itemsPrice * coupon.discountValue) / 100;
      } else if (coupon.discountType === 'flat') {
        discount = coupon.discountValue;
      }
    }
  }

  const totalPrice = itemsPrice - discount;

  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    totalPrice,
    couponCode: appliedCoupon,
    discount,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});


exports.getUserOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product');
  res.json(orders);
});

exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('items.product');
  res.json(orders);
});

exports.markAsPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new Error('Order not found');

  order.isPaid = true;
  order.paidAt = Date.now();
  await order.save();

  res.json({ message: 'Order marked as paid', order });
});

exports.markAsDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new Error('Order not found');

  order.isDelivered = true;
  order.deliveredAt = Date.now();
  await order.save();

  res.json({ message: 'Order delivered', order });
});
