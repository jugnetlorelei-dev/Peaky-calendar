import React, { useState, useEffect } from "react";
import { 
  Flame, 
  Sparkles, 
  Play, 
  Pause, 
  RefreshCw, 
  Calendar, 
  Zap, 
  Copy, 
  Check, 
  Volume2, 
  MessageSquare, 
  Heart, 
  Share2, 
  Smartphone, 
  Briefcase, 
  AlertCircle, 
  CheckCircle,
  TrendingUp,
  User,
  Shuffle,
  Compass,
  ArrowRight
} from "lucide-react";
import { 
  ScriptGenerationResponse, 
  CalendarResponse, 
  TranslationResponse 
} from "./types";

const INDUSTRY_PRESETS = [
  {
    name: "Industrial Ball Bearings",
    vibe: "Mechanical Slag & Steel Rizz",
    desc: "Silent rotary stabilizers preventing friction-induced operational breakdown.",
    icon: "⚙️",
    sampleProduct: "Series-T Titanium Twin-Lock Bearings",
    samplePitch: "Our Series-T titanium twin-lock bearings undergo cold-drawn radial optimization, providing 14.5% less friction than conventional carbon-steel bearings, guaranteeing frictionless performance up to 15,000 RPM."
  },
  {
    name: "Corporate Accounting & Audit",
    vibe: "Tax-Shield Ledger Chaos",
    desc: "Aggressive regulatory balance sheets and write-off stabilization loops.",
    icon: "📊",
    sampleProduct: "Multi-Jurisdictional Tax Exemption Ledger",
    samplePitch: "By integrating double-entry reconciliation ledgers with secure API pipelines, our software automatically structures dynamic asset amortization schedules to legally defer liability through state tax loopholes."
  },
  {
    name: "Cold Chain Logistics & Pallets",
    vibe: "Frictionless Heat-Resistant Wood",
    desc: "High-density thermal structural platforms handling optimal vertical warehouse loads.",
    icon: "📦",
    sampleProduct: "Reinforced Heat-Treated Pine Pallet-9000",
    samplePitch: "Our Grade-A heat-treated southern pine pallets are engineered to withstand up to 4,500 lbs of static vertical load while maintaining moisture resistance below 12% for regulatory compliance in automated refrigeration chambers."
  },
  {
    name: "Industrial Sewage Valves",
    vibe: "Heavy Hydro-Pressure Sludge Shield",
    desc: "High-grade hydraulic non-return cast iron check valves for maximum output security.",
    icon: "🚰",
    sampleProduct: "Double-Flanged High-Ductility Non-Return Valving",
    samplePitch: "Our non-return flanged sludge valves utilize a reinforced neoprene disk seating that prevents dirty fluid backflow at up to 16 bars of pressure, eliminating pipeline hammering and secondary contamination risks."
  },
  {
    name: "Enterprise Compliance & GDPR Manuals",
    vibe: "Bureaucracy Threat Mitigation",
    desc: "Proactive mitigation strategies and regulatory compliance audit frameworks.",
    icon: "🛡️",
    sampleProduct: "GDPR Clause-9 Dynamic Encryption Framework",
    samplePitch: "We deploy an end-to-end homomorphic database architecture that anonymizes customer data nodes in compliance with EU Chapter-5 guidelines to prevent multi-million euro penalization codes during automated audits."
  }
];

const SLANG_SUBGENRES = [
  { id: "Absurdist Brainrot", name: "Brainrot / Rizz & Sigma", desc: "For maximum TikTok speedrun views. Low key unhinged, subway surfer logic, no cap.", emoji: "🧠" },
  { id: "Very Demure", name: "Very Demure, Very Mindful / Brat", desc: "Pure cut aesthetic. Soft spoken whisper-tea or bold brat neon green energy.", emoji: "💅" },
  { id: "Messy Gossip", name: "Messy Gossip / Drama Thriller", desc: "Spilling tea, unmasking toxic behavior, full main character perspective.", emoji: "🕵️‍♂️" },
  { id: "Corporate Shady", name: "Corporate Shady / HR Threat Level", desc: "Deep dry cynicism weaponized to roast typical office workflow formats.", emoji: "💼" }
];

const REEL_FORMATS = [
  { id: "POV", title: "POV Format", subtitle: "Ironic text overlays", desc: "Relatable text floating above standard physical loops." },
  { id: "Corporate vs Reality", title: "Corporate vs Reality", subtitle: "Grandpa vs Gen-Z Vibe", desc: "The mismatch between boring documentation and extreme visual reactions." },
  { id: "Aggressively Educational", title: "Aggressively Educational", subtitle: "High-stakes drama gossip", desc: "Presenting standard machinery metrics as a critical corporate conspiracy thriller." }
];

const INITIAL_MOCK_SCRIPT: ScriptGenerationResponse = {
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
    hashtags: ["engineering", "industrial", "ballbearings", "corporatehumor"]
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
};

const INITIAL_MOCK_CALENDAR: CalendarResponse = {
  days: [
    { day: "Monday", trendFormat: "POV Format", conceptName: "Standard vs Premium Alloy Gaslighting", hook: "Who spent $2K on bearings that melt? Side eye.", visualOutline: "A close-up premium bearing basking in holy green ambient glow.", suggestedSound: "Brat electronic loop, speed up + loop", caption: "Procurement is sweating. Grab our frictionless bearings before your machinery starts coughing. ⚙️🔥", viralPotential: "920K Est" },
    { day: "Wednesday", trendFormat: "Corporate Logic vs Reality", conceptName: "The CFO realizes we saved 14% energy costs", hook: "The finance sheet rizz is off the charts.", visualOutline: "Cut between a chaotic party and a corporate spreadsheet highlighting bearing alloy gains.", suggestedSound: "Nostalgic Y2K computer start sounds (hyperpop mix)", caption: "CFO literally approved a budget bump cause the ball bearings are too demure to overheat. Low key boss moves. 📈💅", viralPotential: "1.4M Est" },
    { day: "Friday", trendFormat: "Aggressively Educational", conceptName: "The dark truth about bearing friction", hook: "Bestie... friction is actually toxic.", visualOutline: "Machinist whispers high-stakes secrets next to a high resistance bearing.", suggestedSound: "True crime heart ticking, intense reverb", caption: "Are standard bearings holding back your spindle? Here's the exposed tea about molecular friction. Besties don't let besties run on high resistance steel. 🕵️‍♂️✨", viralPotential: "740K Est" }
  ]
};

