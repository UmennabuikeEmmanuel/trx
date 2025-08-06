const mongoose = require('./installation').node_modules('mongoose').mongoose;
const { Sequelize, DataTypes } = require('./installation').node_modules('mysql2','sequelize').sequelize;
const syslog = require('./sysLog').log;

const odb = function (url) {
    try{
    let connection = mongoose.connect(url).then(DB => syslog(`[odb]: ${url.split('/').at(-1)} created successfully`)).catch(error => syslog(`DB Error: ${error} occurred`));
    return connection;
    }catch(e){
        syslog(`[odb] Error: -> ${e}`);
    }
}

function oschema(...arg) {
    try{
    let string_ = arg.filter(e=>typeof e === 'string');
    let object_ = arg.filter(e=>typeof e === 'object');
    const schema = new mongoose.Schema(object_[0]);
    // const _model_ = omodel(string_[0], schema).model;
    // const agent = new _model_(object_[1]);
    syslog(`[oschema] created successfully`);
    return schema;
    }catch(e){
        syslog(`[oschema] Error: ${e}`);
    }
}

 function omodel(...arg){
    try{
      let string_ = arg.filter(e=>typeof e === 'string')[0];
      let object_ = arg.filter(e=>typeof e === 'object')[0];
      const model = mongoose.model(string_, object_);
      syslog(`[omodel] created successfully`);
      return { model };
    }catch(e){
        syslog(`[omodel] Error: ${e}`);
    }
}

const sequelize = function (...arg) {
    try{
    let string = arg.filter(e => typeof e === 'string');
    const sequelize = new Sequelize(...string, {
        host: 'localhost',
        dialect:'mysql',
        logging: false
    });
    syslog(`[sequelize]: ${string[0]} created successfully`);
    sequelize.authenticate().then(() => {
        syslog('[sequelize]: Connection has been established successfully.');
    }).catch(err => {
        syslog('[sequelize]: Unable to connect to the database:', err);
    });
    sequelize.sync({alter: true});
    return { sequelize, DataTypes };
}catch(e){
    syslog(`[sequelize]: crashed with Error: ${e}`);
 }
}

const sqlModel = function (...arg) {
    try{
      let string = arg.filter(e => typeof e === 'string')[0];
      let object = arg.filter(e => typeof e === 'object');
      let agent = object[1].define(string, object[0]);
      if(agent) syslog('[sqlModel]: ', string, ' table created successfully');
      return {agent};
    }catch(e){
        syslog(`[sqlModel]: crashed with error ${e}`)
    }
}

exports.database = { mongoose, odb, oschema, sequelize, sqlModel };




