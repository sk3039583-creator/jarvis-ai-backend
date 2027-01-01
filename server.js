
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
// ELEVENLABS CINEMATIC FEMALE VOICE
app.post("/speak", async (req, res) => {
  try {
    const text = req.body?.text;

    if (typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        error: "Please send text."
      });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    const voiceId = process.env.ELEVENLABS_VOICE_ID;

console.log("ElevenLabs API Key exists:", !!apiKey);
console.log("ElevenLabs Voice ID exists:", !!voiceId);

        if (!apiKey || !voiceId) {
      console.error("Missing ElevenLabs API key or Voice ID.");

      return res.status(500).json({
        error: "ElevenLabs environment variables are missing."
      });
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: text.trim(),
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.45,
            similarity_boost: 0.80,
            style: 0.35,
            use_speaker_boost: true
          }
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ElevenLabs error:", errorText);

      return res.status(502).json({
        error: "Voice generation failed."
      });
    }

    const audio = Buffer.from(await response.arrayBuffer());

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Disposition", "inline; filename=jarvis.mp3");
    res.send(audio);

    } catch (error) {
    console.error("VOICE SERVER ERROR:", error);

    res.status(500).json({
      error: error.message || String(error)
    });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("JARVIS Gemini server running on port " + PORT);
});
