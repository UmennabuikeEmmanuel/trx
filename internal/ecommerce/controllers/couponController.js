const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const Coupon = require('../models/Coupon');
const syslog = require('../utils/core')['syslog'];

// Create coupon
exports.createCoupon = asyncHandler(async (req, res) => {
  const { code, discountType, discountValue, expiresAt } = req.body;
  const coupon = await Coupon.create({ code, discountType, discountValue, expiresAt });
  res.status(201).json(coupon);
});

// Get all coupons
exports.getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find();
  res.json(coupons);
});

// Validate coupon
exports.validateCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

  if (!coupon || new Date(coupon.expiresAt) < Date.now()) {
    res.status(400).json({ valid: false, message: 'Invalid or expired coupon' });
    syslog('Invalid or expired coupon');
    return;
  }

  res.json({
    valid: true,
    discountType: coupon.discountType,
    discountValue: coupon.discountValue,
  });
});
// Update coupon
exports.updateCoupon = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { code, discountType, discountValue, expiresAt, isActive } = req.body;

  const updatedCoupon = await Coupon.findByIdAndUpdate(
    id,
    { code, discountType, discountValue, expiresAt, isActive },
    { new: true }
  );

  if (!updatedCoupon) {
    res.status(404).json({ message: 'Coupon not found' });
    syslog('Coupon not found');
    return;
  }

  res.json(updatedCoupon);
});