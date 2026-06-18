import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Folder,
  Layers,
  Sprout,
  Workflow,
  AtSign,
  ArrowRight,
  RefreshCw,
  Cpu,
  Bookmark,
  CheckSquare,
  Activity,
  Send,
  Linkedin,
  Github,
  Twitter,
  Sparkles,
  Wifi,
  Sliders,
  Maximize2
} from "lucide-react";

import { PortfolioData, ViewType, BookItem, SeedItem } from "./types";
import FlowchartSVG from "./components/FlowchartSVG";
import NetworkGraph from "./components/NetworkGraph";
import FrictionHeatmap from "./components/FrictionHeatmap";
import TerminalSimulator from "./components/TerminalSimulator";
import DigitalGardenSeeds from "./components/DigitalGardenSeeds";

// Default preloaded mock portfolio state for immediate layout drawing (and resilient offline fallback)
const LOCAL_FALLBACK_STATES: Record<ViewType, PortfolioData> = {
  recruiter: {
    headerTitle: "I build scalable technology that drives measurable business growth.",
    narrationLabel: "DYNAMIC NARRATION FEED - REWRITTEN FOR TALENT ACQUISITION",
    narrationFeed: "The following data highlights project ROI, team leadership, and market impact. All technical specifications have been translated into business value metrics.",
    neuralLedger: {
      description: "Increased fintech platform conversion by 22% through AI-driven transaction categorization.",
      tag: "FINTECH",
      metric1: "ROI: +22% Conv.",
      metric2: "Stack: PyTorch/React"
    },
    citadelOS: {
      description: "Reduced infrastructure overhead by 35% using automated resource scaling logic.",
      tag: "INFRASTRUCTURE",
      metric1: "OpEx: -35%",
      metric2: "Stack: Go/K8s"
    },
    mintCommerce: {
      description: "Boosted average order value by 15% with real-time generative upsell engine.",
      tag: "E-COMMERCE",
      metric1: "AOV: +15%",
      metric2: "Stack: Node/GenAI"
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
      metric2: "INTERFACE: WEBGPU"
    },
    citadelOS: {
      description: "The ultimate command center for secure distributed systems. Prioritizing information density without compromising cognitive load.",
      tag: "PROJECT_002",
      metric1: "STACK: TYPESCRIPT / GO",
      metric2: "INTERFACE: COMMAND_OS"
    },
    mintCommerce: {
      description: "A hyper-modular headless commerce platform. Architected for speed, built for the next generation of digital assets.",
      tag: "PROJECT_003",
      metric1: "STACK: NEXT.JS / GRAPHQL",
      metric2: "INTERFACE: HEADLESS_UI"
    },
    techStackExplanation: {
      core: "Next.js 14 + Vercel Edge",
      engine: "Gemini Pro API",
      logic: "React Context / Framer Motion",
      mesh: "PostgreSQL (Prisma ORM)"
    }
  },
  custom: {
    headerTitle: "Awaiting audience adaptation protocols.",
    narrationLabel: "STANDBY_MODE",
    narrationFeed: "Input your custom audience persona at the top to compile a tailor-made translation of this entire portfolio with Gemini AI.",
    neuralLedger: {
      description: "Neural Ledger analyzes financial/blockchain and machine learning categorization data.",
      tag: "STANDBY",
      metric1: "Metric Pending",
      metric2: "Stack: React"
    },
    citadelOS: {
      description: "Citadel OS manages infrastructure clusters, monitoring alerts, and container operations.",
      tag: "STANDBY",
      metric1: "Metric Pending",
      metric2: "Stack: Go/K8s"
    },
    mintCommerce: {
      description: "Mint Commerce processes headless transactions and generative AI recommendation routines.",
      tag: "STANDBY",
      metric1: "Metric Pending",
      metric2: "Stack: Node"
    },
    techStackExplanation: {
      core: "Next.js 14",
      engine: "Gemini Pro Engine",
      logic: "React Context",
      mesh: "PostgreSQL"
    }
  }
};

