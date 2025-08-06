const cluster = require('cluster');
const os = require('os');
const fs = require('fs');
const path = require('path');
const sysLog = require('./sysLog').log;


const _cpu = os.cpus().length;
const workers = [];
const callbacks = {};
const res = {};

let roundRobinIndex = 0;
const service = function (arg = { exec: 'task.js'}) {

  cluster.setupMaster();

  for (let i = 1; i < _cpu; i++) {
    const worker = cluster.fork();

    worker.on('message', (message) => {
      const { taskId, result } = message;
      if (callbacks[taskId]) {
          res[taskId] = result;
          callbacks[taskId](result);
          delete callbacks[taskId];
          sysLog('[service]: responded -> ', result);
      }
    });
    workers.push(worker);
  }
};

const driver = function (type, data) {
  return new Promise((resolve, reject) => {
    const taskId = Math.random().toString(32).slice(2);
    callbacks[taskId] = resolve;

    if (workers.length === 0) {
      const err = new Error('No worker available to dispatch task');
      sysLog(err.message);
      reject(err);
    } else {
      const worker = workers[roundRobinIndex % workers.length];
      roundRobinIndex++;
      worker.send({ taskId, task: { type, data } });
    }
  });
};

module.exports = { service, driver };
