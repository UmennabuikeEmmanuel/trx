const {core} = require('../../../skyware.js');
const syslog = core['syslog'];
const Store = require('../models/Store.js');
const Product = require('../models/Product.js');
const axios = core['install']('axios')['axios'];
core['env']('./.env');

/**
 * @desc Create a store
 */
exports.createStore = async (req, res) => {
  const { name, address, products } = req.body;

  try {
    // geocode
    let coordinates = [0,0];
    if (address) {
      const geo = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
        params: {
          address,
          key: process.env.GOOGLE_API_KEY
        }
      });
      if (geo.data.results[0]) {
        coordinates = [
          geo.data.results[0].geometry.location.lng,
          geo.data.results[0].geometry.location.lat
        ];
      }
    }

    const store = new Store({
      name,
      address,
      coordinates: { type: 'Point', coordinates },
      products
    });

    await store.save();

    res.status(201).json({ message: 'Store created', store });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get all stores
 */
exports.getStores = async (req, res) => {
  try {
    const stores = await Store.find().populate('products.productId');
    res.json(stores);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get store by ID
 */
exports.getStoreById = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).populate('products.productId');
    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.json(store);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Update store
 */
exports.updateStore = async (req, res) => {
  const { name, address, products } = req.body;

  try {
    let coordinates;
    if (address) {
      const geo = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
        params: {
          address,
          key: GOOGLE_API_KEY
        }
      });
      if (geo.data.results[0]) {
        coordinates = [
          geo.data.results[0].geometry.location.lng,
          geo.data.results[0].geometry.location.lat
        ];
      }
    }

    const updatedStore = await Store.findByIdAndUpdate(
      req.params.id,
      {
        name,
        address,
        coordinates: coordinates ? { type: 'Point', coordinates } : undefined,
        products
      },
      { new: true }
    );

    res.json({ message: 'Store updated', store: updatedStore });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Delete store
 */
exports.deleteStore = async (req, res) => {
  try {
    await Store.findByIdAndDelete(req.params.id);
    res.json({ message: 'Store deleted' });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc List products in store
 */
exports.getStoreProducts = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id).populate('products.productId');
    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.json(store.products);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};