const core = require('../utils/core'),
      syslog = core['syslog'],
      redis = core['install']('redis')['redis'],
      client = redis.createClient({
        url: process.env.REDIS_URL
});
client.on('error', (err) => {
  syslog('Redis Client Error', err);
});
client.on('connect', () => {
  syslog('Redis client connected');
});
client.on('ready', () => {
  syslog('Redis client is ready');
});
client.on('end', () => {
  syslog('Redis client disconnected');
});
client.connect().catch(err => {
  syslog('Error connecting to Redis:', err);
});
module.exports = client;
