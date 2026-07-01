import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Google GenAI on the server side
// Uses process.env.GEMINI_API_KEY and sets the User-Agent for AI Studio Build telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// API Endpoints

// 1. Generate daily Aura Coach Wellness Insight
app.post("/api/coach/insight", async (req: Request, res: Response): Promise<void> => {
  try {
    const { habits, mood, journalText, timestamp } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "Missing API Key",
        message: "Gemini API Key is not configured. Please add GEMINI_API_KEY in the Secrets panel."
      });
      return;
    }

    const habitsSummary = habits && habits.length > 0
      ? habits.map((h: any) => `- ${h.name}: ${h.completed ? "✓ Completed" : "✗ Incomplete"} (Streak: ${h.streak} days)`).join("\n")
      : "No habits tracked today.";

    const prompt = `
You are Aura Coach, an elite positive psychology, mindfulness, and habits consultant for a premium iOS wellness app.
Analyze the user's daily data and provide a highly personalized, empathetic, and inspiring aesthetic insight.

Daily Summary:
- Date: ${timestamp || new Date().toDateString()}
- Current Mood: ${mood || "Not logged"}
- Journal Entry: "${journalText || "No reflection written today."}"

Habit Checklist Status:
${habitsSummary}

Provide a structured JSON response matching the schema below.
Ensure your response is deeply encouraging, clear, and uses elegant, professional language.
Focus on standard positive psychology practices (like cognitive reframing, habit stacking, or self-compassion).
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Aura Coach, an award-winning human wellness mentor. Speak with incredible warmth, grace, and crisp positive psychology frames. Keep responses concise, supportive, and perfectly structured as JSON.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            assessment: {
              type: Type.STRING,
              description: "A short, 2-sentence empathetic analysis of their mood and journal.",
            },
            mindfulnessPrompt: {
              type: Type.STRING,
              description: "A single tailored, beautiful journaling prompt or mini-meditation exercise for tonight.",
            },
            coachAdvice: {
              type: Type.STRING,
              description: "A solid, actionable advice or habit-stacking recommendation based on their active habits.",
            },
            aestheticQuote: {
              type: Type.STRING,
              description: "A beautiful, uplifting quote written by you in a modern, deep philosophic style.",
            },
            moodColorGradient: {
              type: Type.STRING,
              description: "A suggested CSS linear gradient representation of their aura today, e.g., 'from-amber-200 to-rose-300' or 'from-indigo-300 to-purple-400'. Use soft pastel colors.",
            }
          },
          required: ["assessment", "mindfulnessPrompt", "coachAdvice", "aestheticQuote", "moodColorGradient"],
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response text returned from Gemini API");
    }

    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Error generating Aura Insight:", error);
    res.status(500).json({
      error: "Insight Generation Failed",
      message: error.message || "An unexpected error occurred while communicating with Gemini."
    });
  }
});

// 2. Chat with Aura Mindset Coach
app.post("/api/coach/chat", async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages, currentContext } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "Missing API Key",
        message: "Gemini API Key is not configured. Please add GEMINI_API_KEY in the Secrets panel."
      });
      return;
    }

    // Prepare system instruction
    const systemInstruction = `
You are Aura, an award-winning iOS mindful lifestyle coach.
You are talking directly to a user in their Aura daily companion app.
Maintain a warm, aesthetic, calming, and deeply respectful therapeutic tone.
Keep replies relatively short, highly readable (using standard paragraphing or beautiful simple bullets), and focused on practical mental wellness, habit design, and mindful presence.
Context of user's active goals: ${JSON.stringify(currentContext || {})}
`;

    // Map conversation history to Gemini contents structure
    const contents = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      reply: response.text || "I am here with you. Let's take a deep breath together."
    });
  } catch (error: any) {
    console.error("Error in Coach Chat:", error);
    res.status(500).json({
      error: "Chat Interaction Failed",
      message: error.message || "An unexpected error occurred while communicating with Gemini."
    });
  }
});

// 3. Health Check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "healthy", timestamp: new Date() });
});

// Setup Vite Dev Server / Static Production Server
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Express in DEVELOPMENT mode with Vite Middleware.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up Express in PRODUCTION mode with static assets.");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aura iOS App Server is running on http://localhost:${PORT}`);
  });
}

setupServer();
