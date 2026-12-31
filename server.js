
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Server check
app.get("/", (req, res) => {
  res.json({
    status: "online",
    assistant: "JARVIS"
  });
});

// JARVIS AI brain
app.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please send a message."
      });
    }

    const response = await openai.responses.create({
      model: "gpt-6.3-astra",
      instructions:
        "You are JARVIS, a friendly personal AI assistant. " +
        "Reply naturally in Hindi or English based on the user's language. " +
        "Keep answers clear and conversational.",
      input: message.trim()
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("JARVIS error:", error.message);

    res.status(500).json({
      error: "JARVIS AI is temporarily unavailable."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`JARVIS server running on port ${PORT}`);
});
