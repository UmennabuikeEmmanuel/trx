const connectDB = require('../utils/core')['db'].odb(process.env.MONGO_URI);
module.exports = connectDB;
