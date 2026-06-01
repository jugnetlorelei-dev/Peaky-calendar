import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;
const isApiKeyConfigured = API_KEY && API_KEY !== "" && !API_KEY.includes("MY_GEMINI_API_KEY");

if (isApiKeyConfigured) {
  try {
    ai = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini client successfully initialized.");
  } catch (error) {
    console.error("Failed to initialize Gemini client:", error);
  }
} else {
  console.log("Warning: GEMINI_API_KEY not configured or has placeholder value. Running in offline fallback mode.");
}

// Fallback content generators
const FALLBACK_SCRIPTS: Record<string, any> = {
  "POV": {
    script: {
      title: "POV: You realize standard alloy bearings were gaslighting you",
      hook: "Who told you normal bearings can handle 5000 RPM? Be serious right now.",
      visualOverlayText: "POV: Standard alloy is literal fake news",
      audioTrack: {
        name: "Corporate Phonk (Slowed + Reverb)",
        description: "Bass-heavy, industrial energetic rhythms with a low pitch filter that triggers high-focus state."
      },
      scenes: [
        {
          sceneNumber: 1,
          visual: "Zooming in on a pristine, frictionless high-alloy ball bearing spinning perfectly. The background is a cool steel workspace with neon teal accents.",
          monologue: "First of all, if you are still using standard un-alloyed iron bearings, you are literally speedrunning mechanical failure. Like, hope you enjoy high friction and friction-induced crying.",
          overlay: "Me watching our bearings spin effortlessly at 15K RPM",
          speedRating: "Fast cut (0.8s)"
        },
        {
          sceneNumber: 2,
          visual: "Cut to a dusty, squeaking, old bearing rusted and seized up on an outdated manufacturing line.",
          monologue: "Meanwhile, this standard bearing is giving absolute side-eye. Squeaking at 200 RPM? The math is not mathing. This is not very demure. In fact, it's highly chaotic.",
          overlay: "Standard bearings: 'i'm tired boss'",
          speedRating: "Meme snapshot (1.2s)"
        },
        {
          sceneNumber: 3,
          visual: "Showing sleek closeups of the Series-T Ball Bearings in high-motion rolling, absolutely quiet and frictionless.",
          monologue: "But our Series-T bearings? Low friction chemistry. We are locked in. We do not wobble. We do not overheat. Main character energy only.",
          overlay: "Friction reduced by 14.5% = pure rizz",
          speedRating: "Cinematic pan (2.0s)"
        }
      ],
      caption: "When the engineering specs are highly aesthetic and actually low key legendary. We don't make noise, our bearings just spin silently. Very demure, very mindful of your machine lifecycle. 💅⚙️",
      hashtags: ["engineering", "industrial", "ballbearings", "corporatehumor", "mfg", "officelife", "internspeedrun"]
    },
    metrics: {
      hookRate: "97.8% (Instant Lock-in)",
      retentionScore: "Slay / Legendary",
      expectedShares: "34.1K",
      internThreatLevel: "HR is typing... (Low)"
    },
    comments: [
      { username: "underpaid_intern_clara", comment: "who let the industrial bearing intern cook this hard?! give them a raise!", likes: "12.4K", avatarColor: "#EC4899" },
      { username: "machinist_mike_99", comment: "Not the ball bearings having more rizz than me 💀", likes: "8.1K", avatarColor: "#3B82F6" },
      { username: "finance_bro_chad", comment: "14.5% friction reduction is actually a major key indicator of alpha ROI. Real.", likes: "4.5K", avatarColor: "#10B981" },
      { username: "brainrot_expert", comment: "This is peak brain rot content. Custom alloy bearings went feral", likes: "2.3K", avatarColor: "#F59E0B" }
    ]
  },
  "Corporate vs Reality": {
    script: {
      title: "How B2B descriptions talk vs How they actually feel",
      hook: "Our corporate catalog says 'optimized radial load capacity.' But honestly? It's just built different.",
      visualOverlayText: "Catalog language vs The absolute reality",
      audioTrack: {
        name: "Elevator Jazz but it gets progressively bass boosted",
        description: "Dry corporate background music that completely breaks when the real action starts."
      },
      scenes: [
        {
          sceneNumber: 1,
          visual: "Split screen: On top, an older exec reading boring slides. On bottom, a subway surfer gameplay with a bearing spinning at hyper speeds.",
          monologue: "Catalog says: 'The low-torque alloy stabilizes radial thermal expansion.' Okay, grandpa, let's translate that. It means it stays cold under absolute heat pressure.",
          overlay: "'The alloy stabilizes radial thermal expansion...'",
          speedRating: "Double frame (1.5s)"
        },
        {
          sceneNumber: 2,
          visual: "Zooming in on the bearing while lasers measure it. Strobe neon effects.",
          monologue: "While standard steel is busy literal melting, our proprietary secret sauce is keeping things cool. Locked in, unaffected, unbothered.",
          overlay: "Reality: Stays completely ice cold",
          speedRating: "Hyper zoom (0.9s)"
        }
      ],
      caption: "Translation of core assets for our non-technical besties. Reducing thermal expansion just means we don't melt down under minor inconvenience. Can't relate. 💅✨",
      hashtags: ["b2bmarketing", "manufacturing", "engineeringmemes", "corporatelife", "coping", "industrialdesign"]
    },
    metrics: {
      hookRate: "95.2% (Visual dopamine)",
      retentionScore: "High Key Locked",
      expectedShares: "22.8K",
      internThreatLevel: "Urgent Slack from CMO coming (Medium)"
    },
    comments: [
      { username: "sally_ops_manager", comment: "LMAO standard steel could never. My production line feels validated", likes: "5.6K", avatarColor: "#8B5CF6" },
      { username: "industrial_sales_guy", comment: "Gonna start pitching like this to my corporate buyers and see if they sign", likes: "3.2K", avatarColor: "#F43F5E" }
    ]
  },
  "Aggressively Educational": {
    script: {
      title: "The high-stakes drama behind our internal ball bearings",
      hook: "Spill the tea: Regular bearing alloy has been LYING to you for years. Here's why.",
      visualOverlayText: "The toxic truth standard alloys don't want you to know",
      audioTrack: {
        name: "True Crime Mystery Synth",
        description: "Intense synth pads, heavy heartbeat ticking, creating an atmosphere of an exposed absolute scandal."
      },
      scenes: [
        {
          sceneNumber: 1,
          visual: "Dramatic green spotlight on a standard chrome steel bearing, shot from a low perspective.",
          monologue: "Okay, let's keep it 100. Chrome steel standard alloy has been taking your lunch money. It creates micro-vacuums at high speeds, sabotaged by its own molecular friction. Toxic.",
          overlay: "Standard alloy was gaslighting you from day one",
          speedRating: "Slow dramatic pan (1.8s)"
        },
        {
          sceneNumber: 2,
          visual: "Shifting to bright, clean white futuristic spotlight on our customized Series-T Ball Bearing.",
          monologue: "And that's where we slid in. We infused premium titanium stabilizers. It means zero microscopic micro-fissures. No drama. Just pure spin.",
          overlay: "Series-T: The frictionless icon we deserve",
          speedRating: "Rapid rotation closeup (1.0s)"
        }
      ],
      caption: "No because standard alloy really thought they did something with that friction rate. Our premium stabilizers are here to restore peace and quiet. 🕵️‍♂️🔥",
      hashtags: ["machinery", "drama", "unmasking", "b2btiktok", "industrialmanufacturing", "engineeringfacts"]
    },
    metrics: {
      hookRate: "99.1% (Exposed drama energy)",
      retentionScore: "Mindblown / Shocking",
      expectedShares: "48.9K",
      internThreatLevel: "PR department wants to 'schedule a sync' (Severe)"
    },
    comments: [
      { username: "kelly_procurement", comment: "The drama I didn't know I needed on a Monday morning", likes: "9.2K", avatarColor: "#06B6D4" },
      { username: "tech_reviewer_pro", comment: "Unmasking the true crime of dry industrial hardware: peak cinema.", likes: "7.4K", avatarColor: "#10B981" }
    ]
  }
};

