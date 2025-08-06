const log = require('./sysLog').log;
try{
exports.core = {
    install: require('./installation').node_modules,
    syslog: require('./sysLog').log,
    route: require('./route'),
    run: require('./cmd').run,
    auth: require('./jsontoken'),
    db: require('./database').database,
    upload: require('./upload').upload,
    env: require('./environ').variables,
    sockets: require('./socket').engine,
    serve: require('./cluster'),
    httplog: require('./httpLogger').httplog,
    geocode: require('./geocode'),
    intel: require('./llm'),
    extractor: require('./scrapper').start
 }
}catch(e){
    log('[skyware]: core crashed with Error: ', e.message);
    throw new Error(e);
}
