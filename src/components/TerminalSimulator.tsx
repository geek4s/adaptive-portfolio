import { useState, useEffect, useRef } from "react";

export default function TerminalSimulator() {
  const [progress, setProgress] = useState(94);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "INITIALIZING PROTOCOL_X7...",
    "VERIFYING ATOMIC SHAPES... STATUS: [OK]",
    "CLUSTERING COMPONENTS SYSTEM FLUIDITY... STATUS: [OK]",
    "SYNCING DYNAMIC ASSEMBLY ENGINES... STATUS: [IN_PROGRESS]",
    "WAKING COGNITIVE LAYOUTS...",
  ]);

  const logEndRef = useRef<HTMLDivElement>(null);

  // Sync to interactive telemetry presentation demo script steps
  useEffect(() => {
    const handleDemo = (e: Event) => {
      const customEvent = e as CustomEvent<{ step: number }>;
      const step = customEvent.detail.step;
      
      setIsRunning(false); // Pause auto simulator loop to honor demo script
      if (step === 1) {
        setProgress(0);
        setLogs([
          "SYSTEM STATUS: STANDBY",
          "PORTFOLIO GRAPH ENGINE: READY",
          "AWAITING INPUT ADAPTION CATALYST FROM AUDIENCE VIEW..."
        ]);
      } else if (step === 2) {
        setProgress(35);
        setLogs([
          "SYSTEM STATUS: ACTIVE_CATALYST",
          "DETECTED INCOMING PERSPECTIVE EVENT... TRIGGER: [RECRUITER_HR]",
          ">> EMITTING INTENT COMPILE VECTOR COMPILING IN REALTIME..."
        ]);
      } else if (step === 3) {
        setProgress(72);
        setLogs([
          "SYSTEM STATUS: COMPILE_IN_FLIGHT",
          "DETECTED INCOMING PERSPECTIVE EVENT... TRIGGER: [RECRUITER_HR]",
          "PACKET COGNITIVE_CORE_01 -> ATOMIC_RENDERER: IN_FLIGHT",
          ">> PROCESSING VIEWPORT HYDRATION SCALES...",
          "SYNCING SYSTEM FLUIDITY COMPONENT MATRIX..."
        ]);
      } else if (step === 4) {
        setProgress(100);
        setLogs([
          "SYSTEM STATUS: COMPILE_COMPLETE",
          "DETECTED INCOMING PERSPECTIVE EVENT... TRIGGER: [RECRUITER_HR]",
          "PACKET COGNITIVE_CORE_01 -> ATOMIC_RENDERER: METRIC_DELIVERY_SUCCESS",
          "CLUSTERING COMPONENTS SYSTEM FLUIDITY... STATUS: [OK]",
          "COGNITIVE EMPATHY LEVEL: 98% [OK]",
          "ALL ADAPTIVE VECTORS FULLY PARSED AND STABILIZED.",
          "PORTFOLIO INTEGRITY CHECK: 100% OK // STABLE // SUCCESS"
        ]);
      }
    };

    window.addEventListener("telemetry-demo", handleDemo);
    return () => {
      window.removeEventListener("telemetry-demo", handleDemo);
    };
  }, []);

  // Auto scroll logs
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  // Log simulation sequence
  useEffect(() => {
    if (!isRunning) return;

    let progressTimer: NodeJS.Timeout;
    let logTimer: NodeJS.Timeout;

    // Increment progress slowly up to 100%
    progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setIsRunning(false);
          setLogs((current) => [
            ...current,
            "SYSTEM INITIALIZATION COMPLETE.",
            "ALL ADAPTIVE VECTORS FULLY PARSED AND STABILIZED.",
            "PORTFOLIO OS ENGINE: STABLE // STANDBY_FOR_COMMAND.",
          ]);
          return 100;
        }
        return prev + 1;
      });
    }, 400);

    const extraPhrases = [
      "ESTABLISHING CRYPTOGRAPHIC TUNNELS...",
      "CALIBRATING SYSTEM SENSORS... LATENCY: 14ms",
      "RE-INDEXING GRAPH DOM_NODES...",
      "TRANSLATING PORTFOLIO NARRATION MATRIX...",
      "EMPATHY_ENGINE // RESOLVING COGNITIVE WEIGHTS...",
      "SYSTEM DESTRUCTION PREVENTATIVE RULES ENFORCED.",
      "COMPILING DYNAMIC VIEWPORT CHASSIS...",
      "STABILIZING VOLTAGE DYNAMICS [3.3V CC]...",
      "DOCK CONNECTOR: ONLINE (PORT 3000)",
    ];

    let phraseIndex = 0;
    logTimer = setInterval(() => {
      if (phraseIndex < extraPhrases.length) {
        setLogs((current) => [...current, `> ${extraPhrases[phraseIndex]}`]);
        phraseIndex++;
      } else {
        clearInterval(logTimer);
      }
    }, 600);

    return () => {
      clearInterval(progressTimer);
      clearInterval(logTimer);
    };
  }, [isRunning]);

  const handleLaunch = () => {
    if (progress === 100) {
      setProgress(94);
      setLogs([
        "SYSTEM_REBOOT: MANUAL TRIGGER...",
        "VERIFYING ATOMIC SHAPES... STATUS: [OK]",
        "SYNCING DYNAMIC ASSEMBLY ENGINES... STATUS: [IN_PROGRESS]",
      ]);
    }
    setIsRunning(true);
  };

  return (
    <div id="terminal-simulator" className="bg-[#121111] border border-neutral-900 rounded-lg p-5 font-mono text-xs">
      {/* Header Bar */}
      <div className="flex justify-between items-center text-zinc-500 pb-2.5 border-b border-neutral-850 mb-4 uppercase text-[10px]">
        <span>READY_TO_DEPLOY // CORE_CONSOLE_X7</span>
        <span className={isRunning ? "text-amber-400 animate-pulse" : "text-emerald-400"}>
          {isRunning ? "STATE: INITIALIZING" : "STATE: STANDBY"}
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="mb-4">
        <div className="flex justify-between mb-1.5 font-bold tracking-tight text-white">
          <span>PORTFOLIO_OS INTEGRITY CHECK</span>
          <span className="text-[#ffd5e1]">{progress}%</span>
        </div>
        <div className="w-full bg-neutral-900 h-3 rounded-none overflow-hidden p-0.5 border border-neutral-800">
          <div
            className="bg-[#ffd5e1] h-full duration-300 ease-out transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Console Display Screen */}
      <div className="bg-[#0c0c0c] border border-neutral-900 p-3 h-40 overflow-y-auto mb-4 text-zinc-300 rounded font-mono text-[11px] leading-relaxed select-text flex flex-col">
        {logs.map((log, index) => (
          <div key={`log-${index}`} className="flex">
            <span className="text-zinc-600 select-none mr-2">[{100 + index}]</span>
            <span className={log.includes("COMPLETE") || log.includes("[OK]") ? "text-emerald-400 font-bold" : log.includes("SYSTEM_REBOOT") ? "text-amber-400" : ""}>
              {log}
            </span>
          </div>
        ))}
        {/* Cursor blinker */}
        <div className="flex items-center text-zinc-500">
          <span className="text-zinc-600 mr-2">[{100 + logs.length}]</span>
          <span>&gt; SYSTEM_IDLE_AWAITING_INPUT</span>
          <span className="w-1.5 h-3 ml-1 bg-[#ffd5e1] animate-pulse"></span>
        </div>
        <div ref={logEndRef} />
      </div>

      {/* Controller Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleLaunch}
          disabled={isRunning}
          className={`flex-1 py-2.5 px-4 font-bold border active:translate-y-px transition text-center uppercase tracking-widest text-[11px] ${
            isRunning
              ? "bg-transparent border-neutral-800 text-zinc-500 cursor-not-allowed"
              : "bg-white text-black border-white hover:bg-neutral-100"
          }`}
        >
          {progress === 100 ? "Re-Run Verification" : "Initialize System Integrity"}
        </button>
        {isRunning && (
          <button
            onClick={() => {
              setIsRunning(false);
              setLogs((current) => [...current, "SYSTEM RUNTIME INTERRUPTED BY OPERATOR."]);
            }}
            className="px-4 py-2.5 bg-neutral-900 border border-red-900/40 text-red-400 font-bold hover:bg-red-950/10 active:translate-y-px transition text-[11px] uppercase tracking-widest"
          >
            Abort
          </button>
        )}
      </div>
    </div>
  );
}
