/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Simulated replies database for high-fidelity fallback when API key is not active
const SIMULATED_REPLIES = [
  {
    keywords: ["performance", "report", "revenue", "metric", "stat"],
    reply: `📊 **Active Voidex Performance Report:**\n\n- **Total Revenue**: $24,880 (📈 +12.5% this month)\n- **Active Autonomous Agents**: 32 operational nodes\n- **Tasks Completed**: 1,429 successfully compiled (📈 +23.1% speed improvement)\n- **Customer Satisfaction**: 98.6% (Retention is at record high)\n\nIs there a specific agent node workload or integration detail you would like to analyze?`
  },
  {
    keywords: ["agent", "workload", "node", "active"],
    reply: `🤖 **Autonomous Agent Registry:**\n\nCurrently, we have **32 active agents** distributed across key operational sectors:\n- **Researcher Node-4** (12.5k iterations): Currently crawling technical documentation.\n- **Content Writer Node-7** (9.8k jobs): Drafting production-ready copy.\n- **Data Analyst Node-12** (6.1k queries): Processing database optimizations.\n- **SEO Optimizer Node-1** (4.2k cycles): Evaluating organic visibility factors.`
  },
  {
    keywords: ["price", "cost", "plan", "starter", "pro", "business", "enterprise"],
    reply: `💸 **Voidex Pricing Plans Overview:**\n\nChoose the plan that fits your growth curve:\n1. **Starter Plan** ($19/mo) — up to 5 AI agents, perfect for solo devs.\n2. **Pro Plan** ($49/mo) — up to 25 agents, priority pipelines (Bestseller!)\n3. **Business Plan** ($129/mo) — up to 100 agents, advanced metrics, dedicated pipeline.\n4. **Enterprise** (Custom) — unlimited nodes, custom service level agreements.\n\nType **"free trial"** to explore Pro features risk-free for 14 days!`
  },
  {
    keywords: ["integration", "slack", "discord", "stripe", "notion"],
    reply: `🔌 **First-Class Integrations (Voidex Link):**\n\nVoidex is built to merge with your existing stack directly. Out-of-the-box support is active for:\n- **Stripe** (automated invoice matching)\n- **Slack & Discord** (rich-text notification payloads & slash command hooks)\n- **Notion** (context scraping & markdown summary updates)\n- **Zapier** (linking to 5,000+ custom applications)\n\nWould you like me to walk you through configuring an incoming Slack webhook?`
  },
  {
    keywords: ["hello", "hi", "hey", "start", "welcome"],
    reply: `👋 **Welcome to the Voidex AI Control panel!**\n\nI am your centralized intelligent assistant. Trained directly on production logs and platform specs, I can help you monitor metrics, explain deployment pipelines, activate agent workflows, and optimize cloud configurations.\n\nTry asking me or clicking on: *"Show me the performance report for this month."*`
  }
];

// Helper to find a fallback response
function getFallbackResponse(message: string): string {
  const normalized = message.toLowerCase();
  for (const item of SIMULATED_REPLIES) {
    if (item.keywords.some(keyword => normalized.includes(keyword))) {
      return item.reply;
    }
  }
  return `✨ **Voidex AI Node Live**: I received your query: "${message}".\n\nVoidex AI allows you to query real-time analytics, manage your 32 custom autonomous agents, trigger server headless flows, and query custom dataset models. Let me know if you would like to view pricing, features, performance reports, or test integrations!`;
}

// Interactive chat proxy API route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing message parameter in requests body." });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Graceful local fallback to provide amazing UX even without API key configuration
      // Add slight delay to simulate processing speed
      await new Promise((resolve) => setTimeout(resolve, 800));
      return res.json({
        text: getFallbackResponse(message),
        isSimulated: true,
      });
    }

    // Format chat history for @google/genai SDK format
    // Contents structure: Array of items { role: 'user' | 'model', parts: [{ text: string }] }
    const geminiHistory = [];
    
    // System instruction is placed in config
    const systemInstruction = 
      "You are Voidex AI, an advanced, highly capable, friendly AI system running on the Voidex SaaS Platform homepage. " +
      "Voidex specializes in real-time server-side intelligence, self-driving AI agents, custom workflow automation, smart tool integration, and high-performance server operations. " +
      "Answer questions about Voidex and general inquiries warmly, concisely, and with high-tech professionalism. " +
      "Support standard Markdown formatting for beautiful, readable, formatted output with tables or bullet lists. " +
      "If asked about active stats on the homepage: total revenue is $24,880 (+12.5% increase), there are 32 active agents, tasks completed is 1,429 (+23.1% increase), client satisfaction is 98.6%. " +
      "Keep responses highly professional, clean, compact, and geared towards conversions and driving visual interest.";

    if (history && Array.isArray(history)) {
      for (const turn of history) {
        geminiHistory.push({
          role: turn.sender === "user" ? "user" : "model",
          parts: [{ text: turn.text }],
        });
      }
    }

    // Append current message
    geminiHistory.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiHistory,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || "I was unable to retrieve a response from the Voidex agent matrix.";
    return res.json({ text, isSimulated: false });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: "Unable to process Gemini command",
      details: error.message || error,
      fallbackText: `⚠️ **Voidex Gateway Warning**: The request encountered a server interruption, but the local standby node is active. Here is a baseline simulation for: "${req.body.message}"\n\n${getFallbackResponse(req.body.message)}`
    });
  }
});

// Serve frontend assets and hook Vite Middleware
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
    console.log(`[Voidex Server] Client application listening on live port :${PORT}`);
  });
}

startServer();
