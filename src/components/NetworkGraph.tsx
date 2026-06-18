import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface Node {
  id: string;
  name: string;
  x: number;
  y: number;
  status: "ACTIVE" | "IDLE" | "STABLE";
  frequency: string;
}

interface Link {
  source: string;
  target: string;
}

export default function NetworkGraph() {
  const [nodes, setNodes] = useState<Node[]>([
    { id: "1", name: "COGNITIVE_CORE_01", x: 100, y: 80, status: "ACTIVE", frequency: "94.2 GHz" },
    { id: "2", name: "ATOMIC_RENDERER", x: 320, y: 70, status: "ACTIVE", frequency: "112.4 GHz" },
    { id: "3", name: "DATA_MESH_GATEWAY", x: 210, y: 150, status: "STABLE", frequency: "88.1 GHz" },
    { id: "4", name: "EMPATHY_ENGINE_v4", x: 80, y: 220, status: "STABLE", frequency: "42.0 GHz" },
    { id: "5", name: "FEEDBACK_TRANSCEIVER", x: 300, y: 230, status: "ACTIVE", frequency: "204.8 GHz" },
  ]);

  const [links] = useState<Link[]>([
    { source: "1", target: "2" },
    { source: "1", target: "3" },
    { source: "2", target: "3" },
    { source: "3", target: "4" },
    { source: "3", target: "5" },
    { source: "4", target: "5" },
  ]);

  const [selectedNode, setSelectedNode] = useState<Node>(nodes[0]);
  const [ticks, setTicks] = useState(0);
  const [demoStep, setDemoStep] = useState<number>(0);
  const [packetPct, setPacketPct] = useState<number>(0);

  // Handle telemetry demonstration steps
  useEffect(() => {
    const handleDemo = (e: Event) => {
      const customEvent = e as CustomEvent<{ step: number }>;
      const step = customEvent.detail.step;
      setDemoStep(step);

      if (step === 1) {
        // Standby
        const targetNode = nodes.find((n) => n.id === "1") || nodes[0];
        setSelectedNode({ ...targetNode, status: "IDLE" });
        setNodes((curr) =>
          curr.map((n) => ({
            ...n,
            status: n.id === "1" ? "IDLE" : "STABLE",
          }))
        );
      } else if (step === 2) {
        // Recruiter Click
        const targetNode = nodes.find((n) => n.id === "1") || nodes[0];
        setSelectedNode({ ...targetNode, status: "ACTIVE" });
        setNodes((curr) =>
          curr.map((n) => ({
            ...n,
            status: n.id === "1" ? "ACTIVE" : "STABLE",
          }))
        );
      } else if (step === 3 || step === 4) {
        // Node Travel & Proof
        const targetNode = nodes.find((n) => n.id === "2") || nodes[0];
        setSelectedNode({ ...targetNode, status: "ACTIVE" });
        setNodes((curr) =>
          curr.map((n) => ({
            ...n,
            status: n.id === "1" || n.id === "2" ? "ACTIVE" : "STABLE",
          }))
        );
      }
    };

    window.addEventListener("telemetry-demo", handleDemo);
    return () => {
      window.removeEventListener("telemetry-demo", handleDemo);
    };
  }, [nodes]);

  // Interpolated animation for Step 3 and 4 (the traveling packet)
  useEffect(() => {
    if (demoStep !== 3 && demoStep !== 4) {
      setPacketPct(0);
      return;
    }

    let percentage = 0;
    const interval = setInterval(() => {
      percentage += 0.04;
      if (percentage > 1.0) {
        percentage = 0; // seamless repeat loop
      }
      setPacketPct(percentage);
    }, 40);

    return () => clearInterval(interval);
  }, [demoStep]);

  // Micro floating wiggle effects on idle nodes
  useEffect(() => {
    const interval = setInterval(() => {
      setTicks((prev) => prev + 1);
      setNodes((currentNodes) =>
        currentNodes.map((n, i) => {
          // Calculate minor wave fluctuation using sine waves
          const waveX = Math.sin(ticks * 0.05 + i) * 0.3;
          const waveY = Math.cos(ticks * 0.05 + i) * 0.3;
          return {
            ...n,
            x: n.x + waveX,
            y: n.y + waveY,
          };
        })
      );
    }, 100);

    return () => clearInterval(interval);
  }, [ticks]);

  // Adjust coordinates on drag/click
  const handleNodeClick = (node: Node) => {
    setSelectedNode(node);
  };

  const node1 = nodes.find((n) => n.id === "1");
  const node2 = nodes.find((n) => n.id === "2");
  const hasPacket = (demoStep === 3 || demoStep === 4) && node1 && node2 && packetPct > 0;
  const packetX = node1 && node2 ? node1.x + (node2.x - node1.x) * packetPct : 0;
  const packetY = node1 && node2 ? node1.y + (node2.y - node1.y) * packetPct : 0;

  return (
    <div id="network-graph-panel" className="bg-[#1c1b1b] border border-neutral-800 rounded-lg p-5 text-white font-mono text-xs">
      {/* Top Banner Status */}
      <div className="flex justify-between items-center pb-3 border-b border-neutral-800 mb-4">
        <span className="text-[#ffd5e1] font-bold tracking-widest">SYSTEM_VISUALIZATION // MODULAR_STRUCTURE_v2</span>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="text-[10px] text-neutral-400">SYNC_STATUS: ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* SVG Mesh Screen */}
        <div className="md:col-span-2 bg-[#121111] rounded border border-neutral-900 overflow-hidden relative min-h-[280px] flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
            {/* Soft grid background */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#222" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Links */}
            {links.map((link, idx) => {
              const src = nodes.find((n) => n.id === link.source);
              const tgt = nodes.find((n) => n.id === link.target);
              if (!src || !tgt) return null;
              return (
                <line
                  key={`link-${idx}`}
                  x1={src.x}
                  y1={src.y}
                  x2={tgt.x}
                  y2={tgt.y}
                  stroke={
                    selectedNode.id === src.id || selectedNode.id === tgt.id
                      ? "#ffd5e1"
                      : "#444444"
                  }
                  strokeWidth={selectedNode.id === src.id || selectedNode.id === tgt.id ? 1.5 : 0.8}
                  strokeDasharray={idx % 2 === 0 ? "none" : "3,3"}
                  className="transition-all duration-300"
                />
              );
            })}

            {/* Travelling Telemetry Packet */}
            {hasPacket && (
              <g>
                <circle
                  cx={packetX}
                  cy={packetY}
                  r="12"
                  fill="none"
                  stroke="#ffd5e1"
                  strokeWidth="1.5"
                  className="animate-ping opacity-75"
                />
                <circle
                  cx={packetX}
                  cy={packetY}
                  r="5"
                  fill="#ffd5e1"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {/* Nodes */}
            {nodes.map((node) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer group"
                  onClick={() => handleNodeClick(node)}
                >
                  {/* Outer pulsating ring if selected */}
                  {isSelected && (
                    <circle
                      r="12"
                      fill="none"
                      stroke="#ffd5e1"
                      strokeWidth="1"
                      className="animate-ping opacity-60"
                    />
                  )}

                  {/* Core node dot */}
                  <circle
                    r="6"
                    fill={isSelected ? "#ffd5e1" : "#1e141a"}
                    stroke={isSelected ? "#ffffff" : "#765660"}
                    strokeWidth={isSelected ? 1.8 : 1.2}
                    className="transition-colors duration-300"
                  />

                  {/* Label tooltip */}
                  <text
                    y="-10"
                    textAnchor="middle"
                    fill={isSelected ? "#ffd5e1" : "#999999"}
                    className="text-[9px] font-bold group-hover:fill-white font-mono tracking-tight transition-colors"
                  >
                    {node.name.slice(0, 15)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Node telemetry details side bar */}
        <div className="bg-[#121111] p-4 rounded border border-neutral-900 flex flex-col justify-between">
          <div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">Selected Node Registry</div>
            <div className="text-sm font-bold text-white mb-2 tracking-tight flex items-center">
              <span className="text-[#ffd5e1] mr-1.5">&#x25A0;</span>
              {selectedNode.name}
            </div>

            <div className="space-y-2 mt-4 pt-4 border-t border-neutral-850">
              <div className="flex justify-between text-[11px]">
                <span className="text-zinc-400">NODE_COORD:</span>
                <span className="text-white font-mono">
                  [{selectedNode.x.toFixed(2)}, {selectedNode.y.toFixed(2)}]
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-zinc-400">OPERATION:</span>
                <span className={`font-mono font-bold ${selectedNode.status === "ACTIVE" ? "text-emerald-400" : "text-amber-400"}`}>
                  {selectedNode.status}
                </span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-zinc-400">FREQUENCY:</span>
                <span className="text-white font-mono">{selectedNode.frequency}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-zinc-400">LOAD_INDEX:</span>
                <span className="text-white font-mono">
                  {Math.floor((selectedNode.x + selectedNode.y) % 100)}%
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-850 text-[10px] text-zinc-500">
            <span className="text-[#ffd5e1] font-bold">INFO:</span> Click on nodes directly inside the mesh to read their hardware clocks and coordinate registers.
          </div>
        </div>
      </div>
    </div>
  );
}
