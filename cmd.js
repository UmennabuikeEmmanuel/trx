const { spawn } = require('child_process');
const syslog = require('./sysLog').log;

exports.run = function (settings, ...args) {
   try{
    let string = args.filter(e=>typeof e === 'string');
    let _string  = string.slice(1);
    let controller = (typeof settings === 'object' && !Array.isArray(settings))?
    settings:{ 
      shell:true
    }

    let $ = spawn(string[0], _string, controller);
            $.stdout.on('data', (data)=>{syslog(`[signal out]: ${data}`)});
            $.stderr.on('data', (data)=>{syslog(`[signal data]: ${data}`)});
              $.on('error', (error)=>{syslog(`[signal error]: ${error}`)});
              $.on('close', (code)=>{syslog(`process exited with code: -> ${code}`)});
   }catch(e){
     syslog(`run[Error]: ${e}`);
   }
}