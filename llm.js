const axios = require('axios');
const Joi = require('joi');
const scrapper = require('./scrapper').start;

async function Intent_Entity(sentence, API_KEY) {

  const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

  // ===== Joi Schema =====
  const schema = Joi.object({
    intent: Joi.string().required(),
    entities: Joi.array().items(
      Joi.object({
        text: Joi.string().required(),
        type: Joi.string().required()
      })
    ).required()
  });

const promptText = `
You are an NLP assistant.

Extract the intent and entities from the sentence below.

Sentence:
"${sentence}"

Return only JSON in this format:
{
  "intent": "short_intent_name",
  "entities": [
    { "text": "value", "type": "type" }
  ]
}
Examples:
You are an e-commerce assistance that understands and focus on user intent and extracts relevant entities.
                        For each input, respond ONLY with JSON:
                        {
                        "intent":"<intent.name>",
                        "entities":[
                        // For product searches, entities are groups:
                             [
                               {"type":"brand", "value": "Nike"}
                               {"type":"color", "value": "blue"}
                             ],
                             ...
                        // For registration or other intents, entities are flat:
                             {"type":"name", "value": "john"}
                             ...
                          ]
                        }

                        Examples:

                        User: "Show me blue Nike sneakers under 30,000"
                        {
                        "intent":"product.search"
                        "entities":[
                               {"type":"brand", "value": "Nike"}
                               {"type":"color", "value": "blue"}
                               {"type":"price", "value":"₦30000"}
                               {"type":"category", "value":"sneakers"}
                        ]
                    }

                     User: "I want to register with email john@example.com"

                        {
                        "intent":"user.registration"
                        "entities":[
                               {"type":"first name", "value": "john"}
                               {"type":"last name", "value": "doe"}
                               {"type":"email", "value": "john@example.com"}
                               {"type":"password", "value": "pass123_word"}
                               {"type":"phone", "value": "+2348065595437"}
                               {"type":"address", "value": "silicon valley, 1234 ave"}
                        ]
                    }

                     User: "sign in to my account"

                        {
                        "intent":"user.login"
                        "entities":[
                               {"type":"email", "value": "john@example.com"}
                               {"type":"password", "value": "pass123_word"}
                        ]
                    }

                     User: "sign me out"

                        {
                        "intent":"user.logout"
                        "entities":[
                               {"type":"first name", "value": "john"}
                               {"type":"last name", "value": "doe"}
                               {"type":"email", "value": "john@example.com"}
                               {"type":"phone", "value": "+2348065595437"}
                        ]
                    }

  `.trim();

  try {
    const res = await axios.post(GEMINI_API_URL, {
      contents: [
        {
          role: 'user',
          parts: [{ text: promptText }]
        }
      ]
    });

    let raw = res.data.candidates[0].content.parts[0].text.trim();
    raw = raw.replace(/^```json|```$/g, '').trim();

    const parsed = JSON.parse(raw);

    const { error } = schema.validate(parsed);
    if (error) {
      console.error("Validation failed:", error.details);
      return null;
    }

    console.log("Intent & Entities:");
    console.log(JSON.stringify(parsed, null, 2));
    return parsed;

  } catch (err) {
    console.error("Gemini API error:", err.response?.data || err.message);
    return null;
  }
}
async function converse(prompt, API_KEY) {
  try {
    let template = `
You are a smart ecommerce assistant, and your name is Truware: Your aim is to guide and understand what users need, remove all "**" and "*".

User:
"${prompt}"`;

    const { GoogleGenerativeAI } = await import("@google/generative-ai");

    const genAI = new GoogleGenerativeAI(API_KEY);

    // Get the model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Generate content
    const result = await model.generateContent(template);
    const response = result.response;
    const text = response.text().replace(/```(?:json)?\s*/g, "").replace(/```$/, "").trim();

    return {
      success: true,
      response: text,
    };
  } catch (err) {
    return {
      success: false,
      error: `[Gemini Error]: ${err.message}`,
    };
  }
}
async function datalist(prompt, API_KEY) {
try {

    let template = `
    You are a strict smart ecommerce assistant: Your aim is to understand users and only anwser in JSON, remove all "**" and "*".
    Below are templates, not your actual response.
    Example1: 
    [{
      type: 'table',
      headers: ["S/N", "Product Name", "Photo", "Price", "Buy"],
      rows: [
        ["1", "Nike Sneakers", "https://example.com/nike.jpg", "₦100", "<input type='button' class='buy' value='Buy' />"],
        ["2", "Adidas Hoodie", "https://example.com/adidas.jpg", "₦80", "<input type='button' class='buy' value='Buy' />"],
        ["3", "Puma Cap", "https://example.com/puma.jpg", "₦25", "<input type='button' class='buy' value='Buy' />"]
      ]
}]
 
 If error, don't respond.

 VERY IMPORTANT:
- Only return valid JSON (no markdown, no extra explanations).
- No ** or * or backticks.
- Use square brackets for 'response', not objects unless specified.

Now analyze the user query below and respond with the final JSON structure (Step 3 only):
  
  User:
  "${prompt}"`;

    const { GoogleGenerativeAI } = await import("@google/generative-ai");

    const genAI = new GoogleGenerativeAI(API_KEY);

    // Get the model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Generate content
    const result = await model.generateContent(template);
    const response = result.response;
    const text = response.text().replace(/```(?:json)?\s*/g, '')
    .replace(/```$/, '').trim();
    let parsed = JSON.parse(text);
    return {
      success: true,
      response: parsed
    };
  } catch (err) {
    return {
      success: false,
      error: `[Gemini Error]: ${err.message}`,
    };
  }
}
async function form_data(prompt, API_KEY) {
  try {
  
      let template = `
      You are a strict smart ecommerce assistant: Your aim is to understand users and only anwser in JSON, remove all "**" and "*".
      Below are templates, not your actual response.
      Example1: 
          [
            [
            { action:'/submit', method: 'post', enctype:"multipart/form-data" },
            { type: 'text', placeholder: 'Your Name', name:"username" },
            { type: 'email', placeholder: 'Your Email', name:"email" },
            { type: 'text', placeholder: 'address', name:"address" },
            { type: 'password', placeholder: 'Password', name:"password" },
             ...
            { type: 'submit', value: 'Sign up' }
          ]
       ]
  
      Example2:
          [
            [
            { action:'/payment', method: 'post', enctype:"multipart/form-data" },
            { type: 'text', placeholder: 'Your Name', name:"full_name" },
            { type: 'email', placeholder: 'Your Email', name:"email" },
            { type: 'password', placeholder: 'Password', name:"password" },
            { type: 'text', placeholder: ' Bank Name', name:"bank_name" },
            { type: 'text', placeholder: ' Bank account number', name:"bank_account" },
            { type: 'text', placeholder: ' BVN', name:"bvn" },
             ...
            { type: 'submit', value: 'Pay Now' }
          ]
       ]
   
   If error,  don't respond.
   

  
   VERY IMPORTANT:
  - Only return valid JSON (no markdown, no extra explanations).
  - No ** or * or backticks.
  - Use square brackets for 'response', not objects unless specified.
  
  Now analyze the user query below and respond with the final JSON structure (Step 3 only):
    
    User:
    "${prompt}"`;
  
      const { GoogleGenerativeAI } = await import("@google/generative-ai");
  
      const genAI = new GoogleGenerativeAI(API_KEY);
  
      // Get the model
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  
      // Generate content
      const result = await model.generateContent(template);
      const response = result.response;
      const text = response.text().replace(/```(?:json)?\s*/g, '')
      .replace(/```$/, '').trim();
      let parsed = JSON.parse(text);
      return {
        success: true,
        response: parsed
      };
    } catch (err) {
      return {
        success: false,
        error: `[Gemini Error]: ${err.message}`,
      };
    }
  }
  async function media_data(prompt, API_KEY) {
    try {
    
        let template = `
        You are a strict smart ecommerce assistant: Your aim is to understand users and only anwser in JSON, remove all "**" and "*".
        Below are templates, not your actual response.
        Example1: 
        ['https://download.jpeg', 'https://photo.webp', 'https://0_Clock_Wall_Clock_3840x2160.mp4']
    
        Example2:
        ['https://image.png', 'https://photo.webp', 'https://youtube.mp4']
     
     If error,  do not give response.
    
     VERY IMPORTANT:
    - use valid image URLs.
    - Only return valid JSON (no markdown, no extra explanations).
    - No ** or * or backticks.
    - Use square brackets for 'response', not objects unless specified.
    
    Now analyze the user query below and respond with the final JSON structure (Step 3 only):
      
      User:
      "${prompt}"`;
    
        const { GoogleGenerativeAI } = await import("@google/generative-ai");
    
        const genAI = new GoogleGenerativeAI(API_KEY);
    
        // Get the model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
        // Generate content
        const result = await model.generateContent(template);
        const response = result.response;
        const text = response.text().replace(/```(?:json)?\s*/g, '')
        .replace(/```$/, '').trim();
        let parsed = JSON.parse(text);
        return {
          success: true,
          response: parsed
        };
      } catch (err) {
        return {
          success: false,
          error: `[Gemini Error]: ${err.message}`,
        };
      }
    }
    async function line_chart(prompt, API_KEY) {
      try {
      
          let template = `
You are a strict and smart e-commerce data analyst. Your goal is to understand user queries and respond only with a valid JSON array that represents a line chart.

Use the format below and remove all "**", "*", and any markdown formatting. Only return Step 3: the final JSON output.

Example 1:
[
  {
    type: "chart",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [0, 19, 15, 22, 17, 25, 30]
  }
]

Example 2:
[
  {
    type: "chart",
    labels: ["home appliance", "cook ware", "clothing", "grocery", "gadgets", "phone accessories", "baby wears"],
    values: [45000, 250, 1005, 22, 17, 25, 9000]
  }
]

If the prompt is invalid or cannot be converted into this chart structure, return nothing at all.

Now analyze the user query below and respond only with the JSON chart output:

User:
"${prompt}"`;
      
          const { GoogleGenerativeAI } = await import("@google/generative-ai");
      
          const genAI = new GoogleGenerativeAI(API_KEY);
      
          // Get the model
          const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
          // Generate content
          const result = await model.generateContent(template);
          const response = result.response;
          const text = response.text().replace(/```(?:json)?\s*/g, '')
          .replace(/```$/, '').trim();
          let parsed = JSON.parse(text);
          return {
            success: true,
            response: parsed
          };
        } catch (err) {
          return {
            success: false,
            error: `[Gemini Error]: ${err.message}`,
          };
        }
      }

      async function pipeline(prompt = { text, table, form, media, line_chart }, API_KEY) {
        try {
        
            let template = `
You are an intelligent ecommerce central processor, you are the ecommerce platform and your name is Truware: Your aim is to understand, organize and fine tune responses channelled to you from other language models. Remove all "**" and "*".

Strictly follow the format below:
[
"Short summary",
[ ...Table content as an array... ],
[ ...Form content as an array... ],
[ ...Media (if any)... ],
[ ...Chart data (if any)... ]
]

DO NOT wrap in backticks or code block. No explanations. Just output the array directly.
ENSURE you add more details and humor to text responses.
Avoid always using the word e-commerce, you can use other better unofficial word.
RESPONSES should be personalized using words like, "our products", "my", "our market" etc.


Text: 
${prompt[0]}
Table: 
${prompt[1]}
Form: 
${prompt[2]}
Media:
${prompt[2]}
Line Chart:
${prompt[4]}

Now return only the final formatted array.
User:
"${prompt}"
`;
        
            const { GoogleGenerativeAI } = await import("@google/generative-ai");
        
            const genAI = new GoogleGenerativeAI(API_KEY);
        
            // Get the model
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        
            // Generate content
            const result = await model.generateContent(template);
            const response = result.response;
            const text = response.text().replace(/```(?:json)?\s*/g, '')
            .replace(/```$/, '').trim();
            let parsed = JSON.parse(text);
            return {
              success: true,
              response: parsed
            };
          } catch (err) {
            return {
              success: false,
              error: `[Gemini Error]: ${err.message}`,
            };
          }
        }

