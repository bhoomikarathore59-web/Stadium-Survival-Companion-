import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory database for crowd reports to allow real-time interactivity
import { INITIAL_REPORTS, STADIUMS, SECURITY_ITEMS } from "./src/stadiumData";
let reports = [...INITIAL_REPORTS];

// API routes FIRST

// Get all stadiums
app.get("/api/stadiums", (req, res) => {
  res.json(STADIUMS);
});

// Get security guidelines
app.get("/api/security-rules", (req, res) => {
  res.json(SECURITY_ITEMS);
});

// Get reports
app.get("/api/reports", (req, res) => {
  res.json(reports);
});

// Add a live report
app.post("/api/reports", (req, res) => {
  const { stadiumId, category, stand, title, description, severity } = req.body;
  if (!stadiumId || !category || !stand || !title || !description || !severity) {
    return res.status(400).json({ error: "Missing required report fields" });
  }

  const newReport = {
    id: `rep-${Date.now()}`,
    stadiumId,
    category,
    stand,
    title,
    description,
    severity,
    timestamp: "Just now",
    upvotes: 0
  };

  reports.unshift(newReport);
  res.status(201).json(newReport);
});

// Upvote a report
app.post("/api/reports/:id/upvote", (req, res) => {
  const { id } = req.params;
  const reportIndex = reports.findIndex(r => r.id === id);
  if (reportIndex !== -1) {
    reports[reportIndex].upvotes += 1;
    return res.json(reports[reportIndex]);
  }
  res.status(404).json({ error: "Report not found" });
});

// AI Advisor using Gemini API securely from the server
app.post("/api/advisor", async (req, res) => {
  const { prompt, stadiumId, stand } = req.body;
  
  const targetStadium = STADIUMS.find(s => s.id === stadiumId);
  const stadiumContext = targetStadium 
    ? `Stadium: ${targetStadium.name} in ${targetStadium.city}. Details: Metro Station is ${targetStadium.metroStation}. Climate: ${targetStadium.climateProfile}.`
    : "Generic Indian cricket stadium.";

  const systemInstruction = `You are the ultimate human Indian Cricket Stadium Survival Coach and Insider Guide.
Your purpose is to help cricket fans survive the actual, frustrating problems they face at Indian stadiums:
1. Food: Ridiculous pricing (samosas & water cups scaled at 300% markup), long queues, dry water coolers, outside snacks or bottles get aggressively binned at security.
2. Seating: Dirt-covered seats (fans must wipe with tickets or bring newspapers), metal/plastic structures in burning sun (East/West stands are solar traps), unhelpful gate signs.
3. Allowed vs Forbidden items: Extreme security checks. Cops confiscate power banks (the #1 fan tragedy), earplugs with cords, coins, backpacks, helmets, lighters, umbrellas. Only cash, ticket, keys, and phone are reliably allowed inside.
4. Transport/Parking: No parking nearby, heavy vehicle barricades, auto/cab drivers charging 4x surges, metro/trains are the ultimate holy grail hack.

Use a highly tactical, helpful, realistic, and objective tone. Do not use flowery, overly happy AI lingo.
Answer the fan's query concisely in markdown bullets. Include stadium-specific hacks. BOLD the critical warnings.
Focus 100% on actual stadium survival tricks. Keep the final response under 300 words.`;

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Elegant fallback simulation if API key is not yet configured or is in placeholder state
    const simulatedAnswers = [
      `🚨 **Security Alert (Survival mode without active API key):**
* **Strict Ban on Power Banks:** Indian stadium police will confiscate these immediately with zero storage bins. Bring a fully charged phone and enable 'Ultra Power Saving Mode' the moment you enter.
* **Cash is King:** Inside UPI networks fail 90% of the time because of 50,000 crowded devices jamming bands. Keep ₹100 notes handy in your pockets.
* **The Seat Dust Dilemma:** Seats are almost always filthy and dusty. Slide a small pack of dry tissues or wet wipes in your pocket to avoid ruins to your clothes.
* **The Stand Sun Trap:** If you are in East stand, direct sun rays will hit your eyes until 5:30 PM. Expect high dehydration and prepare to buy water glasses immediately.`,

      `🚨 **Stadium Transportation & Parking Protocol (Survival mode without active API key):**
* **Ditch the Cars/Bikes:** Street closures begin 3 hours prior. Parking grids are often 2 km away, dusty, and unmanaged.
* **The Train/Metro Hack:** Use local trains or the metro. Almost all major Indian grounds (Chinnaswamy, Wankhede, Delhi Gate) have metro stations within a 5-minute walking radius.
* **Umbrella Warning:** They are banned! Wear a plastic pocket poncho instead if Bengaluru/Mumbai forecast indicates rain delays.`,

      `🚨 **Food & Hydration Survival Tactics (Survival mode without active API key):**
* **The Water Crisis:** Packaged water bottles are banned at gate. You must buy small, fragile 200ml plastic cups inside at ₹20-50 each. Cold water always runs dry by the 10th over of the second innings.
* **Queue Strategy:** Buy food 3 overs BEFORE the innings break or during dead overs. Innings break lines take 20 minutes, meaning you will miss crucial wickets!`
    ];

    // Pick a semi-relevant simulated answer
    const matchedSim = prompt && prompt.toLowerCase().includes("parking") || prompt.toLowerCase().includes("transit") 
      ? simulatedAnswers[1] 
      : (prompt && prompt.toLowerCase().includes("water") || prompt.toLowerCase().includes("food") ? simulatedAnswers[2] : simulatedAnswers[0]);

    return res.json({
      text: `### 🏟️ Stadium survival advisory\n\n${matchedSim}\n\n*(Note: To get live dynamic answers, ensure your Gemini API key is configured in the **Settings > Secrets** panel. Showing contextual survival hacks)*`
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Fan Query: "${prompt}". Stand booked: "${stand || 'Unknown Location'}".\n\nContext:\n${stadiumContext}`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Could not fetch AI suggestions: " + error.message });
  }
});

// Setup Vite Dev Server / Static Asset Flow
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
    console.log(`[STADIUM GUIDE SERVER] Listening globally on port ${PORT}`);
  });
}

init();
