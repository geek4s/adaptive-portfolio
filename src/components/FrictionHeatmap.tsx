import { useState, useEffect } from "react";

export default function FrictionHeatmap() {
  const ROWS = 10;
  const COLS = 16;
  const totalCells = ROWS * COLS;

  // Initialize canvas grid heat values (0 to 100)
  const [grid, setGrid] = useState<number[]>(() => Array(totalCells).fill(0));
  const [activeSensors, setActiveSensors] = useState(0);

  // Slowly dissipate heat over time
  useEffect(() => {
    const fade = setInterval(() => {
      setGrid((prevGrid) =>
        prevGrid.map((heat) => {
          if (heat <= 0) return 0;
          return Math.max(0, heat - 4); // cool down rate
        })
      );
    }, 120);

    return () => clearInterval(fade);
  }, []);

  // Update cell counts and intensity telemetry
  useEffect(() => {
    const active = grid.filter((h) => h > 0).length;
    setActiveSensors(active);
  }, [grid]);

  // Touch/Hover action
  const handleCellHover = (index: number) => {
    setGrid((prevGrid) => {
      const copy = [...prevGrid];
      // Increment heat, capping at 100
      copy[index] = Math.min(100, copy[index] + 45);

      // Bleed heat to neighbors for realistic thermal dissipation effects
      const row = Math.floor(index / COLS);
      const col = index % COLS;

      const neighbors = [
        { r: row - 1, c: col }, // top
        { r: row + 1, c: col }, // bottom
        { r: row, c: col - 1 }, // left
        { r: row, c: col + 1 }, // right
      ];

      neighbors.forEach((n) => {
        if (n.r >= 0 && n.r < ROWS && n.c >= 0 && n.c < COLS) {
          const neighborIndex = n.r * COLS + n.c;
          copy[neighborIndex] = Math.min(100, copy[neighborIndex] + 15);
        }
      });

      return copy;
    });
  };

  const handleClearMatrix = () => {
    setGrid(Array(totalCells).fill(0));
  };

  const getHeatColor = (heat: number) => {
    if (heat === 0) return "bg-[#141313]";
    if (heat < 15) return "bg-[#2d1b22]";
    if (heat < 40) return "bg-[#522b37]";
    if (heat < 70) return "bg-[#7c394c]";
    if (heat < 90) return "bg-[#bd5e78]";
    return "bg-[#ffd5e1] border-white shadow-lg shadow-pink-500/35"; // Peak temperature
  };

  const averageIntensity = Math.floor(
    grid.reduce((sum, val) => sum + val, 0) / (totalCells || 1)
  );

  return (
    <div id="friction-heatmap-panel" className="bg-[#1c1b1b] border border-neutral-805 rounded-lg p-5 text-white font-mono text-xs">
      {/* Top Telemetry */}
      <div className="flex justify-between items-center pb-3 border-b border-neutral-800 mb-4">
        <span className="text-white font-bold tracking-widest">SENSORY_DATA_PLOT // HEATMAP_772</span>
        <span className="text-[10px] text-[#ffd5e1] uppercase font-bold text-right">MENTAL_MODEL_MATCH: SYNCHRONIZED</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Heatmap Grid Matrix */}
        <div className="md:col-span-3 bg-neutral-950 p-2.5 rounded border border-neutral-900 overflow-hidden select-none">
          <div className="grid gap-0.5 aspect-[16/10] w-full" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}>
            {grid.map((heat, index) => (
              <div
                key={`cell-${index}`}
                id={`cell-${index}`}
                onMouseEnter={() => handleCellHover(index)}
                onTouchMove={(e) => {
                  const touch = e.touches[0];
                  const element = document.elementFromPoint(touch.clientX, touch.clientY);
                  if (element && element.id && element.id.startsWith("cell-")) {
                    const idx = parseInt(element.id.split("-")[1], 10);
                    if (!isNaN(idx)) handleCellHover(idx);
                  }
                }}
                className={`w-full h-full transition-all duration-300 ease-out border border-neutral-950/20 cursor-crosshair ${getHeatColor(
                  heat
                )}`}
              />
            ))}
          </div>
        </div>

        {/* Telemetry Display */}
        <div className="bg-[#121111] p-4 rounded border border-neutral-900 flex flex-col justify-between">
          <div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-2">THERMAL REGISTER</div>
            
            <div className="space-y-3 mt-4">
              <div>
                <span className="text-zinc-500 block text-[9px] uppercase">Active Coordinates</span>
                <span className="text-sm font-bold font-mono text-white">
                  {activeSensors} <span className="text-zinc-500 text-xs">/ 160 Sensors</span>
                </span>
              </div>
              
              <div>
                <span className="text-zinc-500 block text-[9px] uppercase">Average Heat Load</span>
                <span className="text-sm font-bold font-mono text-white">
                  {averageIntensity}% <span className="text-zinc-500 text-xs">INTENSITY</span>
                </span>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden mt-1 mt-1.5">
                  <div
                    className="bg-[#ffd5e1] h-full transition-all duration-150"
                    style={{ width: `${averageIntensity}%` }}
                  />
                </div>
              </div>

              <div>
                <span className="text-zinc-500 block text-[9px] uppercase">State Vector</span>
                <span className="text-xs font-mono text-[#ffd5e1]">
                  {averageIntensity > 40 ? "COGNITIVE_OVERLOAD_PREDICTED" : "OPTIMAL_LOAD_MATRIX"}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleClearMatrix}
            className="w-full mt-4 py-2 bg-transparent hover:bg-white/5 border border-neutral-800 hover:border-neutral-700 transition font-mono text-[10px] uppercase font-bold tracking-widest text-[#ffd5e1]"
          >
            Clear Thermal Data
          </button>
        </div>
      </div>
    </div>
  );
}