const INITIAL_MOCK_TRANSLATION: TranslationResponse = {
  translations: {
    brainrot: `🚨 EMERGENCY MEETING 🚨 standard un-stabilized alloy is literally holding your manufacturing machines back in Ohio. Our low friction series is locking in and mewing with that 14.5% low drag rizz, no cap. Classic bearings fell off + L ratio + touch structural steel. We are too locked in to overheat. 🔥`,
    demure: `Oh, look at this. Very silent. Very demure. We do not rattle, we do not throw metal fragments. We roll with 14.5% reduced resistance. Very mindful of your operational noise constraints. Our team is very respectful of the mechanical engineers. 💅`,
    gossip: `Okay, sip your tea immediately bestie... Regular iron chrome bearings are literal toxic gaslighters. They told you they could support 10K RPM, but they're secretly heating up and seizing. Red flag majorly. That's why we broke up with basic carbon steel and got with our frictionless high-alloy series. Unbothered. 🕵️‍♂️`
  }
};

export default function App() {
  // Setup core parameters
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_PRESETS[0].name);
  const [customIndustry, setCustomIndustry] = useState("");
  const [productFocus, setProductFocus] = useState(INDUSTRY_PRESETS[0].sampleProduct);
  const [trendFormat, setTrendFormat] = useState("POV");
  const [subgenre, setSubgenre] = useState("Absurdist Brainrot");
  
  // Custom corporate pitch translator state
  const [corporatePitch, setCorporatePitch] = useState(INDUSTRY_PRESETS[0].samplePitch);
  const [translatedData, setTranslatedData] = useState<TranslationResponse>(INITIAL_MOCK_TRANSLATION);
  const [translationTab, setTranslationTab] = useState<"brainrot" | "demure" | "gossip">("brainrot");
  const [translating, setTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  // Core output state
  const [scriptData, setScriptData] = useState<ScriptGenerationResponse>(INITIAL_MOCK_SCRIPT);
  const [loadingScript, setLoadingScript] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [videoBgImage, setVideoBgImage] = useState<string>("https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800");
  const [generatingBg, setGeneratingBg] = useState(false);

  // Content calendar state
  const [calendarData, setCalendarData] = useState<CalendarResponse>(INITIAL_MOCK_CALENDAR);
  const [loadingCalendar, setLoadingCalendar] = useState(false);
  const [calendarError, setCalendarError] = useState<string | null>(null);

  // UI Interactive state
  const [healthStatus, setHealthStatus] = useState({ online: false, checking: true });
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"simulator" | "calendar" | "translator">("simulator");
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [iphonePlaying, setIphonePlaying] = useState(true);

  // Audio simulation beep
  const [audioSimulationTrack, setAudioSimulationTrack] = useState<string | null>(null);

  // Check health and initialize script/calendar fallback initially
  useEffect(() => {
    checkHealth();
  }, []);

  // When industry changes, autofill details
  const handleSelectPreset = (preset: typeof INDUSTRY_PRESETS[0]) => {
    setSelectedIndustry(preset.name);
    setCustomIndustry("");
    setProductFocus(preset.sampleProduct);
    setCorporatePitch(preset.samplePitch);
  };

  const getActiveIndustryName = () => {
    return customIndustry ? customIndustry : selectedIndustry;
  };

  const checkHealth = async () => {
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setHealthStatus({ online: !!data.apiKeyConfigured, checking: false });
    } catch {
      setHealthStatus({ online: false, checking: false });
    }
  };

  // Toast / copy animation
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Generate video script mockup
  const handleGenerateMockup = async (isInitial = false) => {
    setLoadingScript(true);
    setGenerationError(null);
    try {
      const activeIndustry = getActiveIndustryName();
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry: activeIndustry,
          trendFormat,
          subgenre,
          productFocus
        })
      });
      
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || `Failed generation with status code ${response.status}`);
      }
      
      setScriptData(data);
      setCurrentSceneIdx(0);
      
      // Determine basic search context for backdrop
      setVideoBgImage(getFallbackVisual(activeIndustry));
    } catch (err: any) {
      console.error("Failed executing generation code", err);
      setGenerationError(err.message || "Model failed to respond due to current high traffic. Kept cached data.");
    } finally {
      setLoadingScript(false);
    }
  };

  // Generate Image via modern Server-side API
  const handleGenerateVisualImage = async () => {
    if (!scriptData) return;
    setGeneratingBg(true);
    try {
      const activeIndustry = getActiveIndustryName();
      const prompt = `A cyber neon vertical social media template backplate depicting ${activeIndustry} ${productFocus}, high-tech matrix steel, high contrast dark cyan and toxic green ambient colors, extreme graphic speed trails, hyper-detailed`;
      
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (data.imageUrl) {
        setVideoBgImage(data.imageUrl);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingBg(false);
    }
  };

  // Translate pitch
  const handleTranslatePitch = async () => {
    setTranslating(true);
    setTranslationError(null);
    try {
      const response = await fetch("/api/translate-pitch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry: getActiveIndustryName(),
          corporatePitch
        })
      });
      
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || `Translation query failed.`);
      }
      setTranslatedData(data);
    } catch (err: any) {
      console.error(err);
      setTranslationError(err.message || "Translation service temporarily busy. Please try again.");
    } finally {
      setTranslating(false);
    }
  };

  // Generate Content Calendar
  const handleGenerateCalendar = async () => {
    setLoadingCalendar(true);
    setCalendarError(null);
    try {
      const response = await fetch("/api/generate-calendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry: getActiveIndustryName(),
          subgenre
        })
      });
      
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || `Calendar query failed.`);
      }
      setCalendarData(data);
    } catch (err: any) {
      console.error(err);
      setCalendarError(err.message || "Calendar scheduling queue overloaded. Kept fallback schedule active.");
    } finally {
      setLoadingCalendar(false);
    }
  };

  // Quick helper for industry fallbacks backplates
  const getFallbackVisual = (ind: string) => {
    if (ind.toLowerCase().includes("accounting") || ind.toLowerCase().includes("audit")) {
      return "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800";
    }
    if (ind.toLowerCase().includes("logistics") || ind.toLowerCase().includes("pallet")) {
      return "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800";
    }
    if (ind.toLowerCase().includes("valve") || ind.toLowerCase().includes("sewage")) {
      return "https://images.unsplash.com/photo-1542013936693-8848e574047a?auto=format&fit=crop&q=80&w=800";
    }
    if (ind.toLowerCase().includes("compliance") || ind.toLowerCase().includes("gdpr")) {
      return "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800";
    }
    // Default mechanic premium bearing
    return "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800";
  };

  // Auto run generation when changing key variables
  useEffect(() => {
    // Generate unless it is first render where initial fetch takes place
    if (scriptData) {
      handleGenerateMockup();
    }
  }, [trendFormat, subgenre]);

  // Audio simulation playback trigger
  const playFakeBeep = (name: string) => {
    setAudioSimulationTrack(name);
    setTimeout(() => {
      setAudioSimulationTrack(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0A0F1D] text-gray-100 flex flex-col font-sans">
      
      {/* Top Professional Header Bar */}
      <header className="border-b border-gray-800 bg-[#0E1528] sticky top-0 z-50 px-4 py-3.5 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-green-400 via-emerald-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-emerald-500/15 animate-pulse">
              <Flame className="w-5.5 h-5.5 text-black" strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-display font-extrabold text-lg tracking-wide text-white uppercase sm:text-xl">
                  B2B Gen-Z Viral Strategist
                </h1>
                <span className="hidden xs:inline bg-[#39FF14]/10 text-[#39FF14] text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#39FF14]/20 font-bold uppercase tracking-wider">
                  Tier-1 Intern
                </span>
              </div>
              <p className="text-xs text-gray-400">Transforming industrial metrics into pure organic internet gold</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* API Status Flag */}
            <div className="flex items-center gap-2 bg-[#121A30] border border-gray-800 rounded-full px-3 py-1 text-xs">
              {healthStatus.checking ? (
                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-ping" />
              ) : healthStatus.online ? (
                <div className="w-2 h-2 rounded-full bg-[#39FF14] shadow-sm shadow-[#39FF14]" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-red-500" />
              )}
              <span className="text-gray-300 font-mono text-[11px]">
                {healthStatus.checking 
                  ? "Checking Secrets..." 
                  : healthStatus.online 
                    ? "Gemini API Engine Active" 
                    : "Offline Simulation Active"
                }
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* Hero Quick Welcome HUD */}
      <div className="bg-gradient-to-r from-indigo-950/20 via-[#0A0F1D] to-emerald-950/20 border-b border-gray-900 px-4 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-[#39FF14]" />
              <span>Internet Cult-Classic Engineering Studio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              Weaponize irony to make traditional products go culture-feral.
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Why let CRM software and industrial gaskets slumber in dry whitepapers? Inject dopamine-loop hooks, extreme low-drag rizz, and structured unhinged brainrot to lock down high-stakes business engagement on social.
            </p>
          </div>
          
          {/* Quick Stats Display */}
          <div className="grid grid-cols-2 xs:grid-cols-3 md:flex items-center gap-3">
            <div className="bg-[#10172A] border border-gray-800 rounded-xl p-3 text-center min-w-[100px] hover:border-gray-700 transition">
              <span className="block text-2xl font-mono font-black text-[#39FF14]">89.2%</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Hook Retention</span>
            </div>
            <div className="bg-[#10172A] border border-gray-800 rounded-xl p-3 text-center min-w-[100px] hover:border-gray-700 transition">
              <span className="block text-2xl font-mono font-black text-rose-400">Zero</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Cringe Factor</span>
            </div>
            <div className="bg-[#10172A] border border-gray-800 rounded-xl p-3 text-center min-w-[100px] col-span-2 xs:col-span-1 hover:border-gray-700 transition">
              <span className="block text-2xl font-mono font-black text-indigo-400">100%</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Pure Rizz</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Studio Frame Layout */}
      <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Hand Controller (4 cols on desktop) */}
        <section className="lg:col-span-4 space-y-6">
          
          {/* VIBE & INDUSTRY SELECTION CARD */}
          <div id="vibe-card" className="bg-[#10172A] border border-gray-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#39FF14]/5 to-transparent rounded-bl-full pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-4 h-4 text-[#39FF14]" />
              <h3 className="font-display font-bold text-sm tracking-wider text-gray-300 uppercase">
                1. Target Industry Specs
              </h3>
            </div>

            {/* Custom inputs */}
            <div className="space-y-4">
              
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 uppercase font-medium">
                  Select Preset Industry
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {INDUSTRY_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => handleSelectPreset(preset)}
                      className={`text-lg p-2 rounded-lg border text-center transition-all duration-200 ${
                        selectedIndustry === preset.name && !customIndustry
                          ? "bg-gradient-to-tr from-emerald-950 to-indigo-950 border-[#39FF14] text-white shadow-md shadow-[#39FF14]/5 scale-105"
                          : "bg-[#0E1424] hover:bg-[#151D33] border-gray-800 text-gray-400 hover:text-gray-200"
                      }`}
                      title={`${preset.name} - ${preset.desc}`}
                    >
                      {preset.icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Or input custom input */}
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 uppercase font-medium">
                  Or Type Custom Boring Domain
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={customIndustry}
                    onChange={(e) => {
                      setCustomIndustry(e.target.value);
                    }}
                    placeholder="e.g. Concrete Vibrating Rods, Heavy Gasket Sealants"
                    className="w-full bg-[#0E1424] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#39FF14]/70 placeholder-gray-600 transition"
                  />
                  {customIndustry && (
                    <button 
                      onClick={() => setCustomIndustry("")}
                      className="absolute right-2.5 top-2.5 text-[10px] bg-gray-800 px-1.5 py-0.5 rounded text-gray-300 uppercase font-mono hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Product specific focus */}
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 uppercase font-medium">
                  Target Product Specific Variant
                </label>
                <input
                  type="text"
                  value={productFocus}
                  onChange={(e) => setProductFocus(e.target.value)}
                  placeholder="e.g. Premium Grade-H Sealing Lubricant"
                  className="w-full bg-[#0E1424] border border-gray-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#39FF14]/70 placeholder-gray-600 transition"
                />
              </div>

              <div className="mt-2 text-[11px] text-gray-500 bg-[#0A0F1D]/55 p-2.5 rounded-lg border border-gray-800/40">
                <span className="font-semibold text-gray-400">Current Scope Target:</span>{" "}
                <span className="text-[#39FF14] font-mono italic">
                  {getActiveIndustryName()} — {productFocus || "Standard Catalog"}
                </span>
              </div>

            </div>
          </div>

          {/* CHOOSE FORMAT & VIBE DIALS */}
          <div className="bg-[#10172A] border border-gray-800 rounded-2xl p-5 shadow-2xl space-y-4">
            
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#39FF14]" />
              <h3 className="font-display font-bold text-sm tracking-wider text-gray-300 uppercase">
                2. Viral Formats & Slang Sliders
              </h3>
            </div>

            {/* Core Trend Formats choice */}
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-2 uppercase font-medium">
                TikTok Trend Structure
              </label>
              <div className="space-y-2">
                {REEL_FORMATS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setTrendFormat(f.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all relative ${
                      trendFormat === f.id
                        ? "bg-gradient-to-r from-[#17253B] to-[#122F2F] border-emerald-500/80 text-white"
                        : "bg-[#0E1424] border-gray-800 hover:bg-[#141C30]/80 text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-bold text-gray-200">{f.title}</span>
                      <span className="text-[10px] font-semibold text-emerald-400 font-mono bg-emerald-500/10 px-1 py-0.2 rounded">
                        {f.subtitle}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-tight">{f.desc}</p>
                    {trendFormat === f.id && (
                      <div className="absolute right-2.5 bottom-2.5 w-1.5 h-1.5 rounded-full bg-[#39FF14] animate-pulse" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Gen-Z Slang Styles picker */}
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-2 uppercase font-medium">
                Irony Pitch / Subgenre Tuning
              </label>
              <div className="grid grid-cols-2 gap-2">
                {SLANG_SUBGENRES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSubgenre(s.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      subgenre === s.id
                        ? "bg-gradient-to-br from-[#1C1835] to-[#101D38] border-purple-500/80 text-white shadow-md shadow-purple-500/5Scale scale-[1.01]"
                        : "bg-[#0E1424] border-gray-800 hover:bg-[#141C30] text-gray-400"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-base">{s.emoji}</span>
                      <span className="font-bold text-[11px] truncate whitespace-nowrap">{s.id}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-none truncate">{s.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Run generation block */}
            <button
              onClick={() => handleGenerateMockup()}
              disabled={loadingScript}
              className="w-full bg-gradient-to-r from-emerald-500 via-[#39FF14] to-indigo-500 text-black py-3 rounded-xl font-display font-bold text-sm select-none transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 active:translate-y-0.5 filter hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow"
            >
              {loadingScript ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  <span>Synthesizing Slang...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-black text-black" />
                  <span>Generate Video Vibe Script</span>
                </>
              )}
            </button>

          </div>

          {/* SLANG SOUNDBOARD & KEYWORDS PREVIEW */}
          <div className="bg-[#10172A] border border-gray-800 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#39FF14]" />
                <h3 className="font-display font-bold text-sm tracking-wider text-gray-200 uppercase">
                  Slang Dictionary Soundboard
                </h3>
              </div>
              <span className="text-[10px] font-mono text-gray-500 font-bold uppercase">Click simulated sound</span>
            </div>
            
            <p className="text-[11px] text-gray-400 mb-3 leading-snug">
              Armed with current TikTok audio triggers. Click each trend snippet to test simulation pacing.
            </p>

            <div className="space-y-2">
              <button 
                onClick={() => playFakeBeep("Very Demure / Very Mindful")}
                className="w-full bg-[#0E1424] hover:bg-[#16203D] hover:text-white border border-gray-800 rounded-lg p-2 text-left text-xs transition flex justify-between items-center"
              >
                <div>
                  <span className="font-mono text-purple-400 font-bold">\"Very Demure, Very Mindful\"</span>
                  <span className="block text-[10px] text-gray-500">Soft spoken high-corporate restraint alignment</span>
                </div>
                <Play className="w-3 h-3 text-emerald-400 shrink-0" />
              </button>

              <button 
                onClick={() => playFakeBeep("L-Ratio + Fell Off")}
                className="w-full bg-[#0E1424] hover:bg-[#16203D] hover:text-white border border-gray-800 rounded-lg p-2 text-left text-xs transition flex justify-between items-center"
              >
                <div>
                  <span className="font-mono text-[#39FF14] font-bold">\"Fell Off + Ratio + No Rizz\"</span>
                  <span className="block text-[10px] text-gray-500">Melted bearings or unoptimized audits roasted fully</span>
                </div>
                <Play className="w-3 h-3 text-emerald-400 shrink-0" />
              </button>

              <button 
                onClick={() => playFakeBeep("Corporate Phonk Track")}
                className="w-full bg-[#0E1424] hover:bg-[#16203D] hover:text-white border border-gray-800 rounded-lg p-2 text-left text-xs transition flex justify-between items-center"
              >
                <div>
                  <span className="font-mono text-indigo-400 font-bold">\"Slowed + Reverb Phonk Drifting\"</span>
                  <span className="block text-[10px] text-gray-500">Bass-boosted machinery footage trigger sound</span>
                </div>
                <Play className="w-3 h-3 text-emerald-400 shrink-0" />
              </button>
            </div>

            {audioSimulationTrack && (
              <div className="mt-3 bg-emerald-500/10 border border-[#39FF14]/30 rounded-lg p-2.5 text-center text-xs animate-bounce text-[#39FF14] font-mono">
                🎵 Simulated Playback: "{audioSimulationTrack}" with active Gen-Z reverb! Let's cook.
              </div>
            )}
          </div>

        </section>

        {/* Right Hand Work Studio (8 cols on desktop) */}
        <section className="lg:col-span-8 space-y-6">
          
          {/* NAVIGATION TABS */}
          <div className="flex bg-[#10172A] border border-gray-800 rounded-xl p-1 gap-1">
            <button
              onClick={() => setActiveTab("simulator")}
              className={`flex-1 py-3 text-xs font-display font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === "simulator"
                  ? "bg-gradient-to-r from-emerald-600 to-indigo-600 text-white shadow-xl"
                  : "text-gray-400 hover:text-white hover:bg-[#141D35]"
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>TikTok Video Simulation</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("calendar");
                if (!calendarData) {
                  handleGenerateCalendar();
                }
              }}
              className={`flex-1 py-3 text-xs font-display font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === "calendar"
                  ? "bg-gradient-to-r from-emerald-600 to-indigo-600 text-white shadow-xl"
                  : "text-gray-400 hover:text-white hover:bg-[#141D35]"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>3-Day Content Calendar</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("translator");
              }}
              className={`flex-1 py-3 text-xs font-display font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === "translator"
                  ? "bg-gradient-to-r from-emerald-600 to-indigo-600 text-white shadow-xl"
                  : "text-gray-400 hover:text-white hover:bg-[#141D35]"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Snooze Pitch Translator</span>
            </button>
          </div>

          {/* MAIN CONTAINER TABS PANELS */}

          {/* TAB 1: SMARTPHONE VIDEO SIMULATOR */}
          {activeTab === "simulator" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Left iPhone frame (5 cols) */}
              <div className="md:col-span-5 flex flex-col items-center">
                
                <div className="w-full max-w-[270px] aspect-[9/18.5] bg-black rounded-[40px] border-[6px] border-gray-800 relative shadow-2xl flex flex-col overflow-hidden relative select-none">
                  
                  {/* Phone Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-4 bg-gray-800 rounded-full z-40 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-blue-900 ml-3" />
                  </div>

                  {/* Backdrop Visual frame (Image or Theme fallbacks) */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={videoBgImage} 
                      alt="TikTok Vibe Screen" 
                      className="w-full h-full object-cover opacity-65"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                  </div>

                  {/* Live Status Indicators */}
                  <div className="absolute top-8 left-4 right-4 z-10 flex justify-between items-center text-[10px] font-mono text-white tracking-widest font-bold">
                    <span className="bg-red-500 px-1 py-0.2 rounded animate-pulse">LIVE</span>
                    <span className="text-gray-300">9:16 VIBE</span>
                  </div>

                  {/* Right side Reels buttons overlay */}
                  <div className="absolute right-2.5 bottom-28 z-20 flex flex-col items-center gap-4 text-white">
                    
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-[#39FF14] p-0.5 shadow-md">
                        <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs">
                          🎓
                        </div>
                      </div>
                      <span className="text-[9px] text-[#39FF14] font-bold mt-1 font-mono uppercase">CEO</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 cursor-pointer active:scale-95 transition">
                        <Heart className="w-4.5 h-4.5 text-rose-500 fill-rose-500" />
                      </div>
                      <span className="text-[9px] mt-0.5 font-bold font-mono">1.2M</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 cursor-pointer active:scale-95 transition">
                        <MessageSquare className="w-4.5 h-4.5 text-gray-100 fill-gray-100/10" />
                      </div>
                      <span className="text-[9px] mt-0.5 font-bold font-mono">234K</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 cursor-pointer active:scale-95 transition">
                        <Share2 className="w-4.5 h-4.5 text-gray-100" />
                      </div>
                      <span className="text-[9px] mt-0.5 font-bold font-mono">67.1K</span>
                    </div>

                    {/* Spinning disk */}
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 via-pink-400 to-[#39FF14] p-0.5 animate-spin">
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-[10px]">
                        💿
                      </div>
                    </div>

                  </div>

                  {/* BOTTOM REEL INFO SCREEN (Caption & User handle) */}
                  <div className="absolute bottom-4 left-4 right-14 z-20 text-white space-y-2 text-left">
                    <p className="font-mono text-xs text-[#39FF14] font-bold">
                      @boring_b2b_intern {" "}
                      <span className="text-gray-400 font-normal">· Producer</span>
                    </p>
                    
                    <p className="text-[11px] font-sans leading-tight text-gray-100 font-medium">
                      {scriptData?.script?.caption ? (
                        <>
                          {scriptData.script.caption.substring(0, 110)}
                          {scriptData.script.caption.length > 110 ? "..." : ""}
                        </>
                      ) : (
                        "We are too locked in to care about friction rates. Real talk."
                      )}
                    </p>
                    
                    <div className="flex items-center gap-1.5 text-[9px] font-mono text-gray-300 bg-gray-900/60 p-1 rounded backdrop-blur-sm truncate">
                      <span className="text-pink-400 animate-pulse">🎵</span>
                      <span className="truncate">{scriptData?.script?.audioTrack?.name || "Slowed Low-Torque Phonk (01)"}</span>
                    </div>
                  </div>

                  {/* MIDDLE FLOATING TEXT HOOKS SIMULATION */}
                  <div className="absolute inset-x-4 top-1/3 -translate-y-1/2 z-20 flex flex-col items-center text-center px-2 pointer-events-none">
                    
                    {/* Visual Overlay Header */}
                    <div className="bg-[#39FF14] text-black font-display font-extrabold text-xs px-3 py-1.5 rounded-lg uppercase tracking-tight shadow-lg transform rotate-[-2deg] mb-3 animate-pulse border-2 border-black">
                      {scriptData?.script?.visualOverlayText || "POV: CUSTOM ALLOY IS THE TRUTH"}
                    </div>

                    {/* CURRENT ACTIVE SCENE TEXT OR HOOK */}
                    <div className="bg-black/85 text-white font-mono text-[10.5px] p-2.5 rounded-xl border border-gray-800 leading-relaxed shadow-2xl relative w-full">
                      <span className="absolute -top-2 left-3 bg-purple-600 text-white text-[8px] px-1 font-mono rounded">
                        SCENE {currentSceneIdx + 1} ({scriptData?.script?.scenes?.[currentSceneIdx]?.speedRating || "Fast"})
                      </span>
                      <p className="italic text-gray-300 mb-1 font-bold">
                        "{scriptData?.script?.scenes?.[currentSceneIdx]?.overlay || "Standard alloys were literally gaslighting you..."}"
                      </p>
                      <p className="text-[9.5px] text-yellow-300 font-sans border-t border-gray-800/60 pt-1 mt-1 text-center font-semibold">
                        🎙️ voiceover text active
                      </p>
                    </div>

                  </div>

                </div>

                {/* Simulation Scene Steppers Controls */}
                <div className="w-full max-w-[270px] mt-4 flex items-center justify-between gap-1 bg-[#10172A] border border-gray-800 p-2 rounded-xl">
                  <button 
                    onClick={() => {
                      const prev = currentSceneIdx > 0 ? currentSceneIdx - 1 : 0;
                      setCurrentSceneIdx(prev);
                    }}
                    className="p-1 px-2.5 bg-[#0E1424] hover:bg-[#16203D] active:scale-95 transition text-[11px] font-bold rounded-lg border border-gray-800"
                  >
                    Prev
                  </button>
                  <span className="text-[10px] font-mono font-bold text-gray-400">
                    Scene {currentSceneIdx + 1} of {scriptData?.script?.scenes?.length || 3}
                  </span>
                  <button 
                    onClick={() => {
                      const total = scriptData?.script?.scenes?.length || 3;
                      const next = currentSceneIdx < total - 1 ? currentSceneIdx + 1 : 0;
                      setCurrentSceneIdx(next);
                    }}
                    className="p-1 px-2.5 bg-[#0E1424] hover:bg-[#16203D] active:scale-95 transition text-[11px] font-bold rounded-lg border border-gray-800"
                  >
                    Next
                  </button>
                </div>

              </div>

              {/* Middle & Right Content Details (7 cols) */}
              <div className="md:col-span-7 space-y-6">
                
                {generationError && (
                  <div className="bg-amber-950/40 border border-amber-500/30 text-amber-200 p-4 rounded-xl flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold">Gemini Service Temporary Status Notice</p>
                      <p className="text-amber-400 font-mono text-[11px] leading-tight mt-0.5">{generationError}</p>
                      <p className="text-gray-400 mt-1 leading-snug">The local high-performance cached intern script is kept active so your workspace stays fully functional. Click the generation button on the left to retry with dynamic AI.</p>
                    </div>
                  </div>
                )}

                {/* HEADLINE SCRIPT CONTROLLER CONTAINER */}
                <div className="bg-[#10172A] border border-gray-800 rounded-2xl p-5 shadow-xl space-y-4">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800/80 pb-3">
                    <div>
                      <span className="text-[10px] text-emerald-400 font-mono font-bold tracking-widest uppercase">
                        Active B2B Production Draft
                      </span>
                      <h4 className="font-display font-black text-lg text-white">
                        {scriptData?.script?.title || "The frictionless series-T absolute rizz-loop"}
                      </h4>
                    </div>
                    
                    <button
                      onClick={() => handleGenerateVisualImage()}
                      disabled={generatingBg || !scriptData}
                      className="bg-purple-950 hover:bg-purple-900 border border-purple-500/30 text-purple-200 px-3 py-1.5 rounded-xl text-xs font-mono font-bold self-start sm:self-center transition disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {generatingBg ? (
                        <>
                          <RefreshCw className="w-3 h-3 animate-spin" />
                          <span>Drawing...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3 h-3 text-[#39FF14]" />
                          <span>Gen AI Backdrop</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Audiotrack Vibe Info */}
                  <div className="bg-[#0E1424] border border-gray-800/60 rounded-xl p-3 flex items-start gap-2.5">
                    <span className="text-xl">🔥</span>
                    <div>
                      <p className="text-[11px] uppercase font-mono font-bold text-gray-400">Audio Track Sync</p>
                      <p className="text-xs font-bold text-gray-200">{scriptData?.script?.audioTrack?.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5 italic">{scriptData?.script?.audioTrack?.description}</p>
                    </div>
                  </div>

                  {/* SCENE RUNSHEETS DETAIL */}
                  <div className="space-y-3">
                    <p className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                      Video Scene Runsheet (Editable Direction)
                    </p>
                    
                    <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                      {scriptData?.script?.scenes?.map((scene, idx) => (
                        <div 
                          key={scene.sceneNumber}
                          onClick={() => setCurrentSceneIdx(idx)}
                          className={`p-3.5 rounded-xl transition border text-left cursor-pointer ${
                            currentSceneIdx === idx 
                              ? "bg-[#1E2038] border-purple-500/80 shadow-md" 
                              : "bg-[#0E1424] border-gray-800 hover:bg-[#121A30]"
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1 bg-[#090C16] p-1 px-2 rounded">
                            <span className="text-[10px] font-mono font-black text-pink-400 uppercase">
                              Scene {scene.sceneNumber} · {scene.speedRating}
                            </span>
                            <span className="text-[9px] font-mono bg-purple-500/10 text-purple-300 px-1 py-0.2 rounded font-bold uppercase">
                              Click Preview
                            </span>
                          </div>

                          <div className="space-y-1 mt-2 text-xs">
                             <p className="text-gray-200 leading-relaxed font-semibold">
                              <span className="text-emerald-400 font-mono text-[10px] mr-1">SPEAKING VO:</span> 
                              "{scene.monologue}"
                            </p>
                            
                            <p className="text-gray-400 text-[11px] mt-1 italic">
                              <span className="text-purple-400 font-mono text-[10px] not-italic font-bold">VISUAL DIRECTION:</span>{" "}
                              {scene.visual}
                            </p>

                            <p className="text-gray-400 text-[11px] mt-0.5">
                              <span className="text-[#39FF14] font-mono text-[10px] font-bold">MEME OVERLAY CAP:</span>{" "}
                              <span className="bg-black/35 px-1 py-0.2 font-mono text-[10px] border border-gray-800 rounded font-bold text-white">
                                "{scene.overlay}"
                              </span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CAPTION BOX COPIER */}
                  <div className="bg-[#0E1424] border border-gray-800 rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase">
                        Optimized Post Caption 💅
                      </span>
                      <button
                        onClick={() => copyToClipboard(
                          `${scriptData?.script?.caption}\n\n${scriptData?.script?.hashtags?.map(h => `#${h}`).join(" ")}`, 
                          "caption"
                        )}
                        className="text-xs hover:text-white text-gray-400 flex items-center gap-1 transition"
                      >
                        {copiedText === "caption" ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#39FF14]" />
                            <span className="text-[#39FF14] font-mono text-[10px]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="font-mono text-[10.5px]">Copy Post Text</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed bg-[#0A0F1D]/60 p-2.5 rounded border border-gray-800">
                      {scriptData?.script?.caption} <br />
                      <span className="text-indigo-400 mt-1 block">
                        {scriptData?.script?.hashtags?.map(h => `#${h}`).join(" ")}
                      </span>
                    </p>
                  </div>

                </div>

                {/* VIRAL METRICS REPORT BOARD */}
                <div className="bg-gradient-to-br from-[#10172A] to-[#14231E] border border-gray-800 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <h4 className="font-display font-bold text-sm tracking-widest text-[#39FF14] uppercase">
                      Engagement & Risk Scoreboard
                    </h4>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    
                    <div className="bg-[#0E1424] border border-gray-800/80 rounded-xl p-2.5">
                      <span className="block text-[10px] font-mono text-gray-400 uppercase">Stop-Scroll Rate</span>
                      <span className="text-lg font-bold text-white font-mono">{scriptData?.metrics.hookRate || "97.8%"}</span>
                      <div className="w-full bg-gray-800 h-1 rounded-full mt-1.5 overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: "95%" }}></div>
                      </div>
                    </div>

                    <div className="bg-[#0E1424] border border-gray-800/80 rounded-xl p-2.5">
                      <span className="block text-[10px] font-mono text-gray-400 uppercase">Retention Class</span>
                      <span className="text-sm font-bold text-indigo-400 truncate block mt-0.5 font-mono uppercase">
                        {scriptData?.metrics.retentionScore || "Legendary Slay"}
                      </span>
                    </div>

                    <div className="bg-[#0E1424] border border-gray-800/80 rounded-xl p-2.5">
                      <span className="block text-[10px] font-mono text-gray-400 uppercase font-bold">Est. Shares Multipliers</span>
                      <span className="text-lg font-bold text-rose-400 font-mono">
                        {scriptData?.metrics.expectedShares || "34.1K"}
                      </span>
                    </div>

                    <div className="bg-[#18111A] border border-rose-900/30 rounded-xl p-2.5">
                      <span className="block text-[10px] font-mono text-rose-400 uppercase font-black">Intern Threat Level</span>
                      <span className="text-xs font-bold text-yellow-500 font-mono block mt-0.5 leading-tight uppercase">
                        ⚠️ {scriptData?.metrics.internThreatLevel || "Slack Sync Pending"}
                      </span>
                    </div>

                  </div>
                </div>

                {/* MOCK COMMENTS SIMULATOR FEED */}
                <div className="bg-[#10172A] border border-gray-800 rounded-2xl p-5 shadow-lg">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-3">
                    Simulated Viral Interaction Feed 💬
                  </span>
                  
                  <div className="space-y-3">
                    {scriptData?.comments.map((cmt, idx) => (
                      <div key={idx} className="bg-[#0E1424] border border-gray-800/60 p-3 rounded-xl flex items-start gap-2.5">
                        <div 
                          className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-black text-[10px] shrink-0 uppercase"
                          style={{ backgroundColor: cmt.avatarColor || "#EC4899" }}
                        >
                          {cmt.username.substring(0, 2)}
                        </div>
                        <div className="text-xs flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="font-bold text-gray-200">@{cmt.username}</span>
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1 rounded">Vibe Matcher</span>
                          </div>
                          <p className="text-gray-300 leading-relaxed font-sans font-medium">"{cmt.comment}"</p>
                        </div>
                        <div className="flex flex-col items-center justify-center text-gray-400 shrink-0">
                          <Heart className="w-3.5 h-3.5 text-gray-500 hover:text-rose-500" />
                          <span className="text-[9px] font-mono text-gray-500 mt-0.5">{cmt.likes}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB 2: CONTENT CALENDAR ROADMAP */}
          {activeTab === "calendar" && (
            <div className="bg-[#10172A] border border-gray-800 rounded-2xl p-6 shadow-xl space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
                <div>
                  <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#39FF14]" />
                    <span>3-Day High-Viral Campaign Routine</span>
                  </h3>
                  <p className="text-xs text-gray-400">
                    Structured roadmap tailored to optimize traffic for <span className="text-[#39FF14] font-mono italic">{getActiveIndustryName()}</span>
                  </p>
                </div>
                
                <button
                  onClick={() => handleGenerateCalendar()}
                  disabled={loadingCalendar}
                  className="bg-[#0E1424] hover:bg-[#151F3A] border border-gray-800 text-xs text-white px-4 py-2 rounded-xl font-mono font-bold transition flex items-center gap-2"
                >
                  {loadingCalendar ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#39FF14]" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  <span>Re-Generate Weekly Calendar</span>
                </button>
              </div>

              {calendarError && (
                <div className="bg-amber-950/40 border border-amber-500/30 text-amber-200 p-4 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-bold">Gemini Service Temporary Status Notice</p>
                    <p className="text-amber-400 font-mono text-[11px] leading-tight mt-0.5">{calendarError}</p>
                    <p className="text-gray-400 mt-1 leading-snug">The local high-performance scheduled campaign blueprint was kept active so your workspace stays fully functional. Click the button above to retry.</p>
                  </div>
                </div>
              )}

              {loadingCalendar ? (
                <div className="py-20 text-center space-y-4">
                  <div className="w-10 h-10 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-mono text-gray-400">Drafting 3 days of heavy-alloy drama. Hold on bestie...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {calendarData?.days?.map((dayData, idx) => (
                    <div key={idx} className="bg-[#0E1424] border border-gray-800 hover:border-gray-700 rounded-xl p-4.5 space-y-4 flex flex-col justify-between transition relative">
                      
                      {/* Day Label */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-display font-black text-xs text-indigo-400 uppercase px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-900">
                            {dayData.day}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-[#39FF14]">
                            ⚡ {dayData.viralPotential || "1.2M views"}
                          </span>
                        </div>

                        <span className="block text-[10px] font-mono font-semibold text-gray-500 uppercase mt-2">
                          Format: {dayData.trendFormat}
                        </span>
                        
                        <h4 className="text-sm font-extrabold text-white leading-tight">
                          {dayData.conceptName}
                        </h4>
                      </div>

                      {/* Visual instructions mapping */}
                      <div className="bg-[#0A0F1D]/80 border border-gray-800/40 p-3 rounded-lg text-xs space-y-1.5">
                        <p className="text-yellow-400 font-bold leading-tight">
                          <span className="text-[9.5px] uppercase font-mono tracking-wider block text-gray-400">Speech Hook overlay</span>
                          "{dayData.hook}"
                        </p>
                        <p className="text-gray-300 text-[11px] leading-relaxed">
                          <span className="text-[9.5px] uppercase font-mono tracking-wider block text-gray-400">Camera Direction Outline</span>
                          {dayData.visualOutline}
                        </p>
                      </div>

                      {/* Music Recommendation */}
                      <div className="text-[11px] text-gray-400 border-t border-gray-800/40 pt-2.5">
                        <p className="font-semibold text-gray-300">
                          🚀 Recommended Audio: <span className="text-gray-100 italic">{dayData.suggestedSound}</span>
                        </p>
                        <p className="mt-1 leading-snug">
                          <span className="text-[9.5px] font-mono block font-bold text-gray-500 uppercase">Caption Copy</span>
                          {dayData.caption}
                        </p>
                      </div>

                      {/* Action copier */}
                      <div className="pt-2">
                        <button
                          onClick={() => copyToClipboard(
                            `MONDAY VIRAL CAMPAIGN PLANNING\nConcept: ${dayData.conceptName}\nHook: "${dayData.hook}"\nCaption: ${dayData.caption}`, 
                            `cal-${idx}`
                          )}
                          className="w-full bg-[#10172A] hover:bg-[#151E33] text-gray-300 hover:text-white border border-gray-850 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition flex items-center justify-center gap-1.5"
                        >
                          {copiedText === `cal-${idx}` ? (
                            <>
                              <Check className="w-3 h-3 text-[#39FF14]" />
                              <span>Copied Card Details!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Concept Run</span>
                            </>
                          )}
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

              {/* Weekly Motivation Prompt from Creator */}
              <div className="bg-gradient-to-r from-emerald-950/20 via-slate-900 to-indigo-950/20 border border-[#39FF14]/20 rounded-xl p-4 flex items-center gap-4">
                <div className="text-2xl">🎓</div>
                <div className="text-xs">
                  <p className="text-white font-bold mb-0.5">Strategist Note: "If corporate blocks your video, post it anonymously."</p>
                  <p className="text-gray-400 font-medium">B2B algorithmic triggers prefer heavy visual contrast. Try recording closeups with neon filters or holding raw metal alloys in front of a ring light with dramatic slow reverb phonk music playing. You will Low-Key clear the pipeline quota.</p>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: DRY PITCH TRANSLATOR */}
          {activeTab === "translator" && (
            <div className="bg-[#10172A] border border-gray-800 rounded-2xl p-6 shadow-xl space-y-6">
              
              <div>
                <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-400" />
                  <span>"Snooze-fest" Corporate Pitch Slang Translator</span>
                </h3>
                <p className="text-xs text-gray-400">
                  Paste your raw, incredibly dry technical descriptions. Our Lead Intern will synthesize them into absolute internet gold using Gemini representation engines.
                </p>
              </div>

              {translationError && (
                <div className="bg-amber-950/40 border border-amber-500/30 text-amber-200 p-4 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-bold">Gemini Service Temporary Status Notice</p>
                    <p className="text-amber-400 font-mono text-[11px] leading-tight mt-0.5">{translationError}</p>
                    <p className="text-gray-400 mt-1 leading-snug">The local high-performance translation pipeline remains fully active with local translation libraries. Check your connection or retry above.</p>
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-mono font-bold text-gray-400 uppercase">
                    Your Boring Corporate Copy / whitepaper metrics
                  </label>
                  
                  {/* Presets load */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCorporatePitch("Our non-return cast-iron industrial pipe valving uses a secure flanged alignment preventing heavy backflow hammered impact at under 16 bars of static pressure.")}
                      className="text-[9.5px] bg-[#0E1424] border border-gray-800 hover:text-white hover:border-gray-700 p-1 px-2 rounded font-mono"
                    >
                      Preset Valve Pitch
                    </button>
                    <button
                      onClick={() => setCorporatePitch("By incorporating double-entry ledger audits, our enterprise ERP software automates asset amortization routines, decreasing regulatory GDPR manual compliance errors by 55% during high audits.")}
                      className="text-[9.5px] bg-[#0E1424] border border-gray-800 hover:text-white hover:border-gray-700 p-1 px-2 rounded font-mono"
                    >
                      Preset Audit Pitch
                    </button>
                  </div>
                </div>

                <textarea
                  value={corporatePitch}
                  onChange={(e) => setCorporatePitch(e.target.value)}
                  rows={4}
                  placeholder="Paste dry catalog text, e.g. 'Optimized thermal distribution coefficient reduces structural degradation...'"
                  className="w-full bg-[#0E1424] border border-emerald-500/20 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/30 placeholder-gray-600 transition"
                />

                <button
                  onClick={() => handleTranslatePitch()}
                  disabled={translating || !corporatePitch}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/20 text-white select-none py-3 rounded-xl font-display font-extrabold text-xs tracking-wider transition-all duration-200 uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow"
                >
                  {translating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-[#39FF14]" />
                      <span>Synthesizing Slang Translations...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#39FF14]" />
                      <span>Translate snoozefest into Gen-Z gold</span>
                    </>
                  )}
                </button>
              </div>

              {/* Output translation tabs block */}
              {translatedData ? (
                <div className="border border-gray-800 bg-[#0E1424] rounded-2xl p-5 space-y-4">
                  
                  {/* Tabs header selector */}
                  <div className="flex bg-[#0A0F1D] p-1 rounded-xl border border-gray-800/60 max-w-md">
                    <button
                      onClick={() => setTranslationTab("brainrot")}
                      className={`flex-1 text-center py-2 text-[10.5px] font-mono leading-tight font-bold rounded-lg transition ${
                        translationTab === "brainrot"
                          ? "bg-purple-950 text-purple-300 border border-purple-800/50"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      🧠 Absurdist Brainrot
                    </button>
                    <button
                      onClick={() => setTranslationTab("demure")}
                      className={`flex-1 text-center py-2 text-[10.5px] font-mono leading-tight font-bold rounded-lg transition ${
                        translationTab === "demure"
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-800/50"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      💅 Demure & Mindful
                    </button>
                    <button
                      onClick={() => setTranslationTab("gossip")}
                      className={`flex-1 text-center py-2 text-[10.5px] font-mono leading-tight font-bold rounded-lg transition ${
                        translationTab === "gossip"
                          ? "bg-rose-950 text-rose-300 border border-rose-800/50"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      🕵️‍♂️ Gossip drama
                    </button>
                  </div>

                  {/* Vibe description banner */}
                  <div className="text-[11px] text-gray-400 italic bg-[#0A0F1D]/40 p-2.5 rounded-lg border border-gray-800/40">
                    {translationTab === "brainrot" && (
                      <span><strong>Slang Tuning:</strong> Loaded with extreme micro-tempo phrases, Subway Surfer logic, and unhinged rizz adjustments. Perfect for TikTok intern speedruns.</span>
                    )}
                    {translationTab === "demure" && (
                      <span><strong>Slang Tuning:</strong> Classy, whisper elegant, highly respectful of the operation lifecycle, very conscious of operations noise constraint criteria.</span>
                    )}
                    {translationTab === "gossip" && (
                      <span><strong>Slang Tuning:</strong> Exposing normal industrial components for their quiet gaslighting tendencies. Packed with drama and corporate tea spills.</span>
                    )}
                  </div>

                  {/* ACTIVE TAB CONTENT BOX */}
                  <div className="bg-[#0A0F1D] border border-gray-800 p-4 rounded-xl relative">
                    <button
                      onClick={() => copyToClipboard(translatedData?.translations?.[translationTab] || "", "active-translate")}
                      className="absolute right-3 top-3 text-xs text-gray-500 hover:text-white transition flex items-center gap-1"
                    >
                      {copiedText === "active-translate" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#39FF14]" />
                          <span className="text-[#39FF14] text-[10px] font-mono">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-mono">Copy Translation</span>
                        </>
                      )}
                    </button>

                    <p className="text-sm font-sans leading-relaxed text-gray-200 font-medium pr-10 whitespace-pre-wrap pt-2">
                      {translatedData?.translations?.[translationTab]}
                    </p>
                  </div>

                  <div className="text-[10px] font-mono text-gray-500 text-center uppercase">
                    ⚡ Translating powered safely via Gemini 3.5 Flash Model
                  </div>

                </div>
              ) : (
                <div className="border border-dashed border-gray-800 rounded-xl p-10 text-center">
                  <p className="text-xs text-gray-400">Click translated button above to map your corporate catalog metrics here.</p>
                </div>
              )}

            </div>
          )}

        </section>

      </main>

      {/* Footer component */}
      <footer className="bg-[#080B15] border-t border-gray-900 px-4 py-8 mt-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="font-display font-semibold tracking-wider text-gray-400 uppercase">
            👑 Weaponizing B2B Irony Since 2026
          </p>
          <p className="max-w-xl mx-auto leading-relaxed">
            The B2B Gen-Z Viral Strategist application leverages full-stack Node.js server architectures executing `@google/genai` telemetry configurations safely to produce flawless engagement structures.
          </p>
          <p className="font-mono text-[10px] text-gray-600">
            Node: Production Build ready · Standard UTC: 2026-06-01 · Localized: Paris/Europe
          </p>
        </div>
      </footer>

    </div>
  );
}
