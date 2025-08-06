const jwt = require('./installation').node_modules('jsonwebtoken').jsonwebtoken,
      { existsSync, readFileSync, appendFileSync } = require('fs'),
      { join } = require('path');
      syslog = require('./sysLog').log;

exports.sigToken = function(...args){
    try{
    let tokenObject = args.filter(e=>typeof e === 'object');
    if(!existsSync(join(__dirname, 'sign.key'))) appendFileSync(join(__dirname, 'sign.key'), 'skyware');
    let key = readFileSync(join(__dirname, 'sign.key'), 'utf8');
    const token = jwt.sign(tokenObject[0], key, tokenObject[1]);
    if(token) syslog(`sigToken generated -> [token]`);
    return { token };
    }catch(e){
        syslog(`sigToken Error: ${e}`);
    }
}

exports.authToken = function(req, res, next){
    try{
    if(!existsSync(join(__dirname, 'sign.key'))) appendFileSync(join(__dirname, 'sign.key'), 'skyware');
    const authHeader = req.headers['authorization'];
    const token = (authHeader && authHeader.split(' ')[1]) || '';
    if (!token){
      syslog(`authToken Error: No token provided`);
      return res.status(401).json({message: 'No token provided'});
    }
    let key = readFileSync(join(__dirname, 'sign.key'), 'utf8');
    jwt.verify(token, key, (err, decode)=>{
        if(err){
             syslog(`authToken Error: Invalid or expired token`);
             return res.status(403).json({message: "Invalid or expired token"});
        }
        req.user = decode;
        next();
    });
  }catch(e){
    syslog(`authToken Error: ${e}`);
  }
}