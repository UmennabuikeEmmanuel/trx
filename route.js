const install = require('./installation'),
      entrypoint = '/skyware/api/v1',
      express = install.node_modules('express').express,
      syslog = require('./sysLog').log,
      httplog = require('./httpLogger').httplog;
      app = express(),
      {  join } = require('path'),
      router = express.Router();
      app.use(httplog(join(__dirname, 'log', 'syslog.log')));
      app.use(express.json({limit:'10gb'}));
      app.use(express.urlencoded({ extended:true, limit: "10gb" }));
      app.use(`${entrypoint}`, router);

      const route = function (...arg){
        try{
          const [method, url, ...handlers] = arg;
          if(typeof method !== 'string' || typeof url !== 'string'){
            syslog(`Route Error: Method and URL must be strings`);
            return;
          }
          switch(method.toLowerCase()){
            case 'get':
              router.get(url, ...handlers);
              syslog(`Route: GET ${url} registered`);
              break;
            case 'post':
              router.post(url, ...handlers);
              syslog(`Route: POST ${url} registered`);
              break;
            case 'put':
              router.put(url, ...handlers);
              syslog(`Route: PUT ${url} registered`);
              break;
            case 'delete':
              router.delete(url, ...handlers);
              syslog(`Route: DELETE ${url} registered`);
              break;
            case 'patch':
              router.patch(url, ...handlers);
              syslog(`Route: PATCH ${url} registered`);
              break;
            default:
              syslog(`Route Error: Invalid method ${method}`);
          }
        }catch(e){
            syslog(`Route Error: ${e}`);
        }
      }
      
      const port = function(arg = 3000){
          app.listen(arg, (err)=>{
              !err ? syslog(`App is live on port: http://localhost:${arg}`):syslog(`Error: ${err.message}, App failed on port: http://localhost:${arg}`);
              !err ? console.log(`App is live on port: http://localhost:${arg}`):console.error(`Error: ${err.message}, App failed on port: http://localhost:${arg}`);
          });
     }

     module.exports = {express, app, route, port};
