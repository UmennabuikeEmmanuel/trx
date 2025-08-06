const syslog = require('../utils/core')['syslog'];
const notFound = (req, res, next) => {
  const error = new Error(`Not Found: ${req.originalUrl}`);
  syslog(`[Not Found]: ${req.originalUrl}`, ' [statusCode: 400]');
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({ message: err.message });
    syslog(`[message]: ${err.message}`, ` [statusCode: ${statusCode}]`);
};

module.exports = { notFound, errorHandler };
