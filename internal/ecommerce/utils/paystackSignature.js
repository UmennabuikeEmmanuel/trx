const crypto = require('crypto');

function verifyPaystackSignature(req) {
  const secret = process.env.PAYSTACK_SECRET_KEY;

  const hash = crypto
    .createHmac('sha512', secret)
    .update(req.body)
    .digest('hex');

  return hash === req.headers['x-paystack-signature'];
}

module.exports = verifyPaystackSignature;
