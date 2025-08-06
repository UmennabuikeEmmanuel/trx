const { join } = require('path'), 
      { existsSync } = require('fs'),
      { spawn } = require('child_process'),
      log = require('./sysLog').log;
      

exports.node_modules = (...arg)=>{
   try{
                  const _MODULE_ = [...arg].map(e=>{
                  if(existsSync(join(__dirname, 'node_modules', e))){
                        return Object.assign({}, {[e]:require(e.trim())});
                  }else{
                        let i = spawn('npm', ['i', e], {shell: true});
                        log('installing', e + '...');   
                        i.on('error', error=>log('Installation Error: ', error));
                        i.on('close', code=>log('Installation process exited with code: ', code));
                        i.stderr.on('data', data=>log('Installation data ->', data.toString()));
                        i.stdout.on('data', data=>log('Installation data ->', `installed ${e} successfully`, data.toString()));
                     }
                  }), moduleSet = Object();
                  for(let i in _MODULE_){
                     if(_MODULE_.hasOwnProperty(i)){
                        Object.assign(moduleSet, _MODULE_[i]);
                     }
                  }
                  return moduleSet;
               }catch(e){
                  log(`installation crashed with Error: ${e}`);
      }
}
