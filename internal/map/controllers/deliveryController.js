const {core} = require('../../../skyware.js');
const syslog = core['syslog'];
const Delivery = require('../models/Delivery.js');

/**
 * @desc Create delivery
 */
exports.createDelivery = async (req, res) => {
  const { customerId, storeId, driverId, status } = req.body;

  try {
    const delivery = new Delivery({
      customerId,
      storeId,
      driverId,
      status: status || 'pending',
      currentLocation: {
        type: 'Point',
        coordinates: [0, 0]
      }
    });

    await delivery.save();

    res.status(201).json({ message: 'Delivery created', delivery });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get all deliveries
 */
exports.getDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.find()
      .populate('customerId')
      .populate('storeId')
      .populate('driverId');
    res.json(deliveries);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Get delivery by ID
 */
exports.getDeliveryById = async (req, res) => {
  try {
    const delivery = await Delivery.findById(req.params.id)
      .populate('customerId')
      .populate('storeId')
      .populate('driverId');
    if (!delivery) return res.status(404).json({ message: 'Delivery not found' });
    res.json(delivery);
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Update delivery status
 */
exports.updateDeliveryStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const delivery = await Delivery.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ message: 'Delivery status updated', delivery });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @desc Update driver location (live tracking)
 */
exports.updateDriverLocation = async (req, res) => {
  const { lng, lat } = req.body;
  try {
    const delivery = await Delivery.findByIdAndUpdate(
      req.params.id,
      {
        currentLocation: {
          type: 'Point',
          coordinates: [lng, lat]
        }
      },
      { new: true }
    );
    res.json({ message: 'Driver location updated', delivery });
  } catch (error) {
    syslog("[MAP Error]:->", error);
    res.status(500).json({ message: 'Server error' });
  }
};