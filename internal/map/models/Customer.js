const { core } = require('../../../skyware');
const mongoose = core['db']['mongoose'];

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  phone: String,
  address: String,
  coordinates: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0,0] },
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

customerSchema.index({ coordinates: '2dsphere' });

const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;