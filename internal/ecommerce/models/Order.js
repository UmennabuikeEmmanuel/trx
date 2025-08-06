const mongoose = require('../utils/core')['db']['mongoose'];

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      quantity: { type: Number, required: true },
    }
  ],
  couponCode: {
  type: String,
  default: null,
},
isRefundRequested: { type: Boolean, default: false },
refundReason: { type: String },
isRefunded: { type: Boolean, default: false },
refundedAt: { type: Date },
discount: {
  type: Number,
  default: 0,
},
  shippingAddress: {
    address: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },
  paymentMethod: String,
  totalPrice: Number,
  isPaid: { type: Boolean, default: false },
  paidAt: Date,
  isDelivered: { type: Boolean, default: false },
  deliveredAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
