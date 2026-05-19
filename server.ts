import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Route: Gemini Proxy
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { model, contents, config } = req.body;
      
      let lastError;
      const maxRetries = 5;
      let delay = 1000;

      for (let i = 0; i < maxRetries; i++) {
        try {
          const response = await ai.models.generateContent({
            model: model || "gemini-2.0-flash",
            contents,
            config
          });
          return res.json({ text: response.text });
        } catch (error: any) {
          lastError = error;
          
          const isRateLimit = error.status === 429 || 
                             error.message?.toLowerCase().includes("429") || 
                             error.message?.toLowerCase().includes("resource_exhausted") ||
                             error.message?.toLowerCase().includes("quota");

          const isRetryable = isRateLimit ||
                              error.message?.includes("503") || 
                              error.status === 503 || 
                              error.message?.includes("UNAVAILABLE") ||
                              error.message?.includes("high demand");
          
          if (isRetryable && i < maxRetries - 1) {
            let waitTime = delay;
            const retryMatch = error.message?.match(/retry in ([\d.]+)s/i);
            if (retryMatch) {
              waitTime = (parseFloat(retryMatch[1]) * 1000) + 1500;
            } else if (isRateLimit) {
              waitTime = 5000 * (i + 1); 
            }

            console.warn(`Gemini API ${isRateLimit ? 'Rate Limited' : 'Busy'}, retrying in ${Math.round(waitTime)}ms... (Attempt ${i + 1}/${maxRetries})`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
            delay *= 1.5; 
            continue;
          }
          break;
        }
      }

      console.error("Gemini API Error after retries:", lastError);
      res.status(lastError?.status || 500).json({ 
        error: lastError?.message || "Failed to generate content",
        details: lastError?.stack 
      });
    } catch (error: any) {
      console.error("Server Error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Vite middleware for development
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
