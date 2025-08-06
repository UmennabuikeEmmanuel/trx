const core = require('../utils/core');
const asyncHandler = core['install']('express-async-handler')['express-async-handler'];
const jwt = core['install']('jsonwebtoken')['jsonwebtoken'];
const syslog = require('../utils/core')['syslog'];
const User = require('../models/User');
require('../config/env').env;

const generateToken = (id) => jwt.sign({ id }, process.env.JWT, { expiresIn: '30d' });

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, code } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists){ 
    syslog('User already exists');
    throw new Error('User already exists');
}

let role;
if(code === process.env.CODE){
        role = 'admin';
}else if(code === process.env.SUPERCODE){
        role = 'superAdmin';
}else{
        role = 'user';
}

  const user = await User.create({ name, email, password, role });
  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && await user.matchPassword(password)) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });
  } else {
    res.status(401);
    syslog('Invalid credentials');
    throw new Error('Invalid credentials');
  }
});
