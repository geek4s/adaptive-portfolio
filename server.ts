import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI Client as per guidelines to prevent crash on startup if key is missing is handled correctly.
let aiInstance: GoogleGenAI | null = null;
function getGeminiAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("MY_")) {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// Preset Portfolio States depending on viewer persona (Static backups and prompt references)
const PRESETS: Record<string, any> = {
  recruiter: {
    headerTitle: "I build scalable technology that drives measurable business growth.",
    narrationLabel: "DYNAMIC NARRATION FEED - REWRITTEN FOR TALENT ACQUISITION",
    narrationFeed: "The following data highlights project ROI, team leadership, and market impact. All technical specifications have been translated into business value metrics.",
    neuralLedger: {
      description: "Increased fintech platform conversion by 22% through AI-driven transaction categorization.",
      tag: "FINTECH",
      metric1: "ROI: +22% Conv.",
      "metric2": "Stack: PyTorch/React"
    },
    citadelOS: {
      description: "Reduced infrastructure overhead by 35% using automated resource scaling logic.",
      tag: "INFRASTRUCTURE",
      metric1: "OpEx: -35%",
      "metric2": "Stack: Go/K8s"
    },
    mintCommerce: {
      description: "Boosted average order value by 15% with real-time generative upsell engine.",
      tag: "E-COMMERCE",
      metric1: "AOV: +15%",
      "metric2": "Stack: Node/GenAI"
    },
    techStackExplanation: {
      core: "Next.js 14",
      engine: "Gemini Pro",
      logic: "Tailwind / Figma",
      mesh: "Vercel Edge"
    }
  },
  architect: {
    headerTitle: "Technical Architecture & System Performance Matrix.",
    narrationLabel: "DYNAMIC NARRATION FEED - REWRITTEN FOR SYSTEM ARCHITECTS",
    narrationFeed: "The following project data has been re-parsed to focus on stack composition, latency benchmarks, and architectural patterns. All business metrics have been abstracted into technical KPIs.",
    neuralLedger: {
      description: "Built on a distributed microservices mesh. Implemented Redis caching to reduce database I/O by 40%. Stack: Next.js / Go / Redis / PostgreSQL.",
      tag: "STABLE",
      metric1: "DISTRIBUTED MESH",
      metric2: "REDIS L1/L2"
    },
    citadelOS: {
      description: "Automated Kubernetes resource scaling via custom Prometheus metrics. Achieved 99.99% uptime during peak loads. Stack: K8s / Terraform / Go.",
      tag: "SCALED",
      metric1: "KUBERNETES",
      metric2: "PROMETHEUS"
    },
    mintCommerce: {
      description: "Refactored legacy monolith into headless API-first architecture. Optimized React rendering cycles, reducing TBT by 200ms. Stack: React / Node.js / GraphQL.",
      tag: "OPTIMIZED",
      metric1: "HEADLESS API",
      metric2: "TBT OPTIMIZATION"
    },
    techStackExplanation: {
      core: "Next.js 14 + Vercel Edge",
      engine: "Gemini Pro API (RAG System)",
      logic: "React Context / Framer Motion",
      mesh: "PostgreSQL (Prisma ORM)"
    }
  },
  visitor: {
    headerTitle: "I build the bridge between 'How it works' and 'Why it matters'",
    narrationLabel: "SYSTEM INITIALIZATION: CURIOUS_VISITOR",
    narrationFeed: "A multidisciplinary design engineer focused on translating complex technical architectures into intuitive, high-performance user interfaces.",
    neuralLedger: {
      description: "A decentralized intelligence protocol visualized through a real-time reactive grid. Bridging high-latency blockchain data with zero-lag user interactions.",
      tag: "PROJECT_001",
      metric1: "STACK: REACT / RUST",
      "metric2": "INTERFACE: WEBGPU"
    },
    citadelOS: {
      description: "The ultimate command center for secure distributed systems. Prioritizing information density without compromising cognitive load.",
      tag: "PROJECT_002",
      metric1: "STACK: TYPESCRIPT / GO",
      "metric2": "INTERFACE: COMMAND_OS"
    },
    mintCommerce: {
      description: "A hyper-modular headless commerce platform. Architected for speed, built for the next generation of digital assets.",
      tag: "PROJECT_003",
      metric1: "STACK: NEXT.JS / GRAPHQL",
      "metric2": "INTERFACE: HEADLESS_UI"
    },
    techStackExplanation: {
      core: "Next.js 14 + Vercel Edge",
      engine: "Gemini Pro API",
      logic: "React Context / Framer Motion",
      mesh: "PostgreSQL (Prisma ORM)"
    }
  },
  person: {
    headerTitle: "I make super cool computer toys that do magic things!",
    narrationLabel: "EXPLAINED TO A 5-YEAR-OLD",
    narrationFeed: "I use building blocks on my computer to make games and smart helpers. It's like playing with Lego, but on a TV screen!",
    neuralLedger: {
      description: "A smart piggy bank that organizes all your candy and coins using smart robot eyes.",
      tag: "PIGGY_BANK",
      metric1: "LOTS OF TOYS",
      metric2: "Super fast!"
    },
    citadelOS: {
      description: "A castle fort protector that blocks out mean bad guys so your toys stay safe.",
      tag: "SAFE_CASTLE",
      metric1: "NO BAD GUYS",
      metric2: "Always guard!"
    },
    mintCommerce: {
      description: "A pretend store where you can buy digital cookies and stickers instantly.",
      tag: "TOY_STORE",
      metric1: "FREE TREATS",
      metric2: "Click and play!"
    },
    techStackExplanation: {
      core: "Magic blocks",
      engine: "Friendly Robot",
      logic: "Bright Colors",
      mesh: "Invisible Wires"
    }
  },
  teacher: {
    headerTitle: "Translating systemic operations into high school-level educational paradigms.",
    narrationLabel: "SCIENCE TEACHER FORMAT",
    narrationFeed: "Let's treat this portfolio as a cellular organism. The core represents the nucleus, coordinating specialized organelles (projects) to maintain homeostasis and process energy (data) efficiently.",
    neuralLedger: {
      description: "Like a ribosome translating RNA into protein catalysts, this system automatically translates raw unorganized transaction streams into organized data structures.",
      tag: "BIO_SYNTHESIS",
      metric1: "98% ENZYMATIC EFFICIENCY",
      metric2: "Perfect categorization catalysts"
    },
    citadelOS: {
      description: "Acting as the cell membrane, this system dynamically regulates resource passage to protect against osmotic pressure and pathogens (malicious traffic).",
      tag: "MEMBRANE_SHIELD",
      metric1: "HOMEOSTASIS PRESERVED",
      metric2: "99.9% stress resistance"
    },
    mintCommerce: {
      description: "An endothermic reaction engine that accelerates the exchange rate of value molecules across a headless barrier.",
      tag: "CATALYTIC_TRADE",
      metric1: "SPEED OF LIGHT DIFFUSION",
      metric2: "Zero ATP waste reaction"
    },
    techStackExplanation: {
      core: "Organic React Carbon Backbone",
      engine: "Synthesized Gemini Cortex",
      logic: "Osmotic UI Barriers",
      mesh: "Neural Synapse Pipeline"
    }
  },
  engineer: {
    headerTitle: "High-throughput distributed nodes & microservice architectures.",
    narrationLabel: "HIGH-DENSITY ENGINEERING BLUEPRINT",
    narrationFeed: "Engineered with deterministic state machine logic, prioritizing horizontal scaling, low tail-latency, database sharding, and distributed system high-availability.",
    neuralLedger: {
      description: "A distributed ledger backed by Redis cache layers and optimized pipeline batching to resolve lock-contention, processing 10k RPS.",
      tag: "DIST_LEDGER",
      metric1: "10K TRANSACTIONS/SEC",
      metric2: "Concurrency: lock-free"
    },
    citadelOS: {
      description: "Autonomous Kubernetes orchestration daemon employing custom HPA algorithms reacting to load spikes within 500ms.",
      tag: "K8S_DAEMON",
      metric1: "LATENCY: <50ms P99",
      metric2: "Auto-healing: cluster-level"
    },
    mintCommerce: {
      description: "API-first headless commerce stack utilizing GraphQL federation, edge CDN caching primitives, and highly optimized server-side rendering.",
      tag: "FEDERATED_API",
      metric1: "LCP: <0.8 SECONDS",
      metric2: "Hydration: zero-overhead"
    },
    techStackExplanation: {
      core: "Next.js 14 / Edge Runtime",
      engine: "Gemini LLM (Function Calling)",
      logic: "Tailwind CSS Atomic Design",
      mesh: "Multiplexed WebSocket Mesh"
    }
  },
  designer: {
    headerTitle: "Crafting digital experiences through rhythm, whitespace, and layout constraints.",
    narrationLabel: "DESIGN SYSTEM & UX SPECIFICATIONS",
    narrationFeed: "Focusing on typographical hierarchy, cohesive color palettes, visual feedback loops, and frictionless user flows to reduce cognitive load.",
    neuralLedger: {
      description: "A raw information grid structured with elegant spatial symmetry, custom grids, and smooth easing functions that visualize ledger shifts.",
      tag: "SPATIAL_GRID",
      metric1: "INTER-LETTER RATIO: OPTIMAL",
      metric2: "Visual tone: High-tech Swiss"
    },
    citadelOS: {
      description: "A minimalist interface framing complex infrastructure controls, presenting data-dense telemetry cleanly without chaotic clutter.",
      tag: "CLEAN_SURFACE",
      metric1: "COGNITIVE LOAD: -60%",
      metric2: "Typographic contrast: Bold/Mono"
    },
    mintCommerce: {
      description: "A highly fluid headless transaction path centered around intuitive hover states, fast animations, and instant layout responsive transitions.",
      tag: "FLUID_CANVAS",
      metric1: "MICRO-TRANSITIONS: 150ms",
      metric2: "Design values: Pixel-perfect"
    },
    techStackExplanation: {
      core: "Vite / React Reactivity",
      engine: "AI-Assisted Layout Adaptor",
      logic: "Custom Styled Tailwind",
      mesh: "Spring-physics Motion Core"
    }
  },
  entrepreneur: {
    headerTitle: "Disrupting traditional SaaS paradigms to achieve hyper-growth & positive unit economics.",
    narrationLabel: "PITCH DECK DEEP DIVE",
    narrationFeed: "We are laser-focused on shifting our product-led growth (PLG) motion upmarket, scaling our ARR, and establishing defensible AI moats while keeping our burn-rate low.",
    neuralLedger: {
      description: "An AI-powered fintech disruptor creating absolute synergies in corporate spend management. Total addressable market (TAM) is $50B.",
      tag: "DISRUPTOR_SaaS",
      metric1: "MRR GROWTH: 300% MoM",
      metric2: "CAC/LTV Ratio: 1 to 5"
    },
    citadelOS: {
      description: "Unlocking enterprise-grade compliance and military-grade scale of multi-million dollar contracts to guarantee low churn and high land-and-expand.",
      tag: "SERIOUS_MOAT",
      metric1: "NDR: 125% YEARLY",
      metric2: "SOC2 / HIPAA Compliant"
    },
    mintCommerce: {
      description: "The Shopify-killer headless checkout system built to maximize sales conversion velocity and drive insane viral network effect.",
      tag: "UNLIMITED_LTV",
      metric1: "CAC PAYBACK: 2 MONTHS",
      metric2: "Exit potential: IPO"
    },
    techStackExplanation: {
      core: "Pre-IPO Scaled Edge Core",
      engine: "Proprietary AI IP Moat",
      logic: "Conversion-Optimized CSS",
      mesh: "Seed-funded Cloud Database"
    }
  }
};

// API: Health probe
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: Dynamic portfolio translation using Gemini!
app.post("/api/rewrite-portfolio", async (req, res) => {
  const { targetAudience, preset } = req.body;

  // Let the client explicitly request pre-stored layouts instantly
  if (preset && PRESETS[preset]) {
    return res.json({ success: true, data: PRESETS[preset], source: "preset" });
  }

  const audienceText = targetAudience || "curious observer";

  // Check if we can hit the actual Gemini AI client
  const ai = getGeminiAI();

  if (!ai) {
    // If no API key, or it falls back, we synthesize a highly responsive custom copy locally to stay resilient!
    // We match the key words to give an intelligent "mocked" impression of Gemini customization
    const lower = audienceText.toLowerCase();
    let computedData = { ...PRESETS.visitor };

    if (lower.includes("recruit") || lower.includes("hr") || lower.includes("talent") || lower.includes("hire") || lower.includes("job")) {
      computedData = PRESETS.recruiter;
    } else if (lower.includes("engineer") || lower.includes("coder") || lower.includes("dev") || lower.includes("tech")) {
      computedData = PRESETS.engineer;
    } else if (lower.includes("architect")) {
      computedData = PRESETS.architect;
    } else if (lower.includes("teacher") || lower.includes("science")) {
      computedData = PRESETS.teacher;
    } else if (lower.includes("person") || lower.includes("five") || lower.includes("5 year") || lower.includes("child") || lower.includes("kid")) {
      computedData = PRESETS.person;
    } else if (lower.includes("designer") || lower.includes("ux") || lower.includes("design")) {
      computedData = PRESETS.designer;
    } else if (lower.includes("entrepreneur") || lower.includes("entrepreuneur") || lower.includes("founder") || lower.includes("startup") || lower.includes("business")) {
      computedData = PRESETS.entrepreneur;
    } else {
      // Dynamic synthesis for random prompts so user feels the personalization anyway
      computedData = {
        headerTitle: `I design high-impact solutions custom-tailored for a ${audienceText}.`,
        narrationLabel: `DYNAMIC ADAPTATION: ${audienceText.toUpperCase()} PERSPECTIVE`,
        narrationFeed: `Our system successfully initialized and adapted content specifically focusing on requirements relevant to a ${audienceText}. Technical and product details highlighted below.`,
        neuralLedger: {
          description: `Neural Ledger v2 refined for ${audienceText} - proving smart machine learning transaction categorization with high relevance.`,
          tag: "DYNAM_NL",
          metric1: "ROI Relevant",
          metric2: "Stack: PyTorch/React"
        },
        citadelOS: {
          description: `Citadel OS tailored to ${audienceText} - showing secure infrastructure orchestrations under specialized high stress.`,
          tag: "DYNAM_COS",
          metric1: "Scalable Core",
          metric2: "Stack: Go/K8s"
        },
        mintCommerce: {
          description: `Mint Commerce adapted for ${audienceText} - an API first headless sales transaction environment built on speed.`,
          tag: "DYNAM_MINT",
          metric1: "High Performance",
          metric2: "Stack: Node/GenAI"
        },
        techStackExplanation: {
          core: "Next.js 14",
          engine: "Gemini 3.5 AI Engine",
          logic: "Tailwind UI Layout",
          mesh: "Dynamic Core Node"
        }
      };
    }
    return res.json({ success: true, data: computedData, source: "mocked-adaptive" });
  }

  try {
    // Let's call the actual server side Gemini ! Use gemini-3.5-flash for fastest speed and high reasoning.
    const prompt = `
You are an expert Copywriter, Technical Architect and UX designer.
Your task is to rewrite a developer's portfolio data to be single-mindedly compelling specifically for this target professional: "${audienceText}".

The portfolio contains three core products:
1. Neural Ledger v2: A platform with advanced machine learning categorization, distributed mesh, cache layers.
2. Citadel OS: A command center for Kubernetes scaling, multi-cloud clusters, prometheus alerts.
3. Mint Commerce: A headless, API-first, high speed e-commerce checkout and real-time AI upsell recommendation engine.

Rewrite the description, tags, metric titles, and main headings. Return a single cohesive JSON object aligning closely with their values, expectations, and industry jargon.

CRITICAL VOICE & STYLE DIRECTIVES:
Choose the appropriate format based on the nature of "${audienceText}":
1. If "${audienceText}" is "Person", "child", "5 year old", "kid", "dumb", or general non-technical observer: Explain the portfolio and projects in an EXTREMELY simplified, basic, metaphorical 5-year-old format (for example, comparing servers to toy rooms, databases to magic piggy banks, networks to train tracks). Use playful, easy words, and short sentences.
2. If "${audienceText}" is "Teacher", science teacher, educator, or student: Put it in a professional, engaging high-school level science teacher style. Use biological, chemical, physical, or academic analogies (e.g. cellular mitochondria, organic synthesis, enzymes, classroom experiments) to explain systems.
3. If "${audienceText}" is "Engineer", coder, software developer, system engineer, or architect: Describe the portfolio in highly advanced, precise software engineering terminologies (e.g., concurrency, locking, horizontally scaling, low-latency queues, sharding, consensus algos, distributed key-value maps).
4. If "${audienceText}" is "Designer", design, ui/ux, artist, product designer, or visual developer: Explain the elements in a layout-oriented, typeface-sensitive, typography, negative space, aesthetic context emphasizing friction reduction and cognitive loading.
5. If "${audienceText}" is "Entrepreneur", entrepreuneur, founder, business, startup, VC, or CEO: Explain the elements in a funny, slightly satirical yet commercially aggressive startup/business style full of pitch-deck vocabulary, unit economics (MRR, LTV, CAC, hyper-growth, synergizing, series A, disruption, unfair advantages). Make it highly entertaining and business-savvy.

Make sure the output JSON strict structure exactly matches:
{
  "headerTitle": "A concise striking display heading tailored to this reader (Max 14 words)",
  "narrationLabel": "uppercase short label (e.g. SYSTEM_AUDIT or ADAPTED_FEED)",
  "narrationFeed": "A 2-3 sentence elegant narration paragraph detailing what aspect of the engineering pipeline this target audience focuses on.",
  "neuralLedger": {
    "description": "1 sentence description rewritten specifically highlighting factors important to a ${audienceText}",
    "tag": "Short capitalized tag (Max 12 chars)",
    "metric1": "Specific custom metric short text (e.g. AOV: +15% or stable mesh)",
    "metric2": "Secondary custom metric or key tech info"
  },
  "citadelOS": {
    "description": "1 sentence description rewritten specifically highlighting factors important to a ${audienceText}",
    "tag": "Short capitalized tag (Max 12 chars)",
    "metric1": "Specific custom metric short text",
    "metric2": "Secondary custom metric or key tech info"
  },
  "mintCommerce": {
    "description": "1 sentence description rewritten specifically highlighting factors important to a ${audienceText}",
    "tag": "Short capitalized tag (Max 12 chars)",
    "metric1": "Specific custom metric short text",
    "metric2": "Secondary custom metric or key tech info"
  },
  "techStackExplanation": {
    "core": "Short tech stack element line 1",
    "engine": "Short tech stack element line 2",
    "logic": "Short tech stack element line 3",
    "mesh": "Short tech stack element line 4"
  }
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["headerTitle", "narrationLabel", "narrationFeed", "neuralLedger", "citadelOS", "mintCommerce", "techStackExplanation"],
          properties: {
            headerTitle: { type: Type.STRING },
            narrationLabel: { type: Type.STRING },
            narrationFeed: { type: Type.STRING },
            neuralLedger: {
              type: Type.OBJECT,
              required: ["description", "tag", "metric1", "metric2"],
              properties: {
                description: { type: Type.STRING },
                tag: { type: Type.STRING },
                metric1: { type: Type.STRING },
                metric2: { type: Type.STRING }
              }
            },
            citadelOS: {
              type: Type.OBJECT,
              required: ["description", "tag", "metric1", "metric2"],
              properties: {
                description: { type: Type.STRING },
                tag: { type: Type.STRING },
                metric1: { type: Type.STRING },
                metric2: { type: Type.STRING }
              }
            },
            mintCommerce: {
              type: Type.OBJECT,
              required: ["description", "tag", "metric1", "metric2"],
              properties: {
                description: { type: Type.STRING },
                tag: { type: Type.STRING },
                metric1: { type: Type.STRING },
                metric2: { type: Type.STRING }
              }
            },
            techStackExplanation: {
              type: Type.OBJECT,
              required: ["core", "engine", "logic", "mesh"],
              properties: {
                core: { type: Type.STRING },
                engine: { type: Type.STRING },
                logic: { type: Type.STRING },
                mesh: { type: Type.STRING }
              }
            }
          }
        },
        temperature: 0.8
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ success: true, data: parsedData, source: "gemini-ai" });
  } catch (error: any) {
    console.error("Gemini adaptation error:", error);
    // Gracefully fallback to designer preset so the user still gets standard portfolio
    return res.json({
      success: false,
      error: error.message || "Failed to parse stream",
      data: PRESETS.visitor,
      source: "fallback-preset"
    });
  }
});

// Mock connection transmission for Page 4
app.post("/api/transmit-message", (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  // Simulate server-side cryptographic packet compilation
  const successRate = 0.98;
  const isSuccessful = Math.random() < successRate;
  const processingLatency = Math.floor(Math.random() * 45) + 12; // 12ms to 57ms

  return res.json({
    success: isSuccessful,
    latency: `${processingLatency}ms`,
    packetHash: `0x${Buffer.from(name + email + Date.now().toString()).toString("hex").slice(0, 32).toUpperCase()}`,
    timestamp: new Date().toISOString()
  });
});

async function startServer() {
  // Vite assets integration for seamless SPA serving in dev mode, standard routing in prod.
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production build from /dist directory...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio OS server listening on http://localhost:${PORT}`);
  });
}

startServer();
