import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of the Gemini SDK client to avoid crashing on start if the key is missing.
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("L'environnement n'a pas configuré la variable GEMINI_API_KEY.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// API Routes FIRST
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Le paramètre 'messages' est requis et doit être un tableau." });
    }

    // Map conversation context to Gemini format
    const contents = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "Tu es un assistant IA conversationnel interactif, poli, chaleureux et intelligent. Réponds TOUJOURS en français, de manière propre, concise et structurée avec du Markdown si nécessaire. Si l'utilisateur te demande d'adopter un rôle ou d'utiliser une autre langue, adapte-toi volontiers.",
      }
    });

    const reply = response.text || "Désolé, je n'ai pas pu générer de réponse.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Erreur Gemini API:", error);
    res.status(500).json({ 
      error: "Une erreur est survenue lors de la communication avec l'intelligence artificielle.",
      details: error.message 
    });
  }
});

// Serve frontend build or use Vite middleware in development
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
