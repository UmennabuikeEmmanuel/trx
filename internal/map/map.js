const { core } = require('../../skyware.js'),
      express = core['route'].express,
      customerRoutes = require('./routes/customerRoutes.js'),
      adminRoutes = require('./routes/adminRoutes.js'),
      storeRoutes = require('./routes/storeRoutes.js'),
      productRoutes = require('./routes/productRoutes.js'),
      deliveryRoutes = require('./routes/deliveryRoutes.js'),
      cookieParser = core['install']("cookie-parser")['cookie-parser'],
      { join } = require('path');
      require('./config/db.js');

core['env']('./.env');
const syslog = core['syslog'];
const httplog = core['httplog'];
const app = express();
      app.use(express.json({ limit: "10gb"}));
      app.use(express.urlencoded({extended: true, limit:"10gb"}));
      app.use(cookieParser());
      app.use(express.static(join(process.cwd(), "public")));
      app.set('view engine', 'ejs');
      app.use(httplog());

      app.use('/api/customers', customerRoutes);
      app.use('/api/admin', adminRoutes);
      app.use('/api/store', storeRoutes);
      app.use('/api/products', productRoutes);
      app.use('/api/deliveries', deliveryRoutes);
app.get('/', (req, res)=>{
    res.send('API is running...');
});
const port = process.env.PORT || 4500;
app.listen(port, ()=>{
   syslog('[Map] is running on port: ', port);
})