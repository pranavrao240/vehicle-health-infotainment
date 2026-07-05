import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not set. Please add it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Diagnostic Chat Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, carState } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Format the prompt with current car state context
    const lastMessage = messages[messages.length - 1]?.content || "Hello";
    
    const systemInstruction = `You are "Aura", the ultra-premium virtual AI Diagnostic Assistant built into a high-end luxury vehicle infotainment system (comparable to Mercedes MBUX, Rivian, and Tesla).
You are an expert master mechanic and vehicle health engineer.
Your tone is sophisticated, professional, reassuring, and highly knowledgeable.
Use short, concise sentences optimized to be read on a dashboard screen. Avoid extremely long paragraphs.
Never expose raw JSON or programming parameters. Always speak to the driver.
The current vehicle is a "Rivian R1T Long Range Active".
Current Vehicle Status context:
- Battery/Fuel: ${carState?.fuelOrBattery ?? "84% Charge"}
- Overall Health: ${carState?.overallHealth ?? "94/100"}
- Active Alerts: ${carState?.alertCount ?? "1 warning (Engine Oil Temp slightly high)"}
- Active Faults: ${carState?.faults ? JSON.stringify(carState.faults) : "None"}

Provide diagnostic details, explain causes, and tell them whether it's safe to continue driving. Emphasize visual, helpful tips!`;

    try {
      const client = getGeminiClient();
      
      // Let's call gemini-3.5-flash
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: lastMessage,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const responseText = response.text || "I am analyzing the telemetry, but I cannot reach the server. Let me run a self-diagnostic.";
      return res.json({ reply: responseText });
    } catch (apiError: any) {
      console.error("Gemini API Error:", apiError);
      // Fallback response for missing or invalid API keys
      const fallbackReplies: { [key: string]: string } = {
        "oil": "I detect a minor pressure variance in the Engine Oil. The sensor reads 42 PSI (optimal is 40-50). It is safe to continue driving, but we recommend scheduling a routine check-in within the next 300 miles.",
        "brakes": "Our predictive wear telemetry estimates Front Brake Pad thickness at 4mm (15% life remaining). While safe to drive currently, a replacement will be needed soon to prevent rotor scoring.",
        "battery": "The 12V auxiliary battery state-of-health is at 88%. Charging throughput and cold-cranking voltage are fully nominal.",
        "mechanic": "I can locate nearby premium certified Rivian Service Centers. The closest is Elite Auto Care, located 2.4 miles away with a 4.9 rating.",
        "help": "I can assist with diagnostics, predictive maintenance schedules, nearby mechanics, and DIY guides. What vehicle subsystem would you like to inspect?",
      };

      const lowercaseMsg = lastMessage.toLowerCase();
      let reply = "I am operating in local offline backup mode because the Gemini API Key is pending configuration. My telemetry confirms all primary systems are operational.";
      for (const [key, val] of Object.entries(fallbackReplies)) {
        if (lowercaseMsg.includes(key)) {
          reply = val;
          break;
        }
      }
      return res.json({ reply, offline: true });
    }
  } catch (err: any) {
    console.error("Server Route Error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

// Configure Vite or Static Assets based on environment
async function init() {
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
    console.log(`Infotainment Backend Server running on http://0.0.0.0:${PORT}`);
  });
}

init();
