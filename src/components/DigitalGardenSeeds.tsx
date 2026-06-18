import { motion } from "motion/react";

interface DigitalGardenSeedsProps {
  seedIndex: number; // Incrementing seedIndex triggers visual shuffle!
}

export default function DigitalGardenSeeds({ seedIndex }: DigitalGardenSeedsProps) {
  // Let's create variations based on the seedIndex value to represent active garden growth!
  const shift = seedIndex * 15;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
      {/* Seed 1: Brutalist Architecture */}
      <motion.div
        layout
        key={`seed-brutalist-${seedIndex}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="bg-neutral-950 border border-neutral-900 rounded-lg p-4 group hover:border-[#ffd5e1]/40 transition"
      >
        <div className="w-full aspect-[4/3] bg-neutral-900 rounded border border-neutral-850 overflow-hidden relative mb-3 flex items-center justify-center">
          <svg className="w-full h-full text-[#765660]" viewBox="0 0 160 120" stroke="currentColor" fill="none">
            {/* Background grids */}
            <path d="M 0,20 L 160,20 M 0,40 L 160,40 M 0,60 L 160,60 M 0,80 L 160,80" stroke="#1d1b1b" strokeWidth="0.5" />
            <path d="M 30,0 L 30,120 M 60,0 L 60,120 M 90,0 L 90,120 M 120,0 L 120,120" stroke="#1d1b1b" strokeWidth="0.5" />

            {/* Brutalist angular geometric pillars */}
            <rect x={15 + (shift % 10)} y="30" width="25" height="90" fill="#2d1d22" stroke="#765660" strokeWidth="1" />
            <polygon points={`${60 + (shift % 15)},30 ${85 + (shift % 15)},10 ${85 + (shift % 15)},120 ${60 + (shift % 15)},120`} fill="#1c0f13" stroke="#ffd5e1" strokeWidth="0.8" />
            <rect x={105 - (shift % 10)} y="50" width="35" height="70" fill="#38212b" stroke="#765660" strokeWidth="1" />
            
            {/* Perspective shadows */}
            <line x1="15" y1="30" x2="60" y2="30" stroke="#ffd5e1" strokeWidth="0.7" />
            <line x1="85" y1="10" x2="105" y2="50" stroke="#765660" strokeWidth="0.7" />
          </svg>
          <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-neutral-950/80 border border-neutral-800 text-[8px] text-zinc-500 font-mono">
            STRUCT_08A
          </div>
        </div>
        <div className="text-[10px] text-zinc-500 font-mono mb-1 uppercase tracking-wider">01 / GEOMETRIC CONCRETE</div>
        <h4 className="text-white font-heading font-bold text-sm tracking-tight mb-1">Brutalist Geometry</h4>
        <p className="text-zinc-400 text-[11px] leading-relaxed">
          Overlapping heavy monolith systems. Exploring the beauty of structural honesty, weight distribution, and bold visual contrast.
        </p>
      </motion.div>

      {/* Seed 2: Analog Sequencer Synth */}
      <motion.div
        layout
        key={`seed-synth-${seedIndex}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="bg-neutral-950 border border-neutral-900 rounded-lg p-4 group hover:border-[#ffd5e1]/40 transition"
      >
        <div className="w-full aspect-[4/3] bg-neutral-900 rounded border border-neutral-850 overflow-hidden relative mb-3 flex items-center justify-center">
          <svg className="w-full h-full text-[#ffd5e1]" viewBox="0 0 160 120" stroke="currentColor" fill="none">
            {/* Modular synthesiser grids and patch coordinates */}
            {/* Knobs */}
            <circle cx="30" cy="30" r="10" stroke="#765660" strokeWidth="1.5" />
            <line x1="30" y1="30" x2={30 + Math.cos((shift * 0.1) % 6) * 10} y2={30 + Math.sin((shift * 0.1) % 6) * 10} stroke="#ffd5e1" strokeWidth="1.5" />
            
            <circle cx="65" cy="30" r="10" stroke="#765660" strokeWidth="1.5" />
            <line x1="65" y1="30" x2={65 + Math.cos((shift * 0.2 + 2) % 6) * 10} y2={30 + Math.sin((shift * 0.2 + 2) % 6) * 10} stroke="#ffd5e1" strokeWidth="1.5" />

            <circle cx="100" cy="30" r="10" stroke="#765660" strokeWidth="1.5" />
            <line x1="100" y1="30" x2={100 + Math.cos((shift * 0.15 + 4) % 6) * 10} y2={30 + Math.sin((shift * 0.15 + 4) % 6) * 10} stroke="#ffd5e1" strokeWidth="1.5" />

            {/* Fader tracks */}
            <rect x="20" y="65" width="4" height="40" rx="1" stroke="#333333" fill="#111" />
            <rect x="18" y={65 + (shift % 25)} width="8" height="6" fill="#ffd5e1" rx="0.5" />

            <rect x="45" y="65" width="4" height="40" rx="1" stroke="#333333" fill="#111" />
            <rect x="43" y={105 - (shift % 25)} width="8" height="6" fill="#765660" rx="0.5" />

            {/* Jack patch plugs and cable */}
            <circle cx="90" cy="75" r="4" stroke="#765660" strokeWidth="1" fill="#000" />
            <circle cx="130" cy="95" r="4" stroke="#765660" strokeWidth="1" fill="#000" />
            {/* Pulsating curved bezier cable wire! */}
            <path
              d={`M 90,75 C 100,${110 + (shift % 5)} 120,${120 - (shift % 5)} 130,95`}
              stroke="#ffd5e1"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="animate-pulse"
            />
          </svg>
          <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-neutral-950/80 border border-neutral-800 text-[8px] text-zinc-500 font-mono">
            OSC_SYNTH
          </div>
        </div>
        <div className="text-[10px] text-zinc-500 font-mono mb-1 uppercase tracking-wider">02 / OSCILLATING WAVE</div>
        <h4 className="text-white font-heading font-bold text-sm tracking-tight mb-1">Tactile Synthesizers</h4>
        <p className="text-zinc-400 text-[11px] leading-relaxed">
          Physical knobs, voltage control logs, and patching cables. Emphasizing high tactile resolution and real-time interactive feedback loops.
        </p>
      </motion.div>

      {/* Seed 3: Fungal Networks */}
      <motion.div
        layout
        key={`seed-mycelium-${seedIndex}`}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="bg-neutral-950 border border-neutral-900 rounded-lg p-4 group hover:border-[#ffd5e1]/40 transition"
      >
        <div className="w-full aspect-[4/3] bg-neutral-900 rounded border border-neutral-850 overflow-hidden relative mb-3 flex items-center justify-center">
          <svg className="w-full h-full text-[#765660]" viewBox="0 0 160 120" stroke="currentColor" fill="none">
            {/* Dendritic organic branching node paths */}
            {/* Center root */}
            <circle cx="80" cy="60" r="3" fill="#ffd5e1" stroke="#ffffff" strokeWidth="0.5" />

            {/* Tree lines branching out */}
            <path d={`M 80,60 L ${50 + (shift % 8)},${40 - (shift % 4)}`} stroke="#ffd5e1" strokeWidth="1" />
            <circle cx={50 + (shift % 8)} cy={40 - (shift % 4)} r="2" fill="#765660" />

            <path d={`M 80,60 L ${110 - (shift % 6)},${45 + (shift % 5)}`} stroke="#ffd5e1" strokeWidth="1" />
            <circle cx={110 - (shift % 6)} cy={45 + (shift % 5)} r="2" fill="#765660" />

            <path d={`M 80,60 L ${75 + (shift % 10)},${90 - (shift % 7)}`} stroke="#765660" strokeWidth="1" />
            <circle cx={75 + (shift % 10)} cy={90 - (shift % 7)} r="2" fill="#ffd5e1" />

            {/* Sub branches */}
            <path d={`M ${50 + (shift % 8)},${40 - (shift % 4)} L ${30 + (shift % 3)},25`} stroke="#765660" strokeWidth="0.7" />
            <circle cx={30 + (shift % 3)} cy="25" r="1.5" fill="#ffd5e1" />

            <path d={`M ${50 + (shift % 8)},${40 - (shift % 4)} L 42,${55 + (shift % 2)}`} stroke="#765660" strokeWidth="0.7" />

            <path d={`M ${110 - (shift % 6)},${45 + (shift % 5)} L ${135 - (shift % 2)},30`} stroke="#765660" strokeWidth="0.7" />
            <circle cx={135 - (shift % 2)} cy="30" r="1.5" fill="#ffd5e1" />

            <path d={`M ${110 - (shift % 6)},${45 + (shift % 5)} L ${125 + (shift % 4)},${70 + (shift % 4)}`} stroke="#ffd5e1" strokeWidth="0.7" />

            <path d={`M ${75 + (shift % 10)},${90 - (shift % 7)} L ${95 + (shift % 2)},105`} stroke="#765660" strokeWidth="0.7" />
          </svg>
          <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-neutral-950/80 border border-neutral-800 text-[8px] text-zinc-500 font-mono">
            MYC_GRID
          </div>
        </div>
        <div className="text-[10px] text-zinc-500 font-mono mb-1 uppercase tracking-wider">03 / RESOURCE NETWORK</div>
        <h4 className="text-white font-heading font-bold text-sm tracking-tight mb-1">Mycelium Networks</h4>
        <p className="text-zinc-400 text-[11px] leading-relaxed">
          The ultimate ecological internet. Decentralized, routing resources with flawless efficiency, biological adaptation, and modular self-healing traits.
        </p>
      </motion.div>
    </div>
  );
}
