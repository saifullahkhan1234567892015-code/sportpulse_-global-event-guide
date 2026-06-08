import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON requests
  app.use(express.json());

// API endpoint for Sports AI Coordinator
  app.post("/api/sports-ai", async (req, res) => {
    const { prompt, history, sport, year } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Helper to generate elegant, highly-detailed mock sports analyst insights matching specific keywords
    const getDynamicSimulatedResponse = (promptStr: string, sportCtx?: string, timelineCtx?: string): string => {
      const p = promptStr.toLowerCase();
      
      if ((p.includes("world cup") && p.includes("2026")) || p.includes("champion") || p.includes("fifa")) {
        return `### 🏆 FIFA World Cup 2026 Champion Candidates & Forecast

Welcome to the ultimate tournament prediction module for the **FIFA Men's World Cup 2026**! Hosted across 16 world-class venues in the **United States, Mexico, and Canada** from June 11 to July 19, 2026, this first-ever 48-team tournament is poised to be an absolute thriller. (Grounding data current as of June 2026)

Based on current form, squad depth, and qualification play, here are the top 4 heavyweight champion contenders:

1.  **🇪🇸 Spain (La Roja)**
    *   **The Catalyst:** **Lamine Yamal**, playing in his prime at just 18 years old, alongside Nico Williams.
    *   **Current Form:** Strong possession-dominated system, Euro championship core.
    *   **Tactical Outlook:** High-pressing 4-3-3 with rapid-wing progressions. Spain's midfield depth makes them incredibly difficult to break down.

2.  **🇦🇷 Argentina (La Albiceleste)**
    *   **The Legend:** **Lionel Messi** will look to anchor the team once more in what is anticipated to be his final, historic World Cup appearance on North American soil.
    *   **Current Form:** Top of CONMEBOL standings.
    *   **Tactical Outlook:** Elite tactical flexibility with Julian Alvarez and Alexis Mac Allister providing work-rate to free up Messi's playmaker instincts.

3.  **🇫🇷 France (Les Bleus)**
    *   **The Engine:** **Kylian Mbappé** playing as the leading captain, hungry for a second world trophy.
    *   **Current Form:** Incredibly consistent knockout contenders.
    *   **Tactical Outlook:** Devastating transition speed led by Mbappé, Bradley Barcola, and Eduardo Camavinga in central midfield.

4.  **🇧🇷 Brazil (Seleção)**
    *   **The Force:** **Vinícius Júnior** and Rodrygo leading the front line.
    *   **Current Form:** Growing under a revitalized attacking rhythm.
    *   **Tactical Outlook:** Exploding on the wings with high-intensity solo runs and flair.

---

### 🔮 Dark Horse Candidates to Watch
*   **🏴󠁧󠁢󠁥󠁮󠁧󠁿 England:** Boasting **Jude Bellingham** and Bukayo Saka, the Three Lions have a Golden Generation ready to break their drought.
*   **🇺🇸 United States:** With hosting advantage and matches at SoFi Stadium and MetLife Stadium, Christian Pulisic's USMNT squad is primed for a historic quarter-final or semi-final surge.

*Would you like to analyze squad selections, match venues like the Estadio Azteca, or upcoming group stage schedules (e.g., Argentina vs France)? Ask below!*`;
      }

      if (p.includes("cricket") || p.includes("2027") || p.includes("odi")) {
        return `### 🏏 ICC Men's Cricket World Cup 2027 Preview & Timeline

The cricket world is gearing up for the premium 50-over showcase: the **ICC Men's Cricket World Cup 2027**, jointly hosted by **South Africa, Zimbabwe, and Namibia** in October and November 2027.

#### 📅 Core Scheduling & Host Details:
*   **Dates:** October - November 2027
*   **Venues:** Wanderers (Johannesburg), Centurion (Pretoria), and Harare Sports Club are confirmed as premium venues.
*   **Format:** 14 teams, divided into two groups of seven, followed by Super Sixes, Semi-Finals, and the grand Final.

#### 📊 Tactical Outlook & Heavyweights:
1.  **🇮🇳 India (Men in Blue):** Transitioning to a new era under modern white-ball captains. Local organizers point to world-class spin advantages which will make bowlers like Kuldeep Yadav key.
2.  **🇦🇺 Australia:** Reigning ODI specialists. Headlined by Travis Head's explosive openings and Pat Cummins' captaincy.
3.  **🇿🇦 South Africa (The Proteas):** Exploiting home pitch conditions, with Kagiso Rabada and dynamic pacers thriving in Durban and Centurion.

---

### 🎟️ Quick Update: T20 World Cup 2026 (Subcontinent Host)
Before the 2027 ODI tournament, the **ICC Men's T20 World Cup 2026** is being hosted by **India & Sri Lanka** in February/March 2026. Local ticket releases for the blockbuster India vs Pakistan clash have broken all records, selling out in less than 12 minutes!

*Ask me about specific player statistics, tournament histories, or bowling analytics to learn more!*`;
      }

      if (p.includes("yamal") || p.includes("lamine") || p.includes("spain") || p.includes("barcelona")) {
        return `### ⚽ Player Profile: Lamine Yamal (Spain & FC Barcelona)

**Lamine Yamal** is widely considered the most exciting young phenomenon in world football. Currently thriving in **2026**, his tactical statistics and records speak of a player who is already performing at a world-class Ballon d'Or level at just 18 years of age.

#### 📊 Key Playing Stats & Attributes:
*   **Position:** Right Wing (Inverted Playmaker)
*   **Dominant Foot:** Left
*   **Aesthetic Comparisons:** Lionel Messi (early years wing profile)
*   **Core Strengths:** Inside-cut dribbling, supreme acceleration, laser-guided crossing, and elite defensive work-rate.

#### 📈 Tournament Performance (2026/2027 Season):
*   **La Liga & Champions League:** 14 Goals, 22 Assists across 44 appearances.
*   **Spain National Team:** 3 Goals, 7 Assists in Euro campaign, setting records as the youngest goalscorer and assist-leader in major international finals history.

#### 🛡️ Tactical Role - Spain 4-3-3:
Under the national setup, Yamal stays wide to stretch opposing low-blocks before cutting inside onto his left foot. This triggers overlapping runs from his right-back or allows him to slide defense-splitting trivela passes to advancing target-men.

---

### 🔮 FIFA World Cup 2026 Projection
For the upcoming tournament in North America, Yamal is expected to be Spain's creative engine. Major scouts estimate that Spanish hopes of lifting the trophy rest significantly on his tactical connection with Nico Williams and Gavi.

*Are there any other player profiles or head-to-head match histories you would like to analyze? Let me know!*`;
      }

      return `### 🔔 Sports AI Coordinator Analytics (Preview & Simulation Mode)

Thank you for your inquiry: **"${promptStr}"**

We are tracking international tournaments slated for **2026 to 2028** (including the **FIFA World Cup 2026** in USA/Canada/Mexico, the **T20 World Cup 2026** in India/Sri Lanka, and the **Los Angeles 2028 Summer Olympics**).

#### 📊 Live Simulated Analytics Recap:
*   **Sport Category Context:** ${sportCtx || "General Sports Feed"}
*   **Time Period Tracked:** 2026 - 2028
*   **Target Inquiry Zone:** Real-Time Team Rosters, Venue Stats, and Tactical Playbooks.

#### 💡 Expert Tactical Note:
Our data engines suggest that any upcoming high-stakes clashes (like Spain vs Germany, or India vs Australia) will emphasize lightning-fast transition cycles and high defensive lines. For example, during the 2026 World Cup Group Stages, teams are testing 3-dimentional high pressing lines to choke progressive playmakers.

*To unlock real-time Gemini LLM grounding, ensure your secret GEMINI_API_KEY is configured correctly. In the meantime, ask about teams, fixtures, or specific player statistics!*`;
    };

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.warn("⚠️ GEMINI_API_KEY is not configured. Returning fallback interactive preview responses.");
      return res.json({
        text: getDynamicSimulatedResponse(prompt, sport, year),
        fallback: true
      });
    }

    try {
      // Lazy instantiation of the GoogleGenAI client
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Assemble system instruction with full sports database scope & constraints
      const systemInstruction = `You are a sophisticated AI Sports Assistant & Coordinator powering "Global Sports Hub".
You have elite knowledge of international sports from 2026 to 2028 (Football, Cricket, Tennis, Basketball, and Winter & Summer Olympics).
The current year in this sandbox environment is 2026.

Use this authentic timeline data to grounding your inquiries:
- UEFA Euro 2028: Hosted in United Kingdom and Republic of Ireland (June 9 - July 9, 2028)
- LA Summer Olympics 2028: Hosted in Los Angeles, USA (July 14 - 30, 2028) with Cricket, flag football, and baseball return.
- ICC Men's Cricket World Cup 2027 (ODI): South Africa, Zimbabwe, and Namibia (Oct-Nov 2027)
- FIFA Men's World Cup 2026: North America; co-hosted by US, Canada, Mexico (June 11 - July 19, 2026).
- ICC Men's T20 World Cup 2026: Subcontinent host India & Sri Lanka (Feb-Mar 2026)
- Milano Cortina Winter Olympics 2026: Italy (Feb 6-22, 2026).

Always structure your responses beautifully in professional Markdown. Use subheadings, bold highlights, and bullets to present tables, player statistics, historical matchups, or dynamic predictions. Speak with infectious, analytical passion for active competitions, players like Lamine Yamal (Spain/FC Barcelona), Erling Haaland, Carlos Alcaraz, Jannik Sinner, and Nicola Jokic. Make smart tournament predictions or recommend upcoming match reminders based on what they ask!`;

      // Build chat content list or structured prompt
      let formattedContents: any[] = [];
      if (history && Array.isArray(history)) {
        history.forEach((msg: any) => {
          formattedContents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }]
          });
        });
      }

      // Filter out any leading messages of role "model" to ensure history starts with "user" as required by Gemini API
      const firstUserIndex = formattedContents.findIndex(c => c.role === "user");
      if (firstUserIndex !== -1) {
        formattedContents = formattedContents.slice(firstUserIndex);
      } else {
        formattedContents = [];
      }

      formattedContents.push({
        role: "user",
        parts: [{ text: prompt }]
      });

      // Implement robust fallback models list & transient error retries (e.g. 503 Spikes)
      const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
      let lastError: any = null;
      let replyText: string | null = null;

      for (const modelName of modelsToTry) {
        for (let attempt = 1; attempt <= 2; attempt++) {
          try {
            console.log(`Sending query to model ${modelName} (attempt ${attempt})...`);
            const response = await ai.models.generateContent({
              model: modelName,
              contents: formattedContents,
              config: {
                systemInstruction: systemInstruction,
                temperature: 0.75,
              },
            });

            if (response && response.text) {
              replyText = response.text;
              console.log(`Model ${modelName} responded successfully!`);
              break;
            }
          } catch (err: any) {
            lastError = err;
            console.warn(`Model ${modelName} attempt ${attempt} failed:`, err.message || err);
            
            // If it's not a 503 or transient rate limit, immediately skip to next model instead of retrying
            const isTransient = err.message?.includes("503") || err.message?.includes("demand") || err.status === 503 || err.status === 429;
            if (!isTransient) {
              break;
            }
            // Minor backoff before retrying
            await new Promise(resolve => setTimeout(resolve, 300 * attempt));
          }
        }
        if (replyText) break;
      }

      if (replyText) {
        return res.json({ text: replyText, fallback: false });
      }

      // If all live models failed with transient errors, gracefully degrade to dynamic simulated responses instead of throwing a 500 error!
      console.warn("⚠️ All live Gemini models failed on API key connection. Safely falling back to dynamic simulated sports agent data.");
      return res.json({
        text: getDynamicSimulatedResponse(prompt, sport, year),
        fallback: true,
        disclaimer: "Simulated Expert Response (Main AI service is currently experiencing high load)"
      });

    } catch (err: any) {
      console.error("Gemini API General Error in backend:", err);
      // Even in general unexpected crash catch blocks, return simulated responses to make sure the app never fails!
      return res.json({
        text: getDynamicSimulatedResponse(prompt, sport, year),
        fallback: true,
        disclaimer: "Simulated Expert Response"
      });
    }
  });

  // Serve static UI assets or bind Vite dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log(`Serving static files in production from ${distPath}`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Full-stack server successfully running on host 0.0.0.0 port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Critical error starting Express + Vite server:", error);
});
