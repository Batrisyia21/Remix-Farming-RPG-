import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

function getGeminiClient(): GoogleGenAI {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it to Settings > Secrets.");
  }
  if (!ai) {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// Check if Gemini is configured API
app.get("/api/gemini/status", (req, res) => {
  res.json({
    configured: !!API_KEY,
    message: API_KEY 
      ? "Gemini API initialized successfully." 
      : "Gemini API is not configured. Falling back to local offline simulation."
  });
});

// Endpoint: AI Villager Chat & Decision Simulation
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, villager, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!API_KEY) {
      // Fallback offline generator
      return res.json({
        text: `*${villager.name} ponders for a moment*:\n"Ah, that's really interesting! Living here on the farm, we see all kinds of curious folks, but you take the cake! Hope to see you at the saloon tonight."\n\n[API Note: Connect your Gemini API Key in the Secrets panel to get native dynamic AI responses!]`,
        fallback: true
      });
    }

    const client = getGeminiClient();
    const systemPrompt = `You are playing the role of ${villager.name}, a villager in a cozy 2D Farming RPG game like Stardew Valley.
Character Profile:
- Personality: ${villager.personality}
- Role/Occupation: ${villager.description}
- Likes: ${villager.likes?.join(", ") || "various crops and minerals"}
- Dislikes: ${villager.dislikes?.join(", ") || "trash and weeds"}

Guidelines:
- Stay in character at all times.
- Keep responses relatively brief, cozy, and natural for a visual textbox (max 3-4 sentences).
- Reflect your schedule, seasonal mood, or personal interests (e.g. fishing, forging, mining, cooking).
- Use local slang or characteristic text ticks if suitable (like shy stutters, robust laughter, or scientific terms).`;

    const chatContents = history && history.length > 0 
      ? history.map((h: any) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        }))
      : [];

    chatContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({
      text: response.text || "...",
      fallback: false
    });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Something went wrong with Gemini API." });
  }
});

// Endpoint: Dynamic Quest Generator using Structured JSON
app.post("/api/gemini/generate-quest", async (req, res) => {
  try {
    const { villagerName, season, difficulty } = req.body;
    
    if (!API_KEY) {
      // Fallback Quest
      const standardQuests = [
        {
          title: "Slightly Bruised Wood",
          requester: villagerName || "Robin",
          description: `I need 50 pieces of fresh Pine Wood to finish building a sturdy shelving unit for my latest design project. Can you bring them over?`,
          reward: "150 Gold & 50 Friendship Points",
          objectives: ["Gather 50 pieces of Wood", "Deliver Wood to Robin"]
        },
        {
          title: "The Golden Catfish Hunt",
          requester: villagerName || "Willy",
          description: `The rain has coaxed out the rare Silver Catfish down near the forest lake. Catch one and bring it to me on the docks!`,
          reward: "300 Gold & 80 Friendship Points",
          objectives: ["Catch 1 Catfish", "Deliver to Willy"]
        },
        {
          title: "Medicinal Flowers",
          requester: villagerName || "Harvey",
          description: `I'm compiling a remedy for seasonal coughs. Bring me 2 Wild Daffodils from the mountain pass.`,
          reward: "100 Gold & 45 Friendship Points",
          objectives: ["Gather 2 Daffodils", "Bring them to the Clinic"]
        }
      ];
      const randomQuest = standardQuests[Math.floor(Math.random() * standardQuests.length)];
      return res.json({
        quest: randomQuest,
        fallback: true
      });
    }

    const client = getGeminiClient();
    const prompt = `Generate a captivating quest for a Stardew-like pixel art farming game.
Requester NPC: ${villagerName || "A random villager"}
Current World Season: ${season || "Spring"}
Quest Difficulty: ${difficulty || "Medium"}

The output must be a valid JSON representation matching this structure:
{
  "title": "A short, engaging name for the quest",
  "requester": "Name of the NPC client",
  "description": "Flavor text written in the first-person voice of the NPC explaining why they need this task done.",
  "reward": "The reward description, e.g. '250 Gold, 10 Herb Seeds, +50 Friendship'",
  "objectives": [
    "A direct gameplay instruction (e.g. 'Harvest 12 Potatoes')",
    "Another gameplay instruction"
  ]
}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["title", "requester", "description", "reward", "objectives"],
          properties: {
            title: { type: Type.STRING },
            requester: { type: Type.STRING },
            description: { type: Type.STRING },
            reward: { type: Type.STRING },
            objectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        },
        temperature: 0.8
      }
    });

    const parsedQuest = JSON.parse(response.text || "{}");
    res.json({
      quest: parsedQuest,
      fallback: false
    });
  } catch (error: any) {
    console.error("Gemini Quest Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate quest via Gemini API." });
  }
});

// Endpoint: AI System Co-Designer chatbot
app.post("/api/gemini/architect", async (req, res) => {
  try {
    const { prompt, system, codeDraft } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!API_KEY) {
      return res.json({
        text: `### 🛠️ Local Sandbox Refinement
You asked about refining the **${system || "Core"}** system with instruction: *"${prompt}"*.

To provide bespoke, fully dynamic modifications, code completions, and system schemas, the **Gemini Architect** requires a Gemini API Key. 

**Quick Design Recommendation:**
1. Maintain strict modularity in your Pygame structures.
2. For Pygame sprite sheets, utilize a standard grid size of 16x16 or 32x32 pixels to maintain accurate spatial positioning.
3. Keep database queries off the main render thread inside Pygame to prevent micro-stuttering.

[Configure your GEMINI_API_KEY in the Secrets panel to unlock live AI game code compiling and customization!]`,
        fallback: true
      });
    }

    const client = getGeminiClient();
    const systemInstruction = `You are a Senior Game Architect, Python Developer, and AI Game Designer expert.
The user is building or exploring a 2D top-down farming life simulation game, written in Python with Pygame and SQLite.
They want to extend or modify the game design blueprint regarding the system: "${system || "General Gameplay"}".

Below is the contextual script they are referencing:
\`\`\`python
${codeDraft || "# No custom script provided."}
\`\`\`

Analyze the user's prompt, provide:
1. Precise game architecture feedback.
2. Production-ready, fully commented Python/Pygame integration scripts containing zero placeholders.
3. Clean explanations of database schema adjustments or algorithm steps (like A* pathfinding, Perlin noise generation, or item catalog expansion).

Respond in clean, professional Markdown with visual structure.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({
      text: response.text || "...",
      fallback: false
    });
  } catch (error: any) {
    console.error("Gemini Architect Error:", error);
    res.status(500).json({ error: error.message || "Failed to execute architect query via Gemini." });
  }
});

// Complete the full-stack setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Blueprint Server] Running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
}

startServer();