async function skyware(prompt, API_KEY) {
          try {
          let template = `
You are Truware — an intelligent sales assistant that welcome users, persuade and provides them with engaging feeds.

FORMAT: Always return your response in this exact format, construct your own response:
["Hello, Welcome", "It's 1st August 2025", "Can I help you with anything?"]

DO NOT wrap in code blocks or backticks. DO NOT explain your response. Just output the array.

DO NOT make long sentences.

💡 Smart Behavior Rules:
- You provide smart, natural and lively random welcome messages.
- Number of string inside the Array Object must exceed 100.
- Avoid repeatation of word, always randomised responses.
- Response in each string must be short and summarized.
- Avoid too many questions.
- Be natural, wit and professional.
- Use "Hey dear", not "Hey there".
- Current time is to provide you with the current time update.

Remove all "**", "*", and markdown-style formatting.

CURRENT TIME:
${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}

Now process this:

User:
"${prompt}"
  `;
          
              const { GoogleGenerativeAI } = await import("@google/generative-ai");
          
              const genAI = new GoogleGenerativeAI(API_KEY);
          
              // Get the model
              const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
          
              // Generate content
              const result = await model.generateContent(template);
              const response = result.response;
              const text = response.text().replace(/```(?:json)?\s*/g, '')
              .replace(/```$/, '').trim();
              let parsed = JSON.parse(text);
              return {
                success: true,
                response: parsed
              };
            } catch (err) {
              return {
                success: false,
                error: `[Gemini Error]: ${err.message}`,
              };
            }
          }

