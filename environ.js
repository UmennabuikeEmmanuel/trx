const env = require('./installation').node_modules('dotenv').dotenv,
      syslog = require('./sysLog').log,
      { writeFileSync, readFileSync, existsSync } = require('fs'),
      { join } = require('path');
      
exports.variables = function(...args){
    try{
    let path = args.filter(e=>typeof e === 'string')[0];
    let object = args.filter(e=>typeof e === 'object')[0];
    if(!existsSync(join(__dirname, path))) writeFileSync(join(__dirname, path), '');
    let keyValue = object ? readFileSync(join(__dirname, path), 'utf8'): '';
    let array1 = object ? [...keyValue.split('=')].join(' ').trim():'';
    let array2 = object ? [...array1.split('\n')] : '';
    let array3 = object ? []:'';
    if(object)
    for(o in object){
        if(object.hasOwnProperty(o)){
            array3.push(`${o} ${object[o]}`);
        }
    }
syslog(`Dotenv initialized successfully`);
object ? writeFileSync(join(__dirname, path), [...new Set(array2.concat(array3))].map(e=>{return e.replace(" ", '=') + "\n"}).join('').trim()):null;
let Path = path ? env.config({ path:join(__dirname, path) }): env.config();
return Path;
    }catch(e){
        syslog(`Dotenv Error: ${e.message}`);
    }
}
