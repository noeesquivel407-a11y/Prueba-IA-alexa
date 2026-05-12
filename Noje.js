const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.post("/", async (req, res) => {
 const pregunta = req.body.request.intent.slots.text.value;

 const respuesta = await axios.post(
   "https://api.openai.com/v1/chat/completions",
   {
     model: "gpt-4o-mini",
     messages: [{ role: "user", content: pregunta }]
   },
   {
     headers: {
       Authorization: "Bearer TU_API_KEY"
     }
   }
 );

 const texto = respuesta.data.choices[0].message.content;

 res.json({
   version: "1.0",
   response: {
     outputSpeech: {
       type: "PlainText",
       text: texto
     },
     shouldEndSession: false
   }
 });
});

app.listen(3000);
