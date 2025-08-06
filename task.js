 const { join } = require('path');
 const taskMap = require('./json/task.js');
 
process.on('message', (msg)=>{
    const {taskId, task} = msg;
    const {type, data} = task;
    if(taskMap[type]){
      const result = taskMap[type](data);
      process.send({taskId, result});
    }else{
      process.send({taskId, result:`Unknown task: ${type}`});
    }
 })