const { core } = require('../../../skyware.js');
const jwt = core['install']('jsonwebtoken')['jsonwebtoken'];
const Customer = require('../models/Customer.js');
const bcrypt = core['install']('bcryptjs').bcryptjs;
const axios = core['install']('axios')['axios'];
const syslog = core['syslog'];
const geocode = core['geocode'].geoSetCoords;
core['env']('./.env');

 /*
  *
  * @desc Register new customer
  */
 exports.registerCustomer = async (req, res) => {
   let { name, email, password, phone, address} = req.body;

   try {
     const existing = await Customer.findOne({ email });
     if (existing) {
       return res.status(400).json({ message: 'Email already exists' });
     }

     // hash
     const hashed = await bcrypt.hash(password, 10);
     // geocode address
     let coordinates = [0,0]; // this where i stopped tonight.
    if (address) {
       coordinates = await geocode(process.env.GOOGLE_API_KEY, address);
    }

    const customer = new Customer({
      name,
      email,
      password: hashed,
      phone,
      address,
      coordinates: {
        type: 'Point',
        coordinates
      }
    });

    await customer.save();

     // JWT
    const token = jwt.sign({ id: customer._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

     res
       .cookie('token', token, { httpOnly: true })
       .status(201)
       .json({ message: 'Registered successfully', customer });
   } catch (error) {
     syslog('[Map Error]:->', error);
     res.status(500).json({ message: 'Server error' });
   }
 };

 /**
  * @desc Login customer
  */
 exports.loginCustomer = async (req, res) => {
   const { email, password } = req.body;
   try {
     const customer = await Customer.findOne({ email });
     if (!customer) return res.status(404).json({ message: 'User not found' });

     const match = await bcrypt.compare(password, customer.password);
     if (!match) return res.status(401).json({ message: 'Invalid credentials' });

     const token = jwt.sign({ id: customer._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

     res
       .cookie('token', token, { httpOnly: true })
       .json({ message: 'Logged in successfully', customer });
   } catch (error) {
     syslog('[Map Error]:->', error);
     res.status(500).json({ message: 'Server error' });
   }
 };

 /**
  * @desc Get customer profile
  */
 exports.getProfile = async (req, res) => {
   try {
     const customer = await Customer.findById(req.user.id);
     res.json(customer);
   } catch (error) {
     syslog('[Map Error]:->', error);
     res.status(500).json({ message: 'Server error' });
   }
 };

 /**
  * @desc Update customer address
  */
 exports.updateAddress = async (req, res) => {
   const { address } = req.body;
   try {
     let coordinates = [0,0];
     if (address) {
      coordinates = await geocode(process.env.GOOGLE_API_KEY, address);
    }

    const customer = await Customer.findByIdAndUpdate(
      req.user.id,
      {
        address,
        coordinates: { type: 'Point', coordinates }
      },
      { new: true }
    );

    res.json({ message: 'Address updated', customer });
  } catch (error) {
    syslog('[Map Error]:->', error);
    res.status(500).json({ message: 'Server error' });
  }
};