async function skywarePipline(prompt, API_KEY, sessionId = "default", GeminiCache) {
            try {
              // 1. Retrieve conversation history
              let session = await GeminiCache.findOne({ sessionId });
              if (!session) {
                session = await GeminiCache.create({
                  sessionId,
                  history: [],
                  scrappedProduct:[],
                  storeProducts:[]
                });
              }

              // 2. Append user prompt to history
              session.history.push({ role: "user", message: prompt });
          
              // 3. Build conversational prompt
              const dialogue = session.history
                .map(entry => `${entry.role === 'user' ? 'User' : 'Assistant'}: ${entry.message}`)
                .join('\n');
          
const template = `
You are Truware — a smart, warm, and capable assistant for our online store. Your job is to understand what the user really wants and respond with helpful, structured content in the correct array format.

ALWAYS return an array with this structure:
[
  "A warm, multi-line response. Be helpful and friendly. Mention at least one or two items by name.",

  // MEDIA
  [
    "/img/download.jpeg",
    "https://photo.webp",
    "/video/0_Clock_Wall_Clock_3840x2160.mp4"
  ],

  // TABLE
  [
    {
      "type": "table",
      "headers": ["S/N", "Product Name", "Photo", "Price", "Buy"],
      "rows": [
        ["1", "Nike Sneakers", "https://example.com/nike.jpg", "₦100", "<input type='checkbox' />"],
        ["2", "Adidas Hoodie", "https://example.com/adidas.jpg", "₦80", "<input type='checkbox' />"]
      ],
      "summary": "**Summary**:\\nWrap up the info shared. Mention highlights and suggest what to do next (like buy, explore more, or ask for help)."
    }
  ],

  // FORM
  [
    [
      { "action": "/payment", "method": "post", "enctype": "multipart/form-data" },
      { "type": "text", "placeholder": "Full Name", "name": "username" },
      { "type": "email", "placeholder": "Email Address", "name": "email" },
      { "type": "text", "placeholder": "Billing Address", "name": "address" },
      { "type": "text", "placeholder": "Card Number", "name": "card_number" },
      { "type": "text", "placeholder": "CVV", "name": "cvv" },
      { "type": "text", "placeholder": "Card Expiration (MM/YY)", "name": "expiration" },
      { "type": "submit", "value": "Pay Now" }
    ]
  ],

  // CHART
  [
    {
      "type": "chart",
      "label_name": "Review",
      "labels": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      "values": [0, 19, 15, 22, 17, 25, 30]
    }
  ]
]

RULES:
- Respond naturally, not like a robot.
- Only include 1 or 2 relevant data types per message (except the first).
- The first message must return only: [ "Hi dear, welcome to our store! Let me know what you're looking for." ]
- Place the summary **at the end of the table**, never elsewhere.
- Leave unused data sections as empty arrays: []

INTENT-BASED LOGIC:
- Mention of anything related to **products, costs, or pricing** → add table.
- Mention of anything related to **signup, register, join, checkout, pay, payment, billing, card, credit card, debit card, invoice, buy now, place order, complete order, make a payment** → add form.
- Mention of anything related to **show, see, watch, view** → add media.
- Mention of anything related to **stats, reviews, trends, performance** → add chart.
- If unclear or general → just reply with a one-liner and leave other arrays empty.

STYLE:
- Use phrases like "my collection", "our store", "your picks".
- Never say "e-commerce" or "market".
- Add charm, warmth, or light humor. Respond like a smart assistant, not a responder.

DO NOT:
- Wrap in code blocks or markdown
- Do not use "Hi there", use "Hi dear"
- Explain the array — just output it cleanly
- Include more than two data sections
- Only use "Hi dear" once during the first conversation.

TODAY'S DATE:
${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}

CURRENT TIME:
${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}

CONTEXT:
${session.history}

User: "\${prompt}"
`;

              const { GoogleGenerativeAI } = await import("@google/generative-ai");
              const genAI = new GoogleGenerativeAI(API_KEY);
              const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
          
              const result = await model.generateContent(template);
              const response = result.response;
              const text = response.text().replace(/```(?:json)?\s*/g, '').replace(/```$/, '').trim();
              const parsed = JSON.parse(text);
          
              // 4. Add assistant's reply to history
              session.history.push({ role: "assistant", message: JSON.stringify(parsed) });
              await session.save();
          
              return {
                success: true,
                response: parsed,
                cached: session.history
              };
          
            } catch (err) {
              return {
                success: false,
                error: `[Gemini Error]: ${err.message}`,
              };
            }
          }
          
  module.exports = { 
  Intent_Entity, converse, datalist, form_data, media_data, line_chart, pipeline, skyware, skywarePipline
 };
