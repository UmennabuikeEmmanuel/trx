const core = require('../utils/core');
const jwt = core['install']('jsonwebtoken')['jsonwebtoken'];
const User = require('../models/User');
require('../config/env').env;

const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const admin = (req, res, next) => {
  if (req.user?.role === 'admin') next();
  else res.status(403).json({ message: 'Admins only' });
};

const superAdmin = (req, res, next) => {
  if (req.user?.role === 'superAdmin') next();
  else res.status(403).json({ message: 'superAdmin only' });
};
module.exports = { protect, admin, superAdmin };
