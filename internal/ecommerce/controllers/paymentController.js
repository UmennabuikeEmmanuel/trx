const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const paystack = require('../utils/paystack');
const Order = require('../models/Order');
const verifyPaystackSignature = require('../utils/paystackSignature');

// Initiate Paystack Payment
exports.initPayment = asyncHandler(async (req, res) => {
  const { orderId, email } = req.body;
  const order = await Order.findById(orderId);
  if (!order) throw new Error('Order not found');

  const response = await paystack.post('/transaction/initialize', {
    email,
    amount: order.totalPrice * 100, // kobo
    metadata: {
      orderId: order._id,
      userId: order.user.toString(),
    },
    callback_url: `${process.env.CLIENT_URL}/payment-success`,
  });

  res.json({ authorization_url: response.data.data.authorization_url });
});

// Paystack Webhook (POST /api/paystack/webhook)
exports.handleWebhook = asyncHandler(async (req, res) => {
  // Verify the request
  const isVerified = verifyPaystackSignature(req);
  if (!isVerified) {
    return res.status(401).json({ message: 'Invalid Paystack signature' });
  }

  const event = JSON.parse(req.body.toString());

  if (event.event === 'charge.success') {
    const orderId = event.data.metadata?.orderId;
    const order = await Order.findById(orderId);
    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      await order.save();
    }
  }

  res.sendStatus(200);
});

// Verify Paystack Payment
exports.verifyPayment = asyncHandler(async (req, res) => {
  const { reference } = req.body;

  const response = await paystack.get(`/transaction/verify/${reference}`);
  if (response.data.status === 'success') {
    const orderId = response.data.data.metadata?.orderId;
    const order = await Order.findById(orderId);
    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      await order.save();
    }
  }

  res.json(response.data);
});
// Handle Paystack Payment Success
exports.handlePaymentSuccess = asyncHandler(async (req, res) => {
  const { orderId } = req.query;
  const order = await Order.findById(orderId).populate('user', 'email name');
  if (!order) throw new Error('Order not found');

  res.render('payment-success', { order });
});
// Handle Paystack Payment Failure
exports.handlePaymentFailure = asyncHandler(async (req, res) => {
  const { orderId } = req.query;
  const order = await Order.findById(orderId).populate('user', 'email name');
  if (!order) throw new Error('Order not found');

  res.render('payment-failure', { order });
});
// Handle Paystack Payment Cancel
exports.handlePaymentCancel = asyncHandler(async (req, res) => {
  const { orderId } = req.query;
  const order = await Order.findById(orderId).populate('user', 'email name');
  if (!order) throw new Error('Order not found');

  res.render('payment-cancel', { order });
});
// Handle Paystack Payment Pending
exports.handlePaymentPending = asyncHandler(async (req, res) => {
  const { orderId } = req.query;
  const order = await Order.findById(orderId).populate('user', 'email name');
  if (!order) throw new Error('Order not found');

  res.render('payment-pending', { order });
});
// Handle Paystack Payment Error
exports.handlePaymentError = asyncHandler(async (req, res) => {
  const { orderId } = req.query;
  const order = await Order.findById(orderId).populate('user', 'email name');
  if (!order) throw new Error('Order not found');

  res.render('payment-error', { order });
});