const CUSTOM_AUDIENCE_FALLBACKS: Record<string, PortfolioData> = {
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

const GATE_PERSONAS = [
  {
    id: "recruiter",
    label: "Recruiter",
    name: "RECRUITER",
    actionLine1: "BUSINESS",
    actionLine2: "OUTCOMES."
  },
  {
    id: "architect",
    label: "Architect",
    name: "SYSTEMS ARCHITECT",
    actionLine1: "THE TECHNICAL",
    actionLine2: "DEEP DIVE."
  },
  {
    id: "visitor",
    label: "Visitor",
    name: "CURIOUS VISITOR",
    actionLine1: "THE DESIGN",
    actionLine2: "EXPERIENCE."
  },
  {
    id: "custom",
    label: "Custom",
    name: "CUSTOM ROLE",
    actionLine1: "MY UNIQUE",
    actionLine2: "SPECIFICATIONS."
  }
];

export default function App() {
  // Navigation tabs (0: Portfolio OS, 1: Digital Garden, 2: Lab / Systems, 3: Connect)
  const [activeTab, setActiveTab] = useState<number>(0);

  // Introductory Gate Screen states
  const [isSystemInitialized, setIsSystemInitialized] = useState<boolean>(false);
  const [gatePersonaIdx, setGatePersonaIdx] = useState<number>(0);
  const [isBooting, setIsBooting] = useState<boolean>(false);
  const [bootProgress, setBootProgress] = useState<number>(0);
  const [bootLog, setBootLog] = useState<string>("");
  const [customGateInput, setCustomGateInput] = useState<string>("");

  // Portfolio-specific states
  const [activeView, setActiveView] = useState<ViewType>("visitor");
  const [customAudience, setCustomAudience] = useState<string>("");
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(LOCAL_FALLBACK_STATES.visitor);
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compilationSource, setCompilationSource] = useState<string>("preset");

  // Parse inline custom typed values for the pink card
  const getCustomLines = () => {
    if (!customGateInput.trim()) {
      return { line1: "MY UNIQUE", line2: "SPECIFICATIONS." };
    }
    const words = customGateInput.trim().toUpperCase().split(" ");
    if (words.length === 1) {
      return { line1: words[0], line2: "MATRIX." };
    }
    const line1 = words[0];
    const line2 = words.slice(1).join(" ") + ".";
    return { line1, line2 };
  };

  // Systems lab-specific states
  const [labSubTab, setLabSubTab] = useState<"modular" | "cognitive">("modular");
  const [currentDemoStep, setCurrentDemoStep] = useState<number>(1);

  // Digital Garden-specific states
  const [seedIndex, setSeedIndex] = useState<number>(1);
  const [readingList, setReadingList] = useState<BookItem[]>([
    {
      title: "The Design of Everyday Things",
      author: "Don Norman",
      quote: "Design is really an act of communication, which means having a deep understanding of the person with whom the designer is communicating."
    },
    {
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      quote: "Nothing in life is as important as you think it is, while you are thinking about it. We are prone to overestimate how easily we understand systems."
    },
    {
      title: "A Pattern Language",
      author: "Christopher Alexander",
      quote: "Towns and buildings will never be able to come alive, unless they are made by people who are themselves alive, using simple structural codes."
    }
  ]);
  const [activeBookIdx, setActiveBookIdx] = useState<number | null>(0);

  // Connect form submission states
  const [senderName, setSenderName] = useState<string>("");
  const [senderEmail, setSenderEmail] = useState<string>("");
  const [senderMessage, setSenderMessage] = useState<string>("");
  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState<boolean | null>(null);
  const [transmissionFeedback, setTransmissionFeedback] = useState<any>(null);
  const [totalTransmissions, setTotalTransmissions] = useState<number>(0);

  // Time tracker for UTC dashboard clock
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    // Keep a beautiful real-time Clock ticking (UTC to match slide aesthetics)
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace("GMT", "UTC"));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Register hotkey handler for instant Gen Z interactive perspective compilation
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      // Ignore if currently typing in input or textareas
      const target = e.target as HTMLElement;
      if (target && (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.getAttribute("contenteditable") === "true"
      )) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "r") {
        adaptPortfolio("recruiter");
      } else if (key === "a" || key === "s") {
        adaptPortfolio("architect");
      } else if (key === "v") {
        adaptPortfolio("visitor");
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, [customAudience]);

  // Handler: Initialize the digital core with custom compilation metrics
  const handleInitializeSystem = async () => {
    setIsBooting(true);
    setBootProgress(0);

    const selectedPersona = GATE_PERSONAS[gatePersonaIdx];
    const targetView = selectedPersona.id as ViewType;
    const targetAudienceStr = selectedPersona.id === "custom" 
      ? (customGateInput.trim() || "Creative Portfolio Enthusiast") 
      : "";

    if (selectedPersona.id === "custom") {
      setCustomAudience(targetAudienceStr);
    }

    const logs = [
      "LOADING SYSTEM CHASSIS...",
      "CONNECTING PERSISTENT RETRIEVAL MESH...",
      `CONFIGURING TRANSLATOR ROUTE FOR ${selectedPersona.name}...`,
      selectedPersona.id === "custom" ? "RUNNING GENERATIVE AGENT OVERWRITE..." : "RETRIEVING PRE-COMPILED SCHEMA SPECIFICATIONS...",
      "DRAFTING HIGH-DENSITY INTERFACE SCHEMATICS...",
      "PORTFOLIO_OS CORE OPERATIONAL."
    ];

    let currentLogIndex = 0;
    setBootLog(logs[0]);

    // Initiate compilation process
    await adaptPortfolio(targetView, targetAudienceStr);

    const interval = setInterval(() => {
      setBootProgress(prev => {
        const next = Math.min(prev + 4, 100);
        
        const logIndex = Math.min(Math.floor(next / 18), logs.length - 1);
        if (logIndex !== currentLogIndex) {
          currentLogIndex = logIndex;
          setBootLog(logs[logIndex]);
        }

        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsSystemInitialized(true);
            setIsBooting(false);
          }, 400);
        }
        return next;
      });
    }, 80);
  };

  // Handler: Adapt portfolio dynamically matching client or server presets
  const adaptPortfolio = async (view: ViewType, forceAudience?: string) => {
    setActiveView(view);
    
    // Dispatch sequential presentation telemetry states to animate in-action
    // Step 1: Set the Stage (The Setup - Standby state)
    window.dispatchEvent(new CustomEvent('telemetry-demo', { detail: { step: 1 } }));
    
    // Step 2: Trigger the Action (The Catalyst state)
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('telemetry-demo', { detail: { step: 2 } }));
    }, 400);

    // Step 3: Direct Eyes to Map (The Climax - node travel)
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('telemetry-demo', { detail: { step: 3 } }));
    }, 1500);

    // Step 4: Show the Result (The Proof - success validation print)
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('telemetry-demo', { detail: { step: 4 } }));
    }, 3200);
    
    if (view !== "custom" && !forceAudience) {
      setPortfolioData(LOCAL_FALLBACK_STATES[view]);
      setCompilationSource("preset");
      return;
    }

    const audiencePrompt = forceAudience || customAudience;
    if (!audiencePrompt.trim()) return;

    setIsCompiling(true);
    setPortfolioData(LOCAL_FALLBACK_STATES.custom); // Clear elements temporarily to show loading progression

    // Check for high-fidelity client-side preset compilation fallback
    const lowerPrompt = audiencePrompt.toLowerCase();
    let clientFallback = null;
    if (lowerPrompt.includes("person") || lowerPrompt.includes("five") || lowerPrompt.includes("5 year") || lowerPrompt.includes("child") || lowerPrompt.includes("kid") || lowerPrompt.includes("dumb") || lowerPrompt === "people") {
      clientFallback = CUSTOM_AUDIENCE_FALLBACKS.person;
    } else if (lowerPrompt.includes("teacher") || lowerPrompt.includes("science") || lowerPrompt.includes("educator") || lowerPrompt.includes("school")) {
      clientFallback = CUSTOM_AUDIENCE_FALLBACKS.teacher;
    } else if (lowerPrompt.includes("engineer") || lowerPrompt.includes("coder") || lowerPrompt.includes("dev") || lowerPrompt.includes("tech") || lowerPrompt.includes("software")) {
      clientFallback = CUSTOM_AUDIENCE_FALLBACKS.engineer;
    } else if (lowerPrompt.includes("designer") || lowerPrompt.includes("ux") || lowerPrompt.includes("design") || lowerPrompt.includes("artist") || lowerPrompt.includes("visual")) {
      clientFallback = CUSTOM_AUDIENCE_FALLBACKS.designer;
    } else if (lowerPrompt.includes("entrepreneur") || lowerPrompt.includes("entrepreuneur") || lowerPrompt.includes("founder") || lowerPrompt.includes("startup") || lowerPrompt.includes("business") || lowerPrompt.includes("vc") || lowerPrompt.includes("ceo")) {
      clientFallback = CUSTOM_AUDIENCE_FALLBACKS.entrepreneur;
    }

    if (clientFallback) {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setPortfolioData(clientFallback);
      setCompilationSource("model-synthesis");
      setIsCompiling(false);
      return;
    }

    try {
      const response = await fetch("/api/rewrite-portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetAudience: audiencePrompt })
      });
      const data = await response.json();
      if (data.success) {
        setPortfolioData(data.data);
        setCompilationSource(data.source);
      } else {
        // Fallback to locally synthesized values if request failed
        setPortfolioData(data.data || LOCAL_FALLBACK_STATES.visitor);
        setCompilationSource("mock-adaptive-fallback");
      }
    } catch (err) {
      console.error("Adaptation request failed", err);
      // Soft resilient fallback
      setPortfolioData(LOCAL_FALLBACK_STATES.visitor);
      setCompilationSource("offline-resilient-core");
    } finally {
      setIsCompiling(false);
    }
  };

  // Handler: Submit message transmission packet
  const handleTransmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail) return;

    setIsTransmitting(true);
    setTransmissionSuccess(null);

    try {
      const response = await fetch("/api/transmit-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          message: senderMessage
        })
      });
      const data = await response.json();
      if (data.success) {
        setTransmissionSuccess(true);
        setTransmissionFeedback(data);
        setTotalTransmissions(prev => prev + 1);
        // Clear forms on success
        setSenderName("");
        setSenderEmail("");
        setSenderMessage("");
      } else {
        setTransmissionSuccess(false);
      }
    } catch (err) {
      setTransmissionSuccess(false);
    } finally {
      setIsTransmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-black font-sans selection:bg-[#ffd5e1] flex flex-col justify-between">
      
      {/* 1. TOP HEADER BAND (Universal to all sub-screens) */}
      <header className="border-b-2 border-black sticky top-0 bg-[#fcf9f8]/95 z-45 backdrop-blur px-4 md:px-8 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div className="flex items-center space-x-3">
          <span className="font-heading font-extrabold text-lg tracking-wider bg-black text-[#fcf9f8] px-2 py-0.5 select-none rounded-none">
            PORTFOLIO_OS
          </span>
          <span className="font-mono text-[10px] text-zinc-500 hidden sm:inline px-2 py-1 bg-neutral-100 rounded border border-neutral-300">
            SYS_v2.4.0
          </span>
          {isSystemInitialized && (
            <motion.button
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsSystemInitialized(false);
                setActiveTab(0);
              }}
              className="bg-[#ffd5e1] hover:bg-black hover:text-[#ffd5e1] border-2 border-black px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-px hover:translate-y-px rounded-none"
              title="Return to the start welcome screen"
            >
              <span>&larr; GO TO START PAGE</span>
            </motion.button>
          )}
        </div>

        {/* Dynamic telemetry information */}
        <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center space-x-1.5 font-mono text-[10px] text-zinc-600 font-bold">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span>SYSTEM STATE: {isSystemInitialized ? "LIVE_CORE" : "GATEWAY"}</span>
          </div>
          <span className="font-mono text-[11px] text-black font-medium pr-1 select-none">
            {currentTime || "CONNECTING..."}
          </span>
        </div>
      </header>

      {/* 2. CORE VIEWPORT CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-8 pb-32">
        <AnimatePresence mode="wait">
          
          {/* TAB 0: PORTFOLIO MAIN WINDOW */}
          {activeTab === 0 && (
            !isSystemInitialized ? (
              isBooting ? (
                // BOOT SEQUENCE CHASSIS
                <motion.div
                  key="booting-screen"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[60vh] flex flex-col justify-center items-center py-12 md:py-24"
                >
                  <div className="w-full max-w-sm space-y-4 px-4">
                    <div className="flex justify-between items-end font-mono text-[9px] text-[#765660] font-bold">
                      <span className="uppercase tracking-widest animate-pulse">&gt; {bootLog}</span>
                      <span>{bootProgress}%</span>
                    </div>
                    <div className="w-full border-2 border-black h-4 bg-white p-0.5">
                      <div
                        className="h-full bg-black transition-all duration-75"
                        style={{ width: `${bootProgress}%` }}
                      />
                    </div>
                    <div className="p-3 bg-[#1c1b1b] text-neutral-400 border-2 border-black font-mono text-[8px] text-left space-y-1.5 h-24 overflow-hidden leading-snug select-none">
                      <div className="text-emerald-400 font-bold">&gt;&gt; PORTFOLIO_OS BOOT INITIALIZER v2.4.0</div>
                      {bootProgress > 15 && <div className="text-zinc-500">&gt; MEM_MAP: allocated core registers at 0x3000</div>}
                      {bootProgress > 35 && <div className="text-zinc-400">&gt; STACK: compiled standard routing layers</div>}
                      {bootProgress > 60 && <div className="text-zinc-300">&gt; COMPILER: executing deep translation query...</div>}
                      {bootProgress > 80 && <div className="text-white">&gt; TELEMETRY: successfully synced pipeline nodes</div>}
                      <div className="text-zinc-600 animate-pulse">&gt; sync active...</div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                // INTRO GATE CHASSIS
                <motion.div
                  key="intro-screen"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="min-h-[65vh] flex flex-col justify-end py-10 md:py-16 relative"
                >
                  {/* Wireframe Cube */}
                  <svg className="w-32 h-32 text-neutral-600 hidden md:block absolute bottom-24 right-4 pointer-events-none select-none opacity-20" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                    <polygon points="50,15 85,35 85,75 50,95 15,75 15,35" stroke="black" strokeWidth="1.5" />
                    <line x1="50" y1="15" x2="50" y2="95" stroke="black" strokeWidth="1.5" />
                    <line x1="50" y1="55" x2="15" y2="35" stroke="black" strokeWidth="1.5" />
                    <line x1="50" y1="55" x2="85" y2="35" stroke="black" strokeWidth="1.5" />
                  </svg>

                  <div className="space-y-6 max-w-sm md:max-w-md">
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.4 }}
                      className="font-heading font-extrabold text-[#000000] text-[42px] md:text-[60px] leading-[0.95] uppercase tracking-tighter"
                    >
                      HI. WHO<br />ARE YOU?
                    </motion.h1>

                    {/* THE PINK INTERACTIVE BUTTON/CARD */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setGatePersonaIdx(prev => (prev + 1) % GATE_PERSONAS.length)}
                      className="bg-[#ffd5e1] border-2 border-black p-5 cursor-pointer select-none transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative w-full max-w-xs md:max-w-sm"
                    >
                      <div className="text-[9px] font-mono font-bold tracking-wider text-zinc-600 mb-4 flex justify-between items-center">
                        <span>[ WORD FOR AUDIENCE ]</span>
                        <span className="text-[8px] bg-black text-[#ffd5e1] px-1 py-0.5 animate-pulse rounded-none animate-bounce font-mono">
                          CLICK TO CYCLE
                        </span>
                      </div>

                      <div className="font-heading font-extrabold text-[20px] md:text-[23px] tracking-tight text-black leading-[1.1] uppercase">
                        I'M {GATE_PERSONAS[gatePersonaIdx].name}.<br />
                        SHOW ME<br />
                        {GATE_PERSONAS[gatePersonaIdx].id === "custom" ? (
                          <>
                            {getCustomLines().line1}<br />
                            {getCustomLines().line2}
                          </>
                        ) : (
                          <>
                            {GATE_PERSONAS[gatePersonaIdx].actionLine1}<br />
                            {GATE_PERSONAS[gatePersonaIdx].actionLine2}
                          </>
                        )}
                        <span className="inline-block w-[3px] h-[20px] bg-black ml-1 animate-pulse relative -top-0.5"></span>
                      </div>
                    </motion.div>

                    {/* Custom Input Field when custom choice is selected */}
                    <AnimatePresence>
                      {GATE_PERSONAS[gatePersonaIdx].id === "custom" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="w-full max-w-xs md:max-w-sm pt-1"
                        >
                          <input
                            type="text"
                            placeholder="TYPE TARGET JOB ROLE... (e.g. CMO, VC Associate)"
                            value={customGateInput}
                            onChange={(e) => setCustomGateInput(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full bg-white text-black border-2 border-black p-3.5 font-mono text-xs focus:outline-none focus:bg-[#ffd5e1]/10 leading-none"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Persona selector tabs / indicator dots for clearer tactile clicks */}
                    <div className="flex flex-wrap gap-1.5 w-full max-w-xs md:max-w-sm pt-1">
                      {GATE_PERSONAS.map((p, idx) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setGatePersonaIdx(idx);
                            if (p.id !== "custom") {
                              setCustomGateInput("");
                            }
                          }}
                          className={`flex-1 py-2 px-1 border-2 text-[8px] md:text-[9px] font-mono uppercase font-bold transition rounded-none ${
                            gatePersonaIdx === idx 
                              ? "bg-black text-[#ffd5e1] border-black" 
                              : "bg-white text-zinc-500 border-neutral-300 hover:border-black hover:text-black"
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>

                    {/* THE MAIN ACTION BUTTON TO BOOT/INITIALIZE */}
                    <div className="pt-2 max-w-xs md:max-w-sm">
                      <button
                        onClick={handleInitializeSystem}
                        className="w-full bg-black text-[#ffd5e1] border-2 border-black py-4 px-6 font-heading font-extrabold text-xs uppercase tracking-widest hover:bg-[#ffd5e1] hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-px transition duration-150 flex items-center justify-center space-x-2"
                      >
                        <span>INITIALIZE PORTFOLIO_OS &rarr;</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            ) : (
              // DASHBOARD VIEW CONTAINERS
              <motion.div
                key="tab-portfolio"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                
                {/* Persona Selection Panel */}
                <div className="bg-[#fcf9f8] border-2 border-black p-4 select-none relative">
                  <span className="absolute -top-3 left-4 bg-[#fcf9f8] border-x border-black px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-600 uppercase">
                    Persona Adaptor Engine
                  </span>
                  
                  <button
                    onClick={() => {
                      setIsSystemInitialized(false);
                      setActiveTab(0);
                    }}
                    className="absolute -top-3 right-4 bg-[#ffd5e1] hover:bg-black hover:text-[#ffd5e1] border-2 border-black px-2.5 py-0.5 font-mono text-[9px] font-black text-black transition cursor-pointer flex items-center space-x-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-y-px rounded-none"
                  >
                    <span>&larr; BACK TO WELCOME SCREEN</span>
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 pt-2">
                    <button
                      onClick={() => adaptPortfolio("recruiter")}
                      className={`p-3 font-mono text-[11px] font-bold border-2 text-center uppercase tracking-wider transition duration-150 ${
                        activeView === "recruiter"
                          ? "bg-black text-[#ffd5e1] border-black"
                          : "bg-transparent border-neutral-300 text-neutral-600 hover:border-black hover:text-black"
                      }`}
                    >
                      [ M1 / Recruiter HR ]
                    </button>
                    <button
                      onClick={() => adaptPortfolio("architect")}
                      className={`p-3 font-mono text-[11px] font-bold border-2 text-center uppercase tracking-wider transition duration-150 ${
                        activeView === "architect"
                          ? "bg-black text-[#ffd5e1] border-black"
                          : "bg-transparent border-neutral-300 text-neutral-600 hover:border-black hover:text-black"
                      }`}
                    >
                      [ M2 / Systems Architect ]
                    </button>
                    <button
                      onClick={() => adaptPortfolio("visitor")}
                      className={`p-3 font-mono text-[11px] font-bold border-2 text-center uppercase tracking-wider transition duration-150 ${
                        activeView === "visitor"
                          ? "bg-black text-[#ffd5e1] border-black"
                          : "bg-transparent border-neutral-300 text-neutral-600 hover:border-black hover:text-black"
                      }`}
                    >
                      [ M3 / Curious Visitor ]
                    </button>
                    
                    {/* Custom user prompt adaptor */}
                    <button
                      onClick={() => adaptPortfolio("custom")}
                      className={`p-3 font-mono text-[11px] font-bold border-2 text-center uppercase tracking-wider transition duration-150 ${
                        activeView === "custom"
                          ? "bg-black text-[#ffd5e1] border-black"
                          : "bg-transparent border-neutral-300 text-neutral-600 hover:border-black hover:text-black"
                      }`}
                    >
                      [ M4 / Custom Audience ]
                    </button>
                  </div>

                  {/* Inline Prompting Input Form */}
                  <AnimatePresence>
                    {activeView === "custom" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden mt-4 pt-4 border-t border-dashed border-neutral-300"
                      >
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            adaptPortfolio("custom");
                          }}
                          className="flex flex-col sm:flex-row gap-2"
                        >
                          <div className="relative flex-grow">
                            <input
                              type="text"
                              placeholder="Type target job role or specific audience persona (e.g. Creative Venture Capitalist, Hardware Hacker, CTO)..."
                              value={customAudience}
                              onChange={(e) => setCustomAudience(e.target.value)}
                              className="w-full bg-[#fcf9f8] text-black border-2 border-black p-3 font-mono text-xs focus:outline-none focus:bg-[#ffdad6]/20 transition pr-10"
                              disabled={isCompiling}
                            />
                            <Sparkles className="absolute right-3 top-3.5 w-4 h-4 text-[#765660] animate-pulse" />
                          </div>
                          <button
                            type="submit"
                            disabled={isCompiling || !customAudience.trim()}
                            className={`px-5 py-3 font-mono text-xs uppercase font-extrabold tracking-widest border-2 transition ${
                              isCompiling || !customAudience.trim()
                                ? "border-neutral-300 text-zinc-400 bg-neutral-100 cursor-not-allowed"
                                : "border-black bg-[#ffd5e1] hover:bg-black hover:text-[#ffd5e1] active:translate-y-px"
                            }`}
                          >
                            {isCompiling ? "COMPILING..." : "Adapt View"}
                          </button>
                        </form>
                        <div className="text-[10px] text-zinc-500 font-mono mt-2 pl-1 flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 bg-[#765660] rounded-full"></span>
                          <span>Triggers server-side translation pipelines linking Gemini 3.5 models to the structural DOM elements.</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              {/* DYNAMIC PORTFOLIO CONTENT STAGE */}
              <div className="min-h-[400px] border-2 border-black bg-white p-6 md:p-10 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px]"></div>
                
                {/* Loader Overlay */}
                <AnimatePresence>
                  {isCompiling && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-[#fcf9f8]/95 z-40 flex flex-col items-center justify-center p-6 text-center"
                    >
                      <div className="max-w-md w-full space-y-6">
                        <FlowchartSVG glowColor="#ffd5e1" isProcessing={true} />
                        <div className="space-y-2 mt-4">
                          <div className="font-mono text-xs uppercase font-bold tracking-widest text-[#765660] flex items-center justify-center space-x-2">
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>GEMINI_AI adapt_core_narration_matrix</span>
                          </div>
                          <p className="text-zinc-500 font-mono text-[10px]">
                            Updating schema mappings... Modifying content specifiers for standard viewport grids. Please hold transceiver active.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Main Heading Text */}
                <div className="space-y-6 max-w-4xl" id="portfolio-main-display">
                  <div className="flex items-center space-x-2.5">
                    <span className="font-mono text-[10px] text-white bg-[#765660] px-2 py-0.5 font-bold uppercase tracking-widest select-none">
                      {portfolioData.narrationLabel || "ADAPTIVE_FEED"}
                    </span>
                    <span className="font-mono text-[9px] text-zinc-400">
                      COMPILE_SRC: {compilationSource.toUpperCase()}
                    </span>
                  </div>

                  <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-black tracking-tight leading-tight uppercase">
                    {portfolioData.headerTitle}
                  </h1>

                  <p className="text-neutral-700 text-sm md:text-base leading-relaxed pl-4 border-l-2 border-black max-w-3xl">
                    {portfolioData.narrationFeed}
                  </p>
                </div>

                {/* 3 PROJECTS LIST */}
                <div className="mt-12 space-y-8 border-t-2 border-black pt-10">
                  
                  {/* PROJECT 1: Neural Ledger v2 */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                    <div className="lg:col-span-1 space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-heading font-extrabold text-lg tracking-tight uppercase">Neural Ledger v2</h3>
                        <span className="px-2 py-0.5 bg-[#ffd5e1] text-black font-mono text-[9px] font-bold rounded">
                          {portfolioData.neuralLedger.tag}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2 py-0.5 bg-[#fcf9f8] border border-black font-mono text-[9px] text-neutral-800">
                          {portfolioData.neuralLedger.metric1}
                        </span>
                        <span className="px-2 py-0.5 bg-[#fcf9f8] border border-black font-mono text-[9px] text-neutral-800">
                          {portfolioData.neuralLedger.metric2}
                        </span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 text-zinc-800 text-xs md:text-sm leading-relaxed pt-1.5">
                      {portfolioData.neuralLedger.description}
                    </div>
                    {/* Perspective mini-render (For Engineer/Architect View) */}
                    <div className="lg:col-span-1">
                      {activeView === "architect" ? (
                        <div className="bg-neutral-950 p-2 border border-neutral-800 rounded font-mono text-[9px] text-emerald-400">
                          <div className="flex items-center justify-between border-b border-neutral-800 pb-1 mb-1.5 uppercase font-bold text-[8px] text-zinc-500">
                            <span>MESH_ROUTING</span>
                            <span className="text-emerald-400">STABLE</span>
                          </div>
                          <div>CORE: REDIS L1/L2 CACHE</div>
                          <div>BACKEND: GO MICROSERVICE</div>
                          <div className="mt-1 font-bold text-[8px] text-zinc-500">I/O STAT: 14.5k pk/sec</div>
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-zinc-400 italic">
                          // FIN_INTELLIGENCE_LAYER_01
                        </div>
                      )}
                    </div>
                  </div>

                  <hr className="border-neutral-200" />

                  {/* PROJECT 2: Citadel OS */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                    <div className="lg:col-span-1 space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-heading font-extrabold text-lg tracking-tight uppercase">Citadel OS</h3>
                        <span className="px-2 py-0.5 bg-[#ffd5e1] text-black font-mono text-[9px] font-bold rounded">
                          {portfolioData.citadelOS.tag}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2 py-0.5 bg-[#fcf9f8] border border-black font-mono text-[9px] text-neutral-800">
                          {portfolioData.citadelOS.metric1}
                        </span>
                        <span className="px-2 py-0.5 bg-[#fcf9f8] border border-black font-mono text-[9px] text-neutral-800">
                          {portfolioData.citadelOS.metric2}
                        </span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 text-zinc-800 text-xs md:text-sm leading-relaxed pt-1.5">
                      {portfolioData.citadelOS.description}
                    </div>
                    {/* Perspective mini-render (For Engineer/Architect View) */}
                    <div className="lg:col-span-1">
                      {activeView === "architect" ? (
                        <div className="bg-neutral-950 p-2 border border-neutral-800 rounded font-mono text-[9px] text-sky-400">
                          <div className="flex items-center justify-between border-b border-neutral-800 pb-1 mb-1.5 uppercase font-bold text-[8px] text-zinc-500">
                            <span>SCALE_ROUTING</span>
                            <span className="text-sky-400">ACTIVE</span>
                          </div>
                          <div>CORE: K8S AGENT ORCHESTRA</div>
                          <div>BENCH: UP_TIME 99.99%</div>
                          <div className="mt-1 font-bold text-[8px] text-zinc-500">HCL: TERRAFORM AWS VPC</div>
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-zinc-400 italic">
                          // CLOUD_ORCHESTRATOR_02
                        </div>
                      )}
                    </div>
                  </div>

                  <hr className="border-neutral-200" />

                  {/* PROJECT 3: Mint Commerce */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                    <div className="lg:col-span-1 space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-heading font-extrabold text-lg tracking-tight uppercase">Mint Commerce</h3>
                        <span className="px-2 py-0.5 bg-[#ffd5e1] text-black font-mono text-[9px] font-bold rounded">
                          {portfolioData.mintCommerce.tag}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="px-2 py-0.5 bg-[#fcf9f8] border border-black font-mono text-[9px] text-neutral-800">
                          {portfolioData.mintCommerce.metric1}
                        </span>
                        <span className="px-2 py-0.5 bg-[#fcf9f8] border border-black font-mono text-[9px] text-neutral-800">
                          {portfolioData.mintCommerce.metric2}
                        </span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 text-zinc-800 text-xs md:text-sm leading-relaxed pt-1.5">
                      {portfolioData.mintCommerce.description}
                    </div>
                    {/* Perspective mini-render (For Engineer/Architect View) */}
                    <div className="lg:col-span-1">
                      {activeView === "architect" ? (
                        <div className="bg-neutral-950 p-2 border border-neutral-800 rounded font-mono text-[9px] text-[#ffd5e1]">
                          <div className="flex items-center justify-between border-b border-neutral-800 pb-1 mb-1.5 uppercase font-bold text-[8px] text-zinc-500">
                            <span>REPLAY_ROUTING</span>
                            <span className="text-[#ffd5e1]">OPTIMIZED</span>
                          </div>
                          <div>CORE: GRAPHQL INTERFACE</div>
                          <div>ENGINE: GEN_RECOMMENDER</div>
                          <div className="mt-1 font-bold text-[8px] text-zinc-500">TBT: -200ms REDUCTION</div>
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-zinc-400 italic">
                          // COMMERCE_ECOSYSTEM_03
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* SECTION: The Method & Tech Stack */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                <div className="lg:col-span-2 bg-[#1c1b1b] border-2 border-black p-6 text-white flex flex-col justify-between">
                  <div className="space-y-2 mb-6">
                    <span className="font-mono text-[10px] text-[#ffd5e1] tracking-widest font-bold">SCHEMATIC DIAGRAM</span>
                    <h3 className="font-heading font-bold text-lg leading-tight uppercase">Adaptive Execution Pipeline</h3>
                    <p className="text-zinc-400 text-xs leading-relaxed max-w-xl">
                      This application does not rely on rigid static code. The schema maps custom audiences and executes prompts inside secure server-side compiler pipelines, adapting entire content feeds to critical reader parameters.
                    </p>
                  </div>
                  <FlowchartSVG isProcessing={isCompiling} />
                </div>

                <div className="bg-white border-2 border-black p-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] text-[#765660] font-bold tracking-widest uppercase block">Engine Specifications</span>
                    <h3 className="font-heading font-extrabold text-xl leading-tight uppercase">THE MATRICES</h3>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Active stack metadata compiled in real-time by the translation engine:
                    </p>
                  </div>

                  <div className="space-y-3.5 mt-6 font-mono text-xs border-t border-dashed border-neutral-300 pt-6">
                    <div className="flex justify-between items-end">
                      <span className="text-zinc-500 text-[10px] uppercase">01 / Core Chassis</span>
                      <span className="text-right border-b border-zinc-300 flex-grow mx-2 h-1 mb-1 border-dotted"></span>
                      <span className="font-bold text-neutral-800">{portfolioData.techStackExplanation.core}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-zinc-500 text-[10px] uppercase">02 / Translation Engine</span>
                      <span className="text-right border-b border-zinc-300 flex-grow mx-2 h-1 mb-1 border-dotted"></span>
                      <span className="font-bold text-neutral-[#765660]" style={{ color: "#765660" }}>{portfolioData.techStackExplanation.engine}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-zinc-500 text-[10px] uppercase">03 / State Controller</span>
                      <span className="text-right border-b border-zinc-300 flex-grow mx-2 h-1 mb-1 border-dotted"></span>
                      <span className="font-bold text-neutral-800">{portfolioData.techStackExplanation.logic}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-zinc-500 text-[10px] uppercase">04 / Unified Core Net</span>
                      <span className="text-right border-b border-zinc-300 flex-grow mx-2 h-1 mb-1 border-dotted"></span>
                      <span className="font-bold text-neutral-800">{portfolioData.techStackExplanation.mesh}</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-neutral-200">
                    <button
                      onClick={() => {
                        setActiveTab(2);
                        setLabSubTab("modular");
                      }}
                      className="w-full py-2.5 bg-black hover:bg-neutral-800 text-[#ffd5e1] font-mono text-[10px] uppercase font-bold tracking-widest transition text-center"
                    >
                      Inspect System Registry &rarr;
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          )
        )}

          {/* TAB 1: DIGITAL GARDEN (Reading List, Design Philosophy, Visual Seeds) */}
          {activeTab === 1 && (
            <motion.div
              key="tab-garden"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              {/* Header block */}
              <div className="bg-white border-2 border-black p-6 md:p-10">
                <div className="max-w-3xl space-y-3">
                  <span className="font-mono text-[10px] text-[#765660] font-bold uppercase tracking-widest pl-0.5">
                    SECTION_02 // COGNITIVE_ROOTS
                  </span>
                  <h1 className="font-heading font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-neutral-950">
                    Digital Garden. Human Roots.
                  </h1>
                  <p className="text-zinc-600 text-sm md:text-base leading-relaxed pl-4 border-l border-[#ffd5e1] mt-2">
                    A collection of books, concepts, and procedural graphical prototypes that shape how I think, write, build, and operate systems. Everything is active.
                  </p>
                </div>
              </div>

              {/* The Reading List & Design Philosophy Card Blocks */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* 1. THE READING LIST (Expandable interactive rows) */}
                <div className="bg-white border-2 border-black p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center pb-3 border-b-2 border-black mb-4">
                      <span className="font-mono text-[10px] font-bold text-neutral-500 uppercase">01 / The Reading List</span>
                      <span className="text-[10px] bg-[#ffd5e1] px-1.5 py-0.5 font-mono font-bold select-none text-black">INTERACTIVE</span>
                    </div>
                    
                    <div className="space-y-2 mt-4">
                      {readingList.map((book, idx) => {
                        const isExpanded = activeBookIdx === idx;
                        return (
                          <div
                            key={`book-${idx}`}
                            className={`border transition duration-150 rounded-none cursor-pointer ${
                              isExpanded ? "border-black bg-[#ffdad6]/10" : "border-neutral-200 bg-transparent hover:border-black"
                            }`}
                            onClick={() => setActiveBookIdx(isExpanded ? null : idx)}
                          >
                            <div className="p-3.5 flex justify-between items-center">
                              <div className="flex items-center space-x-3 pr-4">
                                <span className={`font-mono text-xs font-bold ${isExpanded ? "text-[#765660]" : "text-zinc-400"}`}>
                                  [0{idx + 1}]
                                </span>
                                <span className={`font-heading font-bold text-xs uppercase tracking-tight ${isExpanded ? "text-black" : "text-zinc-700"}`}>
                                  {book.title}
                                </span>
                              </div>
                              <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                                {book.author}
                              </span>
                            </div>
                            
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="px-4 pb-4 overflow-hidden border-t border-dashed border-neutral-300"
                                >
                                  <p className="text-zinc-600 text-xs italic leading-relaxed pt-3 pl-3 border-l border-zinc-400 font-mono">
                                    "{book.quote}"
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-8 text-neutral-400 font-mono text-[10px] italic">
                    // Expand titles to read specific cognitive quotes.
                  </div>
                </div>

                {/* 2. DESIGN PHILOSOPHY */}
                <div className="bg-[#1c1b1b] border-2 border-black p-6 text-white flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-800 mb-6">
                      <span className="font-mono text-[10px] font-bold text-[#ffd5e1] uppercase tracking-widest">02 / Design Philosophy</span>
                      <Sliders className="w-3.5 h-3.5 text-[#ffd5e1]" />
                    </div>

                    <div className="space-y-5">
                      <div className="flex items-start space-x-3.5">
                        <span className="font-mono text-[#ffd5e1] font-bold text-[11px] bg-[#333333] px-2 py-0.5">01</span>
                        <div>
                          <h4 className="font-heading font-bold text-sm tracking-tight text-white uppercase">Clarity Over Cleverness</h4>
                          <p className="text-neutral-400 text-xs leading-relaxed mt-1">
                            An elegant system remains useless if the end consumer loses orientation. Prioritize clean layout hierarchies over complex visuals.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3.5">
                        <span className="font-mono text-[#ffd5e1] font-bold text-[11px] bg-[#333333] px-2 py-0.5">02</span>
                        <div>
                          <h4 className="font-heading font-bold text-sm tracking-tight text-white uppercase">Empathy is a Technical KPI</h4>
                          <p className="text-neutral-400 text-xs leading-relaxed mt-1">
                            High latency, poor typography, and screen clutter are failures of empathy. Optimizing metrics means respecting human time.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3.5">
                        <span className="font-mono text-[#ffd5e1] font-bold text-[11px] bg-[#333333] px-2 py-0.5">03</span>
                        <div>
                          <h4 className="font-heading font-bold text-sm tracking-tight text-white uppercase">Systems Serve the Living</h4>
                          <p className="text-neutral-400 text-xs leading-relaxed mt-1">
                            Code bases and frameworks should be designed with modular pathways to adapt naturally as human contexts change.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-800 font-mono text-[10px] text-zinc-500">
                    MIND_COMPASS // HIGH_RESOLUTION_EMPATHY
                  </div>
                </div>

              </div>

              {/* 3. VISUAL SEEDS GALLERIES (Shuffling procedural maps!) */}
              <div className="bg-white border-2 border-black p-6 md:p-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b-2 border-black mb-6">
                  <div>
                    <span className="font-mono text-[10px] text-neutral-500 font-bold uppercase tracking-widest pl-0.5 block">03 / VISUAL SEEDS</span>
                    <h3 className="font-heading font-extrabold text-xl uppercase tracking-tight mt-0.5">Vector Explorations</h3>
                  </div>
                  <button
                    onClick={() => setSeedIndex(prev => prev + 1)}
                    className="flex items-center space-x-2 py-2.5 px-4 bg-black hover:bg-neutral-800 text-[#ffd5e1] font-mono text-[10px] uppercase font-bold tracking-widest transition"
                  >
                    <RefreshCw className="w-3 h-3 text-[#ffd5e1]" />
                    <span>Refresh Garden View</span>
                  </button>
                </div>

                <DigitalGardenSeeds seedIndex={seedIndex} />
              </div>

            </motion.div>
          )}

          {/* TAB 2: SYSTEM LABORATORY & USER MAPS */}
          {activeTab === 2 && (
            <motion.div
              key="tab-lab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              
              {/* Lab Sub-tabs */}
              <div className="flex border-2 border-black p-1 bg-white select-none">
                <button
                  onClick={() => setLabSubTab("modular")}
                  className={`flex-1 py-3 font-heading font-bold text-xs uppercase tracking-wider transition ${
                    labSubTab === "modular"
                      ? "bg-black text-[#ffd5e1] font-extrabold"
                      : "bg-[#fcf9f8] text-neutral-600 hover:text-black"
                  }`}
                >
                  ✦ PART 01: MODULAR ASSEMBLY
                </button>
                <button
                  onClick={() => setLabSubTab("cognitive")}
                  className={`flex-1 py-3 font-heading font-bold text-xs uppercase tracking-wider transition ${
                    labSubTab === "cognitive"
                      ? "bg-black text-[#ffd5e1] font-extrabold"
                      : "bg-[#fcf9f8] text-neutral-600 hover:text-black"
                  }`}
                >
                  ✦ PART 02: COGNITIVE EMPATHY
                </button>
              </div>

              {/* VIEW: MODULAR ASSEMBLY */}
              {labSubTab === "modular" && (
                <div className="space-y-8 animate-fadeIn">
                  
                  {/* Title Header */}
                  <div className="bg-white border-2 border-black p-6 md:p-10">
                    <div className="max-w-4xl space-y-2">
                      <span className="font-mono text-[10px] text-[#765660] font-bold uppercase tracking-widest block">SYSTEM PROTOCOL 01</span>
                      <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-neutral-950 uppercase tracking-tight">
                        ATOMIC PRECISION. MODULAR RESULTS.
                      </h1>
                      <p className="text-zinc-600 text-xs md:text-sm leading-relaxed max-w-3xl pl-4 border-l-2 border-[#ffd5e1] mt-2">
                        How atomic elements assemble. Utilizing structural component primitives mapped dynamically according to unified design patterns. Inspect active modules below.
                      </p>
                    </div>
                  </div>

                  {/* Primitive cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white border-2 border-black p-5 relative overflow-hidden group hover:shadow-md transition">
                      <div className="absolute top-0 right-0 p-1.5 font-mono text-[8px] bg-neutral-100 text-zinc-500 uppercase">CLASS_01</div>
                      <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider block mb-2">01 / Atomic Elements</span>
                      <h4 className="font-heading font-bold text-base text-black uppercase tracking-tight mb-2">UI Primitives</h4>
                      <p className="text-zinc-600 text-xs leading-relaxed">
                        The single buttons, color structures, border tokens, and font scale values that construct standard interface guidelines.
                      </p>
                    </div>

                    <div className="bg-white border-2 border-black p-5 relative overflow-hidden group hover:shadow-md transition">
                      <div className="absolute top-0 right-0 p-1.5 font-mono text-[8px] bg-neutral-100 text-zinc-500 uppercase">CLASS_02</div>
                      <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider block mb-2">02 / Component Clusters</span>
                      <h4 className="font-heading font-bold text-base text-black uppercase tracking-tight mb-2">Form & Matrix UI</h4>
                      <p className="text-zinc-600 text-xs leading-relaxed">
                        Intermediate combinations processing dynamic data inputs: user response layouts, expandable reading rows, network coordinate maps.
                      </p>
                    </div>

                    <div className="bg-white border-2 border-black p-5 relative overflow-hidden group hover:shadow-md transition">
                      <div className="absolute top-0 right-0 p-1.5 font-mono text-[8px] bg-neutral-100 text-zinc-500 uppercase">CLASS_03</div>
                      <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider block mb-2">03 / Dynamic Assembly</span>
                      <h4 className="font-heading font-bold text-base text-black uppercase tracking-tight mb-2">Adaptive Portals</h4>
                      <p className="text-zinc-600 text-xs leading-relaxed">
                        The ultimate viewport orchestra syncing client browsers over secure server routes translating narration style files.
                      </p>
                    </div>
                  </div>
                  
                  {/* Interactive Network Graph & Deployment simulator */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <span className="font-mono text-[10px] text-neutral-500 font-bold uppercase tracking-widest pl-0.5">Telemetry Sandbox</span>
                      <NetworkGraph />
                    </div>
                    
                    <div className="space-y-2">
                       <span className="font-mono text-[10px] text-neutral-500 font-bold uppercase tracking-widest pl-0.5">Integrity Deployer</span>
                      <TerminalSimulator />
                    </div>
                  </div>

                </div>
              )}

              {/* VIEW: COGNITIVE EMPATHY */}
              {labSubTab === "cognitive" && (
                <div className="space-y-8 animate-fadeIn">
                  
                  {/* Title Header */}
                  <div className="bg-white border-2 border-black p-6 md:p-10">
                    <div className="max-w-4xl space-y-2">
                      <span className="font-mono text-[10px] text-[#765660] font-bold uppercase tracking-widest block">SYSTEM PROTOCOL 02</span>
                      <h1 className="font-heading font-extrabold text-2xl md:text-4xl text-neutral-950 uppercase tracking-tight">
                        Human Logic. Machine Empathy.
                      </h1>
                      <p className="text-zinc-600 text-xs md:text-sm leading-relaxed max-w-3xl pl-4 border-l-2 border-[#ffd5e1] mt-2">
                        How humans interact with machinery. Designing adaptive visual layers that minimize cognitive strain, predict attention routes, and align model structures with psychological needs.
                      </p>
                    </div>
                  </div>

                  {/* Psychological elements */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#1c1b1b] border-2 border-black p-5 text-white flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-[#ffd5e1] text-[10px] tracking-widest font-bold uppercase block mb-3">MODEL_01</span>
                        <h4 className="font-heading font-bold text-base uppercase tracking-tight mb-2">Audience Prediction</h4>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Determining human intent based on interface speed, exploration patterns, state changes, and latency characteristics.
                        </p>
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-4">PREDICTION: CALCULATED_GRAZER</div>
                    </div>

                    <div className="bg-white border-2 border-black p-5 flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-zinc-500 text-[10px] tracking-widest font-bold uppercase block mb-3">MODEL_02</span>
                        <h4 className="font-heading font-bold text-base uppercase tracking-tight mb-2 text-black">Mental Model Sync</h4>
                        <p className="text-zinc-600 text-xs leading-relaxed">
                          Co-aligning visual blueprints with pre-established shortcuts. Removing friction by matching layout paradigms with expectations.
                        </p>
                      </div>
                      <div className="text-[10px] font-mono text-[#765660] font-bold mt-4">SYNC_LEVEL: 98.4%</div>
                    </div>

                    <div className="bg-white border-2 border-black p-5 flex flex-col justify-between">
                      <div>
                        <span className="font-mono text-zinc-500 text-[10px] tracking-widest font-bold uppercase block mb-3">MODEL_03</span>
                        <h4 className="font-heading font-bold text-base uppercase tracking-tight mb-2 text-black">Cognitive Disclosures</h4>
                        <p className="text-zinc-600 text-xs leading-relaxed">
                          Eliminating viewport chaos. Presenting heavy metadata blocks progressively, showing only critical metrics first before advanced logs.
                        </p>
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-4">LOAD: STABILIZED</div>
                    </div>
                  </div>

                  {/* Interactive Sensory Heatmap */}
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-widest pl-0.5 block">Tactile Interaction Canvas</span>
                    <FrictionHeatmap />
                  </div>

                  {/* Case Study Panel */}
                  <div className="bg-[#1c1b1b] border-2 border-black p-6 md:p-8 text-white relative">
                    <div className="max-w-3xl space-y-3">
                      <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-widest block">CASE STUDY // METRIC_REDUCTION</span>
                      <h3 className="font-heading font-bold text-xl uppercase tracking-tight text-white">Empathetic Systems: Reducing Cognitive Strain</h3>
                      <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">
                        In initial tests, users encountering direct backend structural data blocks showed a 42% increase in viewport retreat logs. By layering adaptive summaries and hiding high-density system codes, visual friction collapsed by 68%.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-neutral-800">
                      <button
                        onClick={() => {
                          adaptPortfolio("recruiter");
                          setActiveTab(0);
                        }}
                        className="py-2.5 px-4 bg-transparent border border-neutral-700 hover:border-white text-white font-mono text-[10px] uppercase font-bold tracking-widest transition text-center"
                      >
                        [ See Recruiter Results ]
                      </button>
                      <button
                        onClick={() => {
                          adaptPortfolio("architect");
                          setActiveTab(0);
                        }}
                        className="py-2.5 px-4 bg-transparent border border-neutral-700 hover:border-white text-white font-mono text-[10px] uppercase font-bold tracking-widest transition text-center"
                      >
                        [ See Architect Results ]
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </motion.div>
          )}

          {/* TAB 3: ESTABLISH CONNECTION (Contact form) */}
          {activeTab === 3 && (
            <motion.div
              key="tab-connect"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              
              {/* Header Box */}
              <div className="bg-white border-2 border-black p-6 md:p-10">
                <div className="max-w-3xl space-y-3">
                  <span className="font-mono text-[10px] text-[#765660] font-bold uppercase tracking-widest block">CONNECTION PROTOCOL ACTIVATED</span>
                  <h1 className="font-heading font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-black leading-tight">
                    Establish Connection.
                  </h1>
                  <p className="text-zinc-600 text-sm md:text-base leading-relaxed pl-4 border-l border-[#ffd5e1] mt-2">
                    Open-source collaboration, architectural consulting, and pipeline optimizations. Send a localized cryptographic transmission to sync workflows.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                
                {/* Form column (Bigger) */}
                <div className="lg:col-span-2 bg-[#fcf9f8] border-2 border-black p-6 md:p-8 flex flex-col justify-between">
                  <form onSubmit={handleTransmit} className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center text-zinc-500 uppercase font-mono text-[10px] mb-2 font-bold">
                        <span>Transmission Node // Input Name</span>
                        <span className="text-zinc-400">STATE: PENDING</span>
                      </div>
                      <input
                        type="text"
                        placeholder="WHO ARE YOU?"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        required
                        className="w-full bg-[#fcf9f8] text-black border-b-2 border-black focus:outline-none focus:border-[#765660] p-2 font-mono text-xs transition duration-150"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-zinc-500 uppercase font-mono text-[10px] mb-2 font-bold">
                        <span>E-Mail Key // Device Route</span>
                        <span className="text-zinc-400">STATE: PENDING</span>
                      </div>
                      <input
                        type="email"
                        placeholder="ENCRYPTION_KEY@[DEVICE_IP_OR_EMAIL]"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        required
                        className="w-full bg-[#fcf9f8] text-black border-b-2 border-black focus:outline-none focus:border-[#765660] p-2 font-mono text-xs transition duration-150"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-zinc-500 uppercase font-mono text-[10px] mb-2 font-bold">
                        <span>Describe the Mission // Payload Package</span>
                        <span className="text-zinc-400">STATE: AWAIT_TEXT</span>
                      </div>
                      <textarea
                        rows={4}
                        placeholder="DESCRIBE THE MISSION..."
                        value={senderMessage}
                        onChange={(e) => setSenderMessage(e.target.value)}
                        className="w-full bg-[#fcf9f8] text-black border-2 border-black p-3 font-mono text-xs focus:outline-none focus:bg-[#ffdad6]/20 transition rounded-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isTransmitting}
                        className="w-full py-4 text-center font-heading font-extrabold text-xs uppercase tracking-widest bg-black text-[#ffd5e1] border-2 border-black hover:bg-[#ffd5e1] hover:text-black transition flex items-center justify-center space-x-2"
                      >
                        {isTransmitting ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>TRANSCEIVING SIGNAL PACKETS...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Submit</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>

                  {/* SUCCESS / ERROR NOTIFICATIONS */}
                  <AnimatePresence>
                    {transmissionSuccess !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`mt-6 p-4 border rounded font-mono text-xs ${
                          transmissionSuccess
                            ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300"
                            : "bg-red-950/20 border-red-500/30 text-red-300"
                        }`}
                      >
                        {transmissionSuccess ? (
                          <div className="space-y-2">
                            <div className="font-bold uppercase tracking-wider flex items-center space-x-2">
                              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
                              <span>TRANSMISSION SYNCHRONIZED SUCCESSFULLY.</span>
                            </div>
                            <div className="text-[10px] border-t border-dashed border-emerald-500/20 pt-2 space-y-1">
                              <div>PACKET_KEY: <span className="font-bold text-white">{transmissionFeedback?.packetHash}</span></div>
                              <div>LATENCY: <span className="font-bold text-white">{transmissionFeedback?.latency}</span></div>
                              <div>DEVICES: 0x3000 ENGINE_TRANSCEIVER</div>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <div className="font-bold uppercase tracking-wider">PACKET TRANSMISSION TIMEOUT.</div>
                            <p className="text-[10px] mt-1 text-zinc-400">
                              No reply from core Gateway address. The platform continues trying routing. Please check parameter metrics.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Social Card Column (Noir theme) */}
                <div className="bg-[#1c1b1b] border-2 border-black p-6 md:p-8 text-white flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-800">
                      <span className="font-mono text-[#ffd5e1] text-[10px] tracking-widest font-bold uppercase">02 / Link Protocols</span>
                      <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                    </div>

                    <div className="space-y-4">
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center justify-between p-3.5 border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 hover:border-[#ffd5e1]/40 transition group"
                      >
                        <div className="flex items-center space-x-3.5">
                          <Linkedin className="w-4 h-4 text-neutral-400 group-hover:text-white" />
                          <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-neutral-200">LINKED_IN</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </a>

                      <a
                        href="https://github.com"
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center justify-between p-3.5 border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 hover:border-[#ffd5e1]/40 transition group"
                      >
                        <div className="flex items-center space-x-3.5">
                          <Github className="w-4 h-4 text-neutral-400 group-hover:text-white" />
                          <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-neutral-200">GIT_HUB</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </a>

                      <a
                        href="https://twitter.com"
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center justify-between p-3.5 border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-900 hover:border-[#ffd5e1]/40 transition group"
                      >
                        <div className="flex items-center space-x-3.5">
                          <Twitter className="w-4 h-4 text-neutral-400 group-hover:text-white" />
                          <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-neutral-200">X_STREAMS</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3.5 mt-8 border-t border-neutral-850 pt-6">
                    <div className="flex justify-between text-zinc-500 font-mono text-[9px] uppercase">
                      <span>Total Synced Transmissions</span>
                      <span>{totalTransmissions} Packs</span>
                    </div>
                    <div className="flex justify-between text-zinc-500 font-mono text-[9px] uppercase">
                      <span>Route Node Latency</span>
                      <span>~ 24ms</span>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 3. FLOATING / FIXED STICKY DOCK FOOTER TABS (Universal to all slides) */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 z-40 bg-gradient-to-t from-[#fcf9f8] via-[#fcf9f8]/90 to-transparent pointer-events-none select-none">
        <div className="max-w-xl w-full mx-auto bg-[#1c1b1b] border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-1.5 flex justify-between items-center pointer-events-auto rounded-none">
          
          <button
            onClick={() => setActiveTab(0)}
            className={`flex-1 py-2.5 px-1.5 flex flex-col items-center justify-center space-y-1 relative transition duration-150 group ${
              activeTab === 0 ? "text-[#ffd5e1]" : "text-neutral-400 hover:text-white"
            }`}
          >
            {activeTab === 0 && (
              <motion.span
                layoutId="active-dock-bg"
                className="absolute inset-0 bg-[#2d2a2a] z-0 px-2 rounded-none"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            <Folder className="w-4.5 h-4.5 z-10 pointer-events-none" />
            <span className="font-mono text-[8px] md:text-[9px] uppercase font-bold tracking-widest z-10 pointer-events-none">
              PORTFOLIO
            </span>
          </button>

          <button
            onClick={() => setActiveTab(1)}
            className={`flex-1 py-2.5 px-1.5 flex flex-col items-center justify-center space-y-1 relative transition duration-150 group ${
              activeTab === 1 ? "text-[#ffd5e1]" : "text-neutral-400 hover:text-white"
            }`}
          >
            {activeTab === 1 && (
              <motion.span
                layoutId="active-dock-bg"
                className="absolute inset-0 bg-[#2d2a2a] z-0 px-2 rounded-none"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            <Sprout className="w-4.5 h-4.5 z-10 pointer-events-none" />
            <span className="font-mono text-[8px] md:text-[9px] uppercase font-bold tracking-widest z-10 pointer-events-none">
              GARDEN
            </span>
          </button>

          <button
            onClick={() => setActiveTab(2)}
            className={`flex-1 py-2.5 px-1.5 flex flex-col items-center justify-center space-y-1 relative transition duration-150 group ${
              activeTab === 2 ? "text-[#ffd5e1]" : "text-neutral-400 hover:text-white"
            }`}
          >
            {activeTab === 2 && (
              <motion.span
                layoutId="active-dock-bg"
                className="absolute inset-0 bg-[#2d2a2a] z-0 px-2 rounded-none"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            <Workflow className="w-4.5 h-4.5 z-10 pointer-events-none" />
            <span className="font-mono text-[8px] md:text-[9px] uppercase font-bold tracking-widest z-10 pointer-events-none">
              LABORATORY
            </span>
          </button>

          <button
            onClick={() => setActiveTab(3)}
            className={`flex-1 py-2.5 px-1.5 flex flex-col items-center justify-center space-y-1 relative transition duration-150 group ${
              activeTab === 3 ? "text-[#ffd5e1]" : "text-neutral-400 hover:text-white"
            }`}
          >
            {activeTab === 3 && (
              <motion.span
                layoutId="active-dock-bg"
                className="absolute inset-0 bg-[#2d2a2a] z-0 px-2 rounded-none"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            <AtSign className="w-4.5 h-4.5 z-10 pointer-events-none" />
            <span className="font-mono text-[8px] md:text-[9px] uppercase font-bold tracking-widest z-10 pointer-events-none">
              CONNECT
            </span>
          </button>

        </div>
        <div className="text-[8px] font-mono text-zinc-500 text-center uppercase tracking-widest mt-1.5 pointer-events-none">
          ACTIVE_TRANSPONDER_STREAMS: 100% SECURE
        </div>
      </footer>

    </div>
  );
}