// Helper to execute API calls with exponential backoff and random jitter
async function withRetry<T>(fn: () => Promise<T>, retries = 3, delayMs = 1000): Promise<T> {
  let attempt = 0;
  while (attempt < retries) {
    try {
      return await fn();
    } catch (error: any) {
      attempt++;
      console.warn(`Gemini API call attempt ${attempt} failed:`, error.message || error);
      if (attempt >= retries) {
        throw error;
      }
      // Calculate sleep with exponential backoff + visual jitter
      const sleepTime = delayMs * Math.pow(2, attempt - 1) + Math.random() * 500;
      await new Promise(resolve => setTimeout(resolve, sleepTime));
    }
  }
  throw new Error("All API retries failed");
}

// HELPER: Generate using Gemini if configured, otherwise fallback
async function generateGeminiContent(promptText: string, schema: any) {
  if (!ai) {
    throw new Error("Gemini API not configured");
  }
  
  const callApi = async () => {
    const response = await ai!.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction: `You are the Lead Gen-Z Social Media Strategist for highly traditional, boring B2B companies.
Your job is to take mundane products (ball bearings, logistics routing, industrial valves, pipeline safety, accounting sheets) and turn them into viral TikTok & Reel content.
Use flawless, native Gen-Z grammar, modern brain rot slang (rizz, mewing, locked in, no cap, main character, very demure, very mindful, fell off + ratio, cooked, side-eye, tea spilling, toxic drama, HR speedrun).
Do not sound like a brand playing cool—sound like an elite, witty Gen-Z intern running the account.
Always customize the output precisely based on the requested B2B product/industry and requested style parameters.`,
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    return JSON.parse(response.text.trim());
  };

  return await withRetry(callApi, 3, 1000);
}

