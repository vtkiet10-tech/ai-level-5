require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const OpenAI = require("openai");

const app = express();
const PORT = 3000;

// middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// openai
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// route chat
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  if (!userMessage) {
    return res.json({ reply: "❌ Chưa nhập nội dung" });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Bạn là AI trợ lý thông minh, trả lời tiếng Việt." },
        { role: "user", content: userMessage }
      ]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (err) {
    console.error(err);
    res.json({ reply: "❌ Lỗi gọi OpenAI (check key / billing)" });
  }
});

// start server
app.listen(PORT, () => {
  console.log(`🚀 AI LEVEL 5 chạy tại http://localhost:${PORT}`);
});
