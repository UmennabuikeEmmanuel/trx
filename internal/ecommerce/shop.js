const api = require('./utils/core')['route'];
const express = api['express'];

// const app = api['app'];
// const port = api['port'];
const httplog = require('./utils/core')['httplog'];
const cors = require('cors');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

require('./config/env').env;
require('./config/db');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(httplog());

// Routes
app.use(express.json()); // JSON parser afterwards
// app.use('/api/refunds', require('./routes/refundRoutes.js') );
app.use('/api/paystack/webhook', require('./routes/paymentRoutes')); // raw body handled here
app.use('/api/paystack', require('./routes/paymentRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/coupon', require('./routes/couponRoutes'));
app.use('/api/superAdmin', require('./routes/superAdminRoutes'));

// Error handlers
app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;
// port(PORT);
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
