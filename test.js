const { core } = require('./skyware');
const {app, route, port} = core['route'];
const sysLog = core['syslog'];
const exe = core['run'];
const serve = core['serve'];
const { join } = require('path');
const main = serve['service'];
const dispatch = serve['driver'];
// main();
// dispatch('add', [200, 300]).then(e=>console.log(e));

// const socket = core['sockets'];
// socket.transmit({ port: 8000 });

// const client = socket.recieve({ username: 'umeh', url: 'ws://localhost:8000' });
// client.connect(()=>{
       // client.privateMessage('mike', 'hello mike');
// });

// const env = core['env']('/.env', {
//    PORT:3500,
//    JWT:'skyware',
// });

// console.log(process.env.PORT);

// const upload = core['upload']('photos/', {
//    limits:{
//       fileSize: 2 * 1024 * 1024
//    }, 
//    fileFilter:(req, file, cb)=>{
//       if(file.mimetype === 'image/png'){
//          cb(null, true);
//       }else{
//          cb(sysLog(` ${file.mimetype} are not allowed`), false);
//       }
//    }
// });

//  route('get', '/new', core['auth'].authToken, (req, res, next)=>{
//     res.send('Hello New World');
//  });

//  route('post', '/upload', upload.single('myfile'), (req, res, next)=>{
//    //  const token = core['auth'].sigToken(req.body, {expiresIn:'1h'});
//    //  res.send(token);
//    if(!req.file) return res.status(400).send('No file uploaded');
//    res.send({filename: req.file.filename});
//  });

// route('get', '/', (req, res, next)=>{
//     res.sendFile(join(__dirname, 'test.html'));
//  });

// port(3500);

// //  exe('npm', 'init', '-y');

// const db = core['db'].sequelize('atlas', 'root', '');
// const dbuser = core['db'].sqlModel('User',{
//     username: db.DataTypes.STRING,
//     email: db.DataTypes.STRING
// }, db.sequelize).agent;

// dbuser.create({
//     username: "John Doe",
//     email: "explotic.engineering@gmail.com"
// });


//{/* <script async src="https://cse.google.com/cse.js?cx=6129bf8668ffe4406">
//</script>
//<div class="gcse-search"></div>
//id:6129bf8668ffe4406
//url: https://cse.google.com/cse?cx=6129bf8668ffe4406 */}

// let match = ['a', 'table', 'c', 'd', 'string', 'chart'];
// let prompt = ['string', 'chart', 'table'];
// let diffused = [],
//     response = [],
//     operation = {
//     undefined: `I am still learning new things, for now am finding it difficult to handle requests.`,
//     table:[{
//             type:'table',
//             headers:["Name","Product", "Price", "Quantity"],
//             rows:[
//                 ["bag", "img/download.jpeg", "&#8358;24,000", "13"],
//                 ["shoe", "img/download.jpeg", "&#8358;56,000", "103"],
//                 ["slippers", "img/download.jpeg", "&#8358;14,000", "12"],
//                 ["gown", "img/download.jpeg", "&#8358;39,000", "53"],
//                 ["flower verse", "img/download.jpeg", "&#8358;44,000", "67"],
//                 ["bangle", "img/download.jpeg", "&#8358;16,000", "0"]
//             ]
//         }],
//     chart:[
//             {
//             type: 'chart',
//             labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
//             values:[0, 19, 15, 22, 17, 25, 30],
//             scale: {
//                 x: { 
//                 grid: { drawOnChartArea:false },
//                 border: {
//                     color: '#444'
//                 }
//                 },
//                 y: { 
//                 beginAtZero: true, 
//                 ticks:{ stepSize:5 },
//                 border: {
//                     color: '#444'
//                 },
//                 grid:{
//                     drawOnChartArea:false
//                 }
//                 },
//                 }
//             }
//         ],
//     form: [
//                 [
//                 { type: 'text', placeholder: 'Your Name', name:"username" },
//                 { type: 'email', placeholder: 'Your Email', name:"email" },
//                 { type: 'password', placeholder: 'Password',      name:"password" },
//                 { type: 'submit', value: 'Submit' }
//                 ]
//             ],
//     media:()=>['/img/download.jpeg', '/img/download.jpeg'],
//     string:`Lorem ipsum dolor sit amet consectetur adipisicing elit. \nQuasi dicta cum harum consequuntur quam perferendis tempora deleniti ullam tempore. \nPlaceat natus libero quo totam nihil amet dignissimos neque necessitatibus. Illo?`
// }

// match.forEach(e=>{
//     let search = prompt.find(word=> word === e);
//     if(typeof search != 'undefined') diffused.push(search);
// });

// diffused.forEach(arg=>{
//     if(prompt.includes(arg)) response.push(operation[arg]);
// });

// console.log(response)

// (async () => {
//   const { pipeline } = await import('@xenova/transformers');

//   // Basic intent classification (replace with better logic or model)
//   function detectIntent(text) {
//     const lowered = text.toLowerCase();
  
//     if (lowered.includes("register")) return "user.registration";
//     if (lowered.includes("sign in")) return "user.login";
//     if (lowered.includes("sign out") || lowered.includes("logout")) return "user.logout";
//     if (lowered.includes("show") || lowered.includes("search")) return "product.search";
  
//     return "unknown";
//   }
  
//   // Main function
//   async function analyze(text) {
//     const ner = await pipeline('ner', 'Xenova/bert-base-NER');
//     const result = await ner(text, { aggregation_strategy: 'simple' });
  
//     const entities = result.map(r => ({
//       type: r.entity_group, // Can map this to your own types
//       value: r.word
//     }));
  
//     const intent = detectIntent(text);
  
//     const output = {
//       intent: intent,
//       entities: ((entities)=>{
//         function mergeSubwords(entities) {
//           let result = [];
//           for (let i = 0; i < entities.length; i++) {
//             let value = entities[i].value;
//             if (value.startsWith('##') && result.length > 0) {
//               // Merge with previous
//               result[result.length - 1] += value.replace('##', '');
//             } else {
//               result.push(value);
//             }
//           }
//           return result;
//         }
//       })(entities)
//     };
  
//     console.log(JSON.stringify(output, null, 2));
//   }
  
//   // Example input
//   analyze("Show me blue Nike and Gucci sneakers under 30000");
//   })();
// const a = [1, 2, 3, 4];
// console.log(a);
// a.length = 0;
// console.log(a);




