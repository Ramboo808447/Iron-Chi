
require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const rateLimit = require("express-rate-limit");
const app = express();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());
app.use("/api/chat", rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { reply: "Çox sorğu göndərildi. Bir dəqiqə gözlə." }
}));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
console.log("CHAT REQUEST RECEIVED");
  try {
    const { message, personality } = req.body;

    const response = await client.responses.create({
      model: "gpt-6-luna",
tools: [{ type: "web_search" }],
      instructions: `
Sənin adın ${personality.name || "Iron-Chi"}.
Danışıq tərzin: ${personality.style}.
Sərtlik: ${personality.anger}/100.
Mehribanlıq: ${personality.kindness}/100.
Yumor: ${personality.humor}/100.
Əlavə təlimatlar: ${personality.instructions}.
İstifadəçi hansı dildə yazırsa, həmin dildə cavab ver. Dilini avtomatik müəyyən et və söhbət boyunca onun seçdiyi dilə uyğunlaş.
`,
      input: message
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error("IRON-CHI ERROR:", error);
    res.status(500).json({ reply: "Server xətası baş verdi." });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Iron-Chi: http://127.0.0.1:3000");
});


