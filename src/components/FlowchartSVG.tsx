import { motion } from "motion/react";

interface FlowchartSVGProps {
  glowColor?: string; // defaults to Blush (#ffd5e1)
  isProcessing?: boolean;
}

export default function FlowchartSVG({ glowColor = "#ffd5e1", isProcessing = false }: FlowchartSVGProps) {
  return (
    <div id="flowchart-container" className="relative w-full max-w-lg mx-auto bg-neutral-950 p-6 rounded-lg border border-neutral-850 overflow-hidden shadow-inner">
      {/* Background grain noise effect */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <svg
        id="flowchart-svg"
        viewBox="0 0 450 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto text-white font-sans text-[10px] select-none"
      >
        {/* Glow Filters */}
        <defs>
          <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pinking-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.7"/>
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. TOP SECTION: USER AUDIENCE CHOICE */}
        <g id="user-node" className="translate-y-4">
          <circle cx="225" cy="45" r="28" stroke="#ffd5e1" strokeWidth="1.5" strokeDasharray="3 3 shrink" className="animate-spin duration-1000" />
          <circle cx="225" cy="45" r="24" stroke="#765660" strokeWidth="1" />
          <circle cx="225" cy="45" r="20" stroke="#ffd5e1" strokeWidth="1.5" />
          {/* User Icon vector */}
          <circle cx="225" cy="40" r="6" fill="none" stroke="#ffd5e1" strokeWidth="1.5" />
          <path d="M213 54C213 48.5 218.4 47 225 47C231.6 47 237 48.5 237 54" fill="none" stroke="#ffd5e1" strokeWidth="1.5" />
          
          <text x="264" y="42" fill="#ffffff" fontWeight="bold" fontSize="11" letterSpacing="0.05em">USER AUDIENCE</text>
          <text x="264" y="55" fill="#ffd5e1" fontWeight="bold" fontSize="11" letterSpacing="0.05em">CHOICE →</text>
        </g>

        {/* Arrow Left pointing down from User Choice to AI Processing */}
        <g id="arrow-down">
          <line x1="225" y1="85" x2="225" y2="135" stroke="#ffffff" strokeWidth="2" />
          <line x1="221" y1="95" x2="221" y2="125" stroke="#765660" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="229" y1="95" x2="229" y2="125" stroke="#765660" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M220 132L225 138L230 132" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Animated signal particle down */}
          <motion.circle
            cx="225"
            cy="85"
            r="4"
            fill="#ffd5e1"
            filter="url(#neon-glow)"
            animate={{ cy: [85, 137] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </g>

        {/* 2. CHIP ARCHITECTURE: GEMINI AI PROCESSING */}
        <g id="chip-node" className="translate-y-2">
          {/* External measure lines */}
          <line x1="75" y1="135" x2="75" y2="245" stroke="#444444" strokeWidth="0.7" />
          <line x1="70" y1="135" x2="80" y2="135" stroke="#444444" strokeWidth="0.7" />
          <line x1="70" y1="245" x2="80" y2="245" stroke="#444444" strokeWidth="0.7" />
          <text x="58" y="193" fill="#666666" fontSize="8" transform="rotate(-90 58 193)" textAnchor="middle">DIM_160nm</text>

          <line x1="95" y1="260" x2="215" y2="260" stroke="#444444" strokeWidth="0.7" />
          <line x1="95" y1="255" x2="95" y2="265" stroke="#444444" strokeWidth="0.7" />
          <line x1="215" y1="255" x2="215" y2="265" stroke="#444444" strokeWidth="0.7" />

          {/* Boundaries */}
          <rect x="95" y="135" width="120" height="110" stroke="#555555" strokeWidth="0.8" strokeDasharray="2 2" />

          {/* Outer Chip Body */}
          <rect x="110" y="145" width="90" height="90" fill="#1e141a" stroke="#ffd5e1" strokeWidth="1.5" rx="4" />

          {/* Outer Circuit pins */}
          {/* Top Pins */}
          <line x1="125" y1="130" x2="125" y2="145" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="125" cy="128" r="2" fill="#ffd5e1" />
          <line x1="140" y1="130" x2="140" y2="145" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="140" cy="128" r="2" fill="#ffd5e1" />
          <line x1="155" y1="130" x2="155" y2="145" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="155" cy="128" r="2" fill="#ffd5e1" />
          <line x1="170" y1="130" x2="170" y2="145" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="170" cy="128" r="2" fill="#ffd5e1" />
          <line x1="185" y1="130" x2="185" y2="145" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="185" cy="128" r="2" fill="#ffd5e1" />

          {/* Bottom Pins */}
          <line x1="125" y1="235" x2="125" y2="250" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="125" cy="252" r="2" fill="#ffd5e1" />
          <line x1="140" y1="235" x2="140" y2="250" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="140" cy="252" r="2" fill="#ffd5e1" />
          <line x1="155" y1="235" x2="155" y2="250" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="155" cy="252" r="2" fill="#ffd5e1" />
          <line x1="170" y1="235" x2="170" y2="250" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="170" cy="252" r="2" fill="#ffd5e1" />
          <line x1="185" y1="235" x2="185" y2="250" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="185" cy="252" r="2" fill="#ffd5e1" />

          {/* Left Pins */}
          <line x1="95" y1="160" x2="110" y2="160" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="93" cy="160" r="2" fill="#ffd5e1" />
          <line x1="95" y1="175" x2="110" y2="175" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="93" cy="175" r="2" fill="#ffd5e1" />
          <line x1="95" y1="190" x2="110" y2="190" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="93" cy="190" r="2" fill="#ffd5e1" />
          <line x1="95" y1="205" x2="110" y2="205" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="93" cy="205" r="2" fill="#ffd5e1" />
          <line x1="95" y1="220" x2="110" y2="220" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="93" cy="220" r="2" fill="#ffd5e1" />

          {/* Right Pins */}
          <line x1="200" y1="160" x2="215" y2="160" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="217" cy="160" r="2" fill="#ffd5e1" />
          <line x1="200" y1="175" x2="215" y2="175" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="217" cy="175" r="2" fill="#ffd5e1" />
          <line x1="200" y1="190" x2="215" y2="190" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="217" cy="190" r="2" fill="#ffd5e1" />
          <line x1="200" y1="205" x2="215" y2="205" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="217" cy="205" r="2" fill="#ffd5e1" />
          <line x1="200" y1="220" x2="215" y2="220" stroke="#ffd5e1" strokeWidth="1.5" />
          <circle cx="217" cy="220" r="2" fill="#ffd5e1" />

          {/* Inner Chip Core - Die */}
          <rect x="125" y="160" width="60" height="60" fill="#38212b" stroke="#765660" strokeWidth="1" rx="2" />

          {/* Brain vector in the chip die center */}
          <g transform="translate(142, 175) scale(0.65)" filter={isProcessing ? "url(#pinking-glow)" : undefined}>
            <motion.path
              d="M16 1.7C10.5 1.7 6 5.8 5 11.2C3.2 12.3 2 14.3 2 16.7C2 21 5.3 24.3 9.4 24.5C10.5 28.5 14.1 31.5 18.5 31.5C21.4 31.5 24 30 25.6 27.8C27.2 30 29.8 31.5 32.7 31.5C37.1 31.5 40.7 28.5 41.8 24.5C45.9 24.3 49.2 21 49.2 16.7C49.2 14.3 48 12.3 46.2 11.2C45.2 5.8 40.7 1.7 35.2 1.7H16Z"
              stroke="#ffd5e1"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              fill="none"
              animate={isProcessing ? { strokeWidth: [1.5, 2.5, 1.5] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
            {/* Brain convolutions */}
            <path d="M18 10C14 10 12 13 12 16C12 19 14 20 18 20V23C13 23 10 21 10 17" stroke="#765660" strokeWidth="1.2" fill="none" />
            <path d="M33 10C37 10 39 13 39 16C39 19 37 20 33 20V23C38 23 41 21 41 17" stroke="#765660" strokeWidth="1.2" fill="none" />
            <line x1="25.5" y1="5" x2="25.5" y2="28" stroke="#ffd5e1" strokeWidth="1.2" />
          </g>

          <text x="155" y="280" fill="#ffffff" fontWeight="bold" fontSize="10" textAnchor="middle" letterSpacing="0.05em">GEMINI AI</text>
          <text x="155" y="293" fill="#ffd5e1" fontWeight="bold" fontSize="10" textAnchor="middle" letterSpacing="0.05em">PROCESSING</text>
        </g>

        {/* Arrow Right pointing from AI Processing to UI Output */}
        <g id="arrow-right">
          <line x1="215" y1="195" x2="295" y2="195" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="225" y1="191" x2="285" y2="191" stroke="#765660" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="225" y1="199" x2="285" y2="199" stroke="#765660" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M291 190L297 195L291 200" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Pulse particle flying right */}
          <motion.circle
            cx="215"
            cy="195"
            r="4.5"
            fill="#ffd5e1"
            filter="url(#neon-glow)"
            animate={{ cx: [215, 296] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
          />
        </g>

        {/* 3. RIGHT SECTION: DYNAMIC UI OUTPUT (A mock browser screen) */}
        <g id="ui-node" className="translate-y-2">
          {/* External measure lines */}
          <line x1="305" y1="135" x2="415" y2="135" stroke="#444444" strokeWidth="0.7" />
          <line x1="305" y1="130" x2="305" y2="140" stroke="#444444" strokeWidth="0.7" />
          <line x1="415" y1="130" x2="415" y2="140" stroke="#444444" strokeWidth="0.7" />

          <line x1="422" y1="145" x2="422" y2="245" stroke="#444444" strokeWidth="0.7" />
          <line x1="417" y1="145" x2="427" y2="145" stroke="#444444" strokeWidth="0.7" />
          <line x1="417" y1="245" x2="427" y2="245" stroke="#444444" strokeWidth="0.7" />

          {/* Browser Container */}
          <rect x="305" y="145" width="112" height="100" fill="#1c1b1b" stroke="#ffffff" strokeWidth="1.2" rx="3" />
          
          {/* Title Bar */}
          <line x1="305" y1="157" x2="417" y2="157" stroke="#ffffff" strokeWidth="1" />
          <circle cx="311" cy="151" r="1.5" fill="#ffd5e1" />
          <circle cx="316" cy="151" r="1.5" fill="#ffd5e1" />
          <circle cx="321" cy="151" r="1.5" fill="#ffd5e1" />
          <rect x="385" y="149" width="22" height="4" fill="#333" rx="1" />

          {/* Mock Layout Blocks */}
          <rect x="310" y="163" width="22" height="10" fill="#765660" rx="1" />
          <rect x="310" y="177" width="22" height="10" fill="#333333" rx="1" />
          <rect x="310" y="191" width="22" height="10" fill="#333333" rx="1" />
          <rect x="310" y="205" width="22" height="10" fill="#333333" rx="1" />
          
          {/* Main graphic preview block (card/heatmap preview) */}
          <rect x="337" y="163" width="74" height="24" fill="#1c1b1b" stroke="#765660" strokeWidth="0.8" rx="2" />
          <path d="M341 180C346 172 352 165 358 174C364 183 371 169 378 172C385 175 391 166 397 178" stroke="#ffd5e1" strokeWidth="1" strokeLinecap="round" />
          {/* Fill under pattern */}
          <path d="M341 180C346 172 352 165 358 174C364 183 371 169 378 172C385 175 391 166 397 178V185H341V180Z" fill="#ffdad6" fillOpacity="0.1" />

          {/* Secondary Layout details */}
          <rect x="337" y="192" width="34" height="24" fill="#765660" opacity="0.3" rx="1" />
          
          <rect x="376" y="192" width="35" height="4" fill="#ffd5e1" rx="1" />
          <rect x="376" y="200" width="35" height="2" fill="#555555" rx="0.5" />
          <rect x="376" y="204" width="35" height="2" fill="#555555" rx="0.5" />
          <rect x="376" y="208" width="25" height="2" fill="#555555" rx="0.5" />

          <rect x="310" y="222" width="101" height="18" fill="#38212b" rx="2" />
          <rect x="315" y="227" width="25" height="8" fill="#ffd5e1" rx="1" />
          <circle cx="398" cy="231" r="2" fill="#ffd5e1" className="animate-pulse" />

          <text x="361" y="280" fill="#ffffff" fontWeight="bold" fontSize="10" textAnchor="middle" letterSpacing="0.05em">DYNAMIC UI</text>
          <text x="361" y="293" fill="#ffd5e1" fontWeight="bold" fontSize="10" textAnchor="middle" letterSpacing="0.05em">OUTPUT</text>
        </g>
      </svg>
    </div>
  );
}
