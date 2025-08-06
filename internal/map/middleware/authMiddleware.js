const {core} = require('../../../skyware.js');
const jwt = core['install']('jsonwebtoken')['jsonwebtoken'];
const syslog = core['syslog'];
const Customer = require('../models/Customer.js');

exports.protectCustomer = async (req, res, next) => {
  let token;
  try {
    if (req.cookies.token) {
      token = req.cookies.token;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await Customer.findById(decoded.id).select('-password');
      next();
    } else {
      res.status(401).json({ message: 'Not authorized, no token' });
    }
  } catch (error) {
    syslog("[MAP Error]: authMiddleware -> ", error);
    res.status(401).json({ message: 'Not authorized' });
  }
};