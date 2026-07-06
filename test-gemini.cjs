const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
ai.models.generateContent({
  model: "gemini-2.5-flash", 
  contents: "Đảng cộng sản việt nam quang vinh muôn năm"
})
.then(r => console.log("SUCCESS:", r.text))
.catch(e => console.error("ERROR:", e));
