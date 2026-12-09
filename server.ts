import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/ai/assist", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      res.status(503).json({
        error:
          "AI Study Assistant is not configured yet. Add GEMINI_API_KEY in Settings > Secrets to enable live Gemini study guidance.",
      });
      return;
    }

    const { prompt, mode, context } = req.body as {
      prompt?: string;
      mode?: string;
      context?: string;
    };

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      res.status(400).json({ error: "Please enter a question or topic." });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = [
        "You are UniConnect Study Assistant, a concise and practical peer-academic coach for university students.",
        "Focus on clear explanations, step-by-step problem breakdowns, study plans, and helpful skill-exchange pairing advice.",
        "Keep answers well-structured, accurate, and easy to read on mobile and desktop screens.",
        mode ? `Current assistance mode: ${mode}.` : "",
        context ? `Student context: ${context}.` : "",
      ]
        .filter(Boolean)
        .join(" ");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt.trim(),
        config: {
          systemInstruction,
        },
      });

      const text = response.text;
      if (!text) {
        res.status(502).json({
          error: "No response generated. Please try rephrasing your question.",
        });
        return;
      }

      res.json({ reply: text });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to reach Gemini API.";
      const status =
        message.includes("403") || message.includes("PERMISSION_DENIED")
          ? 403
          : message.includes("429") || message.includes("RESOURCE_EXHAUSTED")
          ? 429
          : 500;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexPath = path.join(distDir, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Build not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`UniConnect 2.0 server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
