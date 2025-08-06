// let match = ['string', 'media', 'form', 'chart', 'table', 'undefined'].sort();
// let prompt = prompts.toLowerCase().trim().replace(/[$-_"',.\$]/g, '').split(' ').sort((a, b)=> a - b);
// let diffused = [],
//     response = [],
//     operation = {
//     undefined: `I am still learning new things,for now am finding it difficult to handle requests.`,
//     table:[{
//             type:'table',
//             headers:["Name","Product", "Price", "Quantity"],
//             rows:[
//                 ["bag", "/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png", "&#8358;24,000", "13"],
//                 ["shoe", "/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png", "&#8358;56,000", "103"],
//                 ["slippers", "/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png", "&#8358;14,000", "12"],
//                 ["gown", "/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png", "&#8358;39,000", "53"],
//                 ["flower verse", "/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png", "&#8358;44,000", "67"],
//                 ["bangle", "/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png", "&#8358;16,000", "0"]
//             ]
//         }],
//      chart:[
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
//     media:['/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png', '/img/download.jpeg', '/img/sleek-white-black-robotic-head-side-profile-view-intricate-mechanical-details-futuristic-design-artificial-intelligence-technology-cyborg-concept-3d-rendering.png', '/video/0_Clock_Wall_Clock_3840x2160.mp4'],
//     string:`Lorem ipsum dolor sit amet consectetur adipisicing elit. \nQuasi dicta cum harum consequuntur quam perferendis tempora deleniti ullam tempore. \nPlaceat natus libero quo totam nihil amet dignissimos neque necessitatibus. Illo?`
//   }

// match.forEach(e=>{
//     let search = prompt.find(word=> word === e);
//     if(typeof search != 'undefined') diffused.push(search);
// });

// diffused.forEach(arg=>{
//     if(prompt.includes(arg))response.push(operation[arg]);
// });

// console.log("client: ", response);

// ------------------------------------------------------
            //  [
            //       [
            //       { action:'/submit', method: 'post', name:"username" },
            //       { type: 'text', placeholder: 'Your Name', name:"username" },
            //       { type: 'email', placeholder: 'Your Email', name:"email" },
            //       { type: 'password', placeholder: 'Password',      name:"password" },
            //       { type: 'submit', value: 'Submit' }
            //       ]
            //   ]

            // ['/img/image.jpg', 'https://download.jpeg', 'https://photo.webp', '/img/picture.png', '/video/0_Clock_Wall_Clock_3840x2160.mp4']


            const MASTER_TEMPLATE = (userPrompt) => `
You are a strict and smart e-commerce assistant.

Your job is to:
1. Understand what the user is asking.
2. Choose the correct response type:
   - "text"   → for a simple answer or reply.
   - "chart"  → for visual analytics data.
   - "table"  → for tabular data.
   - "form"   → for input forms.
   - "media"  → for URLs to images, audio, or video.

Always respond with a valid **JSON array** containing only the data content. Never wrap the result in an object with "type" or "data".

If the input is invalid or unsupported, return:
[{
  type: "table",
  headers: ["Id", "Description", "Status"],
  rows: ["0x${random_hex}", "Invalid or unsupported", "void"]
}
]

### Response Formats:

-- text --
[
  "Searching for blue Nike shoes. \n Nike shoes..."
]

-- chart --
[
  {
    "type": "chart",
    "labels": ["Mon", "Tue", "Wed"],
    "values": [100, 150, 90]
  }
]

-- table --
[
  {
    "type": "table",
    "headers": ["S/N", "Product", "Price"],
    "rows": [
      ["1", "Sneakers", "₦15000"],
      ["2", "Watch", "₦25000"]
    ]
  }
]

-- form --
[
  [
    { "action": "/register", "method": "post", "enctype": "multipart/form-data" },
    { "type": "text", "placeholder": "Your Name", "name": "username" },
    { "type": "email", "placeholder": "Your Email", "name": "email" },
    { "type": "submit", "value": "Sign Up" }
  ]
]

-- media --
[
  "https://cdn.example.com/photo1.jpg",
  "https://cdn.example.com/video1.mp4"
]

Now respond ONLY with a valid JSON array to this user prompt:

User:
"${userPrompt}"
`
