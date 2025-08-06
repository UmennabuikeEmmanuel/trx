const { error } = require('console');

const dns = require('dns'),
      syslog = require('./sysLog').log;

const isMail = function(email){
      const emailRegexRFC = /^(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}|(?:\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-zA-Z-]*[a-zA-Z0-9]:.+)\]))$/;
      let valid = emailRegexRFC.test(email);
      return { valid, email }
}

const isHost = async function (email){
                 if(!email || !email.includes('@')) return null;
                 const domain = email.split('@')[1].toLowerCase();
                 try{
                    const mxRecord = await dns.resolveMx(domain);
                    if(!mxRecord || mxRecord.length === 0) return "No MX record found";
                    const sortMx = mxRecord.sort((a, b)=>a.priority - b.priority);
                    const primaryMx = sortedMx[0].exchange.toLowerCase();
                    if(primaryMx.includes('google.com')){
                        syslog(`provider [Google Mail] ${{'Google Mail':email}}`);
                        return {'Google':email}
                    }
                    else if(primaryMx.includes('outlook.com') || primaryMx.includes('office365.com') || primaryMx.includes('protect.outlook.com')){
                        syslog(`provider [Microsoft Mail] ${{'Microsoft Mail':email}}`);
                        return {'Microsoft':email}
                    }
                    else if(primaryMx.includes('zoho.com')){
                        syslog(`provider [Zoho Mail] ${{'ProtonMail':email}}`);
                        return {'Zoho':email}
                    }
                    else if(primaryMx.includes('protonMail.ch')){
                        syslog(`provider [Proton Mail] ${{'Proton':email}}`);
                        return {'Proton':email};
                    }
                    else {
                        syslog(`Unknown / Custom provider (${primaryMx})`);
                        return null;
                    }
                 }catch(e){
                      syslog(`Error fetching Mx records ${e.message}`);
            }
}

console.log(isMail('explotic.engineering@gmail.com'));