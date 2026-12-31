
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.json({
    status: "online",
    assistant: "JARVIS",
    ai: "Gemini"
  });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please send a message."
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is missing."
      });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message.trim(),
      config: {
        systemInstruction:
          "You are JARVIS, a friendly personal AI assistant. " +
          "Reply naturally in Hindi or English based on the user's language. " +
          "Be helpful, intelligent and conversational. " +
          "Keep answers clear and concise."
      }
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("JARVIS error:", error);

    res.status(500).json({
      error: "JARVIS AI is temporarily unavailable."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("JARVIS Gemini server running on port " + PORT);
});
