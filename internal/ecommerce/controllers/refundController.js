const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const Order = require('../models/orderModel.js');

// @desc Request a refund
// @route POST /api/refunds/:orderId
// @access Private (User)
const requestRefund = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to request a refund for this order');
  }

  if (order.isRefunded) {
    res.status(400);
    throw new Error('Order is already refunded');
  }

  order.isRefundRequested = true;
  order.refundReason = req.body.reason || 'No reason provided';

  const updatedOrder = await order.save();
  res.json({ message: 'Refund requested', order: updatedOrder });
});

// @desc Approve a refund
// @route PUT /api/refunds/:orderId/approve
// @access Admin
const approveRefund = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.orderId);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (!order.isRefundRequested) {
    res.status(400);
    throw new Error('Refund not requested for this order');
  }

  order.isRefunded = true;
  order.refundedAt = Date.now();

  const updatedOrder = await order.save();
  res.json({ message: 'Refund approved', order: updatedOrder });
});

export { requestRefund, approveRefund };