// API: Health / status
app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    apiKeyConfigured: isApiKeyConfigured,
    localTime: new Date().toISOString()
  });
});

// API: Generate social video script & metrics
app.post("/api/generate", async (req: Request, res: Response) => {
  const { industry = "Industrial Ball Bearings", trendFormat = "POV", subgenre = "Absurdist Brainrot", productFocus = "" } = req.body;
  
  console.log(`Generating script pattern for: ${industry} | format: ${trendFormat} | subgenre: ${subgenre}`);

  if (!isApiKeyConfigured) {
    // Return high quality fallback tailored to industry if possible
    const template = FALLBACK_SCRIPTS[trendFormat as string] || FALLBACK_SCRIPTS["POV"];
    // Deep clone and customize details slightly
    const tailored = JSON.parse(JSON.stringify(template));
    tailored.isFallback = true;
    tailored.customizedFor = `${industry} (${subgenre})`;
    
    // Adjust slightly based on target industry
    if (industry && industry !== "Industrial Ball Bearings") {
      tailored.script.title = tailored.script.title.replace(/ball bearings|bearings/gi, industry);
      tailored.script.hook = tailored.script.hook.replace(/bearings/gi, industry);
      tailored.script.visualOverlayText = tailored.script.visualOverlayText.replace(/bearings/gi, industry);
      tailored.script.caption = tailored.script.caption.replace(/bearings/gi, industry);
      
      tailored.script.scenes.forEach((scene: any) => {
        scene.visual = scene.visual.replace(/ball bearing|bearing/gi, industry);
        scene.monologue = scene.monologue.replace(/ball bearing|bearing|bearings/gi, industry);
        scene.overlay = scene.overlay.replace(/bearings/gi, industry);
      });
      tailored.hashtags = [industry.toLowerCase().replace(/\s+/g, ""), "b2bmarketing", "corporateirony", "slay"];
    }
    
    res.json(tailored);
    return;
  }

  try {
    const prompt = `Generate a viral Gen-Z TikTok/Reels Script & Mockup Simulation specifically designed for this traditional B2B setup:
    - Industry: "${industry}"
    - Core Trend Format: ${trendFormat}
    - Slang / Subgenre Style: ${subgenre}
    - Specific Product Accent: "${productFocus || 'Generic core product'}"

    Make sure the text overlay is visual, scenes are punchy and quick, the audio description is modern, and we have custom expectation metrics.
    Also, generate 4 hilarious fake Gen-Z TikTok comments (under usernames) reacting enthusiastically to this video.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        script: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A snappy headline or focus concept of the video" },
            hook: { type: Type.STRING, description: "Powerful visual & auditory first 3-second hook statement" },
            visualOverlayText: { type: Type.STRING, description: "Floating text overlay shown at top of the video screen" },
            audioTrack: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Trending TikTok song / sound title with description (e.g. slowed reverb)" },
                description: { type: Type.STRING, description: "Why this audio fits the vibe perfectly" }
              },
              required: ["name", "description"]
            },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sceneNumber: { type: Type.INTEGER },
                  visual: { type: Type.STRING, description: "Highly vivid prompt-style description of what is on screen" },
                  monologue: { type: Type.STRING, description: "Humorous Gen-Z spoken monologue or voiceover narration" },
                  overlay: { type: Type.STRING, description: "Specific short overlay text for this scene (meme-style caps)" },
                  speedRating: { type: Type.STRING, description: "Pacing descriptor, e.g. 'Flash cut (0.5s)' or 'Intense zoom (1s)'" }
                },
                required: ["sceneNumber", "visual", "monologue", "overlay", "speedRating"]
              }
            },
            caption: { type: Type.STRING, description: "Highly ironic, structured post caption with emojis" },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "hook", "visualOverlayText", "audioTrack", "scenes", "caption", "hashtags"]
        },
        metrics: {
          type: Type.OBJECT,
          properties: {
            hookRate: { type: Type.STRING, description: "Estimated stop-scroll rate percentage (e.g., '96.2%')" },
            retentionScore: { type: Type.STRING, description: "Humorous retention appraisal level" },
            expectedShares: { type: Type.STRING, description: "Estimated viral share multiplier" },
            internThreatLevel: { type: Type.STRING, description: "Intern job security rating (humorous warning e.g., 'Warning: Slack message from CEO pending')" }
          },
          required: ["hookRate", "retentionScore", "expectedShares", "internThreatLevel"]
        },
        comments: {
          type: Type.ARRAY,
          description: "4 mock user comments in TikTok styling",
          items: {
            type: Type.OBJECT,
            properties: {
              username: { type: Type.STRING },
              comment: { type: Type.STRING },
              likes: { type: Type.STRING, description: "Like count e.g., '14.5K'" },
              avatarColor: { type: Type.STRING, description: "Tailwind hex color or standard CSS hex string" }
            },
            required: ["username", "comment", "likes", "avatarColor"]
          }
        }
      },
      required: ["script", "metrics", "comments"]
    };

    const payload = await generateGeminiContent(prompt, schema);
    res.json(payload);
  } catch (error: any) {
    console.error("Gemini content generation failed:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI content" });
  }
});

// API: Generate Content Calendar
app.post("/api/generate-calendar", async (req: Request, res: Response) => {
  const { industry = "Industrial Ball Bearings", subgenre = "Absurdist Brainrot" } = req.body;
  
  if (!isApiKeyConfigured) {
    // offline backup calendar
    res.json({
      isFallback: true,
      days: [
        { day: "Monday", trendFormat: "POV Format", conceptName: "Standard vs Premium Alloy Gaslighting", hook: "Who spent $2K on bearings that melt? Side eye.", visualOutline: "A close-up premium bearing basking in holy green ambient glow.", suggestedSound: "Brat electronic loop, speed up + loop", caption: "Procurement is sweating. Grab our frictionless bearings before your machinery starts coughing. ⚙️🔥", viralPotential: "920K Est" },
        { day: "Wednesday", trendFormat: "Corporate Logic vs Reality", conceptName: "The CFO realizes we saved 14% energy costs", hook: "The finance sheet rizz is off the charts.", visualOutline: "Cut between a chaotic party and a corporate spreadsheet highlighting bearing alloy gains.", suggestedSound: "Nostalgic Y2K computer start sounds (hyperpop mix)", caption: "CFO literally approved a budget bump cause the ball bearings are too demure to overheat. Low key boss moves. 📈💅", viralPotential: "1.4M Est" },
        { day: "Friday", trendFormat: "Aggressively Educational", conceptName: "The dark truth about bearing friction", hook: "Bestie... friction is actually toxic.", visualOutline: "Machinist whispers high-stakes secrets next to a high resistance bearing.", suggestedSound: "True crime heart ticking, intense reverb", caption: "Are standard bearings holding back your spindle? Here's the exposed tea about molecular friction. Besties don't let besties run on high resistance steel. 🕵️‍♂️✨", viralPotential: "740K Est" }
      ]
    });
    return;
  }

  try {
    const prompt = `Generate a 3-Day structured viral content expansion plan (Monday, Wednesday, Friday) for:
    - B2B Industry: "${industry}"
    - Target subgenre: "${subgenre}"
    
    For each day, design a fully detailed trend concept focusing on different parts of this mundane B2B sector.
    Keep the humor wittily native.`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        days: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.STRING },
              trendFormat: { type: Type.STRING, description: "POV, Corporate vs Reality, or Aggressively Educational" },
              conceptName: { type: Type.STRING },
              hook: { type: Type.STRING, description: "The visual overlay/speech hook of the day" },
              visualOutline: { type: Type.STRING, description: "Scene staging visual description printable for cameramen" },
              suggestedSound: { type: Type.STRING, description: "Sound recommendation with trending accent" },
              caption: { type: Type.STRING, description: "The ironic caption copy" },
              viralPotential: { type: Type.STRING, description: "Expected views estimation (e.g. '1.5M views')" }
            },
            required: ["day", "trendFormat", "conceptName", "hook", "visualOutline", "suggestedSound", "caption", "viralPotential"]
          }
        }
      },
      required: ["days"]
    };

    const payload = await generateGeminiContent(prompt, schema);
    res.json(payload);
  } catch (error: any) {
    console.error("Gemini calendar generation failed:", error);
    res.status(500).json({ error: error.message || "Failed to generate AI calendar" });
  }
});

// API: Translate Dry Corporate Pitch to Slang
app.post("/api/translate-pitch", async (req: Request, res: Response) => {
  const { industry = "Industrial Ball Bearings", corporatePitch = "" } = req.body;
  
  if (!corporatePitch) {
    res.status(400).json({ error: "Missing corporatePitch" });
    return;
  }

  if (!isApiKeyConfigured) {
    res.json({
      isFallback: true,
      translations: {
        brainrot: `🚨 EMERGENCY MEETING 🚨 standard un-stabilized alloy is literally holding your manufacturing machines back in Ohio. Our low friction series is locking in and mewing with that 14.5% low drag rizz, no cap. Classic bearings fell off + L ratio + touch structural steel. We are too locked in to overheat. 🔥`,
        demure: `Oh, look at this. Very silent. Very demure. We do not rattle, we do not throw metal fragments. We roll with 14.5% reduced resistance. Very mindful of your operational noise constraints. Our team is very respectful of the mechanical engineers. 💅`,
        gossip: `Okay, sip your tea immediately bestie... Regular iron chrome bearings are literal toxic gaslighters. They told you they could support 10K RPM, but they're secretly heating up and seizing. Red flag majorly. That's why we broke up with basic carbon steel and got with our frictionless high-alloy series. Unbothered. 🕵️‍♂️`
      }
    });
    return;
  }

  try {
    const prompt = `Translate this dry, boring corporate pitch from the ${industry} industry into three highly contrasting Gen-Z accents.
    Original Pitch: "${corporatePitch}"

    Deliver exactly three variations:
    1. "Absurdist Brainrot / Rizz" (Uses extreme current internet words, subway surfer ADHD loop logic, mewing, locking in, no cap)
    2. "Very Demure, Very Mindful / Brat" (Classy, whisper elegant, or hyper trendy Brat green aesthetic attitude)
    3. "Messy Drama/Gossip Thriller" (As if exposing toxic behavior, spilling heavy corporate tea, relationship drama style)`;

    const schema = {
      type: Type.OBJECT,
      properties: {
        translations: {
          type: Type.OBJECT,
          properties: {
            brainrot: { type: Type.STRING },
            demure: { type: Type.STRING },
            gossip: { type: Type.STRING }
          },
          required: ["brainrot", "demure", "gossip"]
        }
      },
      required: ["translations"]
    };

    const payload = await generateGeminiContent(prompt, schema);
    res.json(payload);
  } catch (error: any) {
    console.error("Gemini translation failed:", error);
    res.status(500).json({ error: error.message || "Failed to translate corporate pitch" });
  }
});

// API: Generate Content background/illustration image
app.post("/api/generate-image", async (req: Request, res: Response) => {
  const { prompt } = req.body;
  
  if (!prompt) {
    res.status(400).json({ error: "Missing prompt" });
    return;
  }

  if (!isApiKeyConfigured) {
    // Return a nice SVG or colored background mock image
    const sanitized = encodeURIComponent(prompt);
    res.json({
      imageUrl: `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800` // Nice machinist-looking steel warehouse photo
    });
    return;
  }

  try {
    const response = await ai!.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `An aesthetic, eye-catching, highly visual social media image with bold background and no textual elements. Detail: ${prompt}. Modern cinematic colors, dramatic lighting. Perfect for TikTok background template.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16",
        },
      },
    });

    let base64Code: string | null = null;
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Code = part.inlineData.data;
          break;
        }
      }
    }

    if (base64Code) {
      res.json({ imageUrl: `data:image/png;base64,${base64Code}` });
    } else {
      // Unsplash fallback if somehow it returned no image but text
      console.log("No inline image returned from Gemini 2.5 flash image, falling back.");
      res.json({
        imageUrl: `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800`
      });
    }
  } catch (error: any) {
    console.error("Gemini image generation failed:", error);
    // Graceful fallback URL
    res.json({
      imageUrl: `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800`
    });
  }
});


// Vite middleware / production assets handler
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // In Express v4, use get('*')
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started. Accessible at http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Bootstrap failed:", err);
});
