const {core} = require('../../../skyware.js');
const jwt = core['install']('jsonwebtoken')['jsonwebtoken'];
const Admin = require('../models/Admin.js');
const syslog = core['syslog'];

exports.protectAdmin = async (req, res, next) => {
  let token;
  try {
    if (req.cookies.token) {
      token = req.cookies.token;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.admin = await Admin.findById(decoded.id).select('-password');
      next();
    } else {
      res.status(401).json({ message: 'Not authorized, no token' });
    }
  } catch (error) {
    syslog("[MAP Error]: adminMiddleware -> ", error);
    res.status(401).json({ message: 'Not authorized' });
  }
};