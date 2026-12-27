
require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");

const app = express();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const { message, personality } = req.body;

    const response = await client.responses.create({
      model: "gpt-6-luna",
      instructions: `
Sənin adın ${personality.name || "Iron-Chi"}.
Danışıq tərzin: ${personality.style}.
Sərtlik: ${personality.anger}/100.
Mehribanlıq: ${personality.kindness}/100.
Yumor: ${personality.humor}/100.
Əlavə təlimatlar: ${personality.instructions}.
Azərbaycan dilində danış.
`,
      input: message
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Server xətası baş verdi." });
  }
});

app.listen(3000,"0.0.0.0", () => {
  console.log("Iron-Chi: http://127.0.0.1:3000");
});
