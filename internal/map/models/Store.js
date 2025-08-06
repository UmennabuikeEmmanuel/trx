const { core } = require('../../../skyware');
const mongoose = core['db']['mongoose'];

const storeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  address: String,
  coordinates: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0,0] }
  },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: Number,
    }
  ]
});

storeSchema.index({ coordinates: '2dsphere' });

const Store = mongoose.model('Store', storeSchema);

module.exports = Store;