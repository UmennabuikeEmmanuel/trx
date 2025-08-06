const morgan = require('./installation').node_modules('morgan').morgan;
const { join } = require('path'),
       syslog = require('./sysLog').log,
      { createWriteStream } = require('fs');
// const env = require('./environ').variables('./.env', {NODE_ENV:'production'});
exports.httplog = function (arg = join(__dirname, 'log', 'syslog.log')){
      const streams = createWriteStream(arg, { flags: 'a' });
      syslog('[httplogger] -> streaming -> [syslog]');
      return morgan('combined', { stream: streams });
}