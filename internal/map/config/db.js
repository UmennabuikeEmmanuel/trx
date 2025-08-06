const { core } = require('../../../skyware'),
      db = core['db'].odb(process.env.MAP_URI);
      module.exports = db;
    