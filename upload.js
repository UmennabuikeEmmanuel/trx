const multer = require("./installation").node_modules("multer").multer,
      sysLog = require('./sysLog').log,
      { existsSync, mkdirSync } = require('fs'),
      { join } = require('path'),
      date = new Date();

exports.upload = function(...args) {

    let path = args.filter(e=>typeof e === 'string')[0];
    let object = args.filter(e=>typeof e === 'object')[0] || {
        limits: {
            fileSize: 100 * 1024 *1024
        },
        fileFilter:(req, file, cb)=>{
      if(file.mimetype === 'image/png' || file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg' || file.mimetype === 'image/gif'){
         cb(null, true);
      }else{
         cb(sysLog(`${file.mimetype} are not allowed`), false);
      }
   }
    };

    try{
        if(!existsSync(join(__dirname, path))) mkdirSync(join(__dirname, path), { recursive: true }, 755);
        let storage = multer.diskStorage({
            destination:(req, file, cb)=>cb(null, path),
            filename:(req, file, cb)=>cb(null, "skw_"+date.getDate().toLocaleString()+"_"+date.getMonth().toLocaleString()+"_"+date.getFullYear().toString()+"_"+ file.originalname)
        });

        let upload = multer({ storage, ...object });
        sysLog(`upload engine initiated successfully.`);
        return upload;
    }catch(e){
        sysLog(`upload engine failed with Error: ${e}`);
    }
}


