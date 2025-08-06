const { existsSync, appendFileSync, mkdirSync } = require('fs');
const { join } = require('path');
const calendar = new Date();
const format_date = (calendar.getFullYear().toString());
const _now = (calendar.getDate().toLocaleString());
const  month = calendar.getMonth();
const format_calendar = _now + ':' + (month + 1) + ':' + format_date + ' | ';
const time = calendar.getHours().toLocaleString() + ":" + calendar.getMinutes().toLocaleString();
const timeFrame = 'log:[ ' + format_calendar + time + " ]";

exports.log = function (...arg) {
    if(!existsSync(join(__dirname, 'log'))){
        mkdirSync(join(__dirname, 'log'), { recursive: true }, 755);
        appendFileSync(join(__dirname, 'log', 'syslog.log'), timeFrame +':-> '+ arg.join(' ') + "\r");
    }else appendFileSync(join(__dirname, 'log', 'syslog.log'), timeFrame +':-> '+ arg.join(' ') + "\r");
}


