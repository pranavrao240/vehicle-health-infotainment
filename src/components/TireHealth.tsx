import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CircleDot, 
  HelpCircle, 
  Settings, 
  AlertTriangle, 
  TrendingDown, 
  Wrench, 
  Gauge, 
  Thermometer, 
  Activity,
  Plus
} from "lucide-react";
import { TireState } from "../types";

interface TireHealthProps {
  tires: TireState[];
  onUpdateTirePressure: (tireId: string, newPressure: number) => void;
}

export default function TireHealth({ tires, onUpdateTirePressure }: TireHealthProps) {
  const [selectedTireId, setSelectedTireId] = useState<string>("rl"); // Default to the warning one

  const selectedTire = tires.find(t => t.id === selectedTireId) || tires[0];

  const handleReinflate = () => {
    // Inflate to optimal 35 PSI
    onUpdateTirePressure(selectedTire.id, 35);
  };

  const getStatusBorder = (status: string) => {
    switch (status) {
      case "Critical": return "border-[#FF5252] shadow-[#FF5252]/10";
      case "Warning": return "border-[#FFB300] shadow-[#FFB300]/10";
      default: return "border-[#00E676] shadow-[#00E676]/5";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "Critical": return "text-[#FF5252]";
      case "Warning": return "text-[#FFB300]";
      default: return "text-[#00E676]";
    }
  };

  return (
    <div className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6" id="tires-view">
      {/* LEFT: Vehicle wireframe blueprint (1.8fr) */}
      <div className="glass-card-solid p-6 flex flex-col justify-between relative overflow-hidden">
        {/* Widescreen background ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,184,217,0.03)_0%,transparent_70%)] pointer-events-none" />

        <div className="flex justify-between items-start z-10">
          <div>
            <h2 className="font-display font-bold text-2xl text-white">Chassis & Tire Pressure Monitor</h2>
            <p className="text-xs text-white/60 mt-0.5">Continuous active roll-sensing and temperature monitoring via wireless rim transceivers.</p>
          </div>
          <span className="text-[10px] font-mono bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[#00E676] font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
            SENSORS ONLINE
          </span>
        </div>

        {/* Chassis blueprint grid container */}
        <div className="flex-1 flex items-center justify-center min-h-[360px] relative">
          {/* SVG Vehicle Wireframe Outline */}
          <svg className="w-[380px] h-[340px] text-white/10 opacity-35" viewBox="0 0 200 300" fill="none">
            {/* Outer body contour */}
            <path d="M40 50 C40 30, 160 30, 160 50 L160 250 C160 270, 40 270, 40 250 Z" stroke="rgba(255,255,255,0.08)" strokeWidth="2" strokeDasharray="3 3" />
            {/* Axles */}
            <line x1="20" y1="75" x2="180" y2="75" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
            <line x1="20" y1="225" x2="180" y2="225" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
            {/* Driveshaft core */}
            <rect x="95" y="75" width="10" height="150" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" />
            {/* Front & Rear Motors */}
            <rect x="75" y="55" width="50" height="30" rx="4" fill="rgba(255,255,255,0.04)" stroke="#00B8D9" strokeWidth="1.5" />
            <rect x="75" y="210" width="50" height="30" rx="4" fill="rgba(255,255,255,0.04)" stroke="#00B8D9" strokeWidth="1.5" />
          </svg>

          {/* Interactive Tire overlays */}
          {tires.map((tire) => {
            const isSelected = tire.id === selectedTireId;
            // Position settings based on ID
            let posClasses = "";
            switch (tire.id) {
              case "fl": posClasses = "top-[15%] left-[10%]"; break;
              case "fr": posClasses = "top-[15%] right-[10%]"; break;
              case "rl": posClasses = "bottom-[15%] left-[10%]"; break;
              case "rr": posClasses = "bottom-[15%] right-[10%]"; break;
            }

            return (
              <button
                key={tire.id}
                onClick={() => setSelectedTireId(tire.id)}
                className={`absolute w-[124px] p-3 rounded-2xl bg-black/60 backdrop-blur-md hover:bg-black/80 border-2 transition-all cursor-pointer flex flex-col gap-1 text-left ${posClasses} ${
                  isSelected ? "border-[#00B8D9] scale-105 shadow-lg shadow-[#00B8D9]/10" : getStatusBorder(tire.status)
                }`}
                id={`tire-node-${tire.id}`}
              >
                <div className="flex justify-between items-center border-b border-white/5 pb-1">
                  <span className="text-[10px] font-bold text-white uppercase">{tire.id} Wheel</span>
                  <div className={`w-2 h-2 rounded-full ${
                    tire.status === "Critical" ? "bg-[#FF5252]" : tire.status === "Warning" ? "bg-[#FFB300]" : "bg-[#00E676]"
                  }`} />
                </div>
                <div className="mt-1 flex justify-between items-end">
                  <div>
                    <div className="text-xl font-mono font-bold text-white">{tire.pressure}</div>
                    <div className="text-[9px] text-white/40 uppercase font-mono font-semibold">PSI</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-medium text-white">{tire.temperature}°C</div>
                    <div className="text-[9px] text-white/40 uppercase font-mono font-semibold">Temp</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tire recommendation bar */}
        <div className="bg-white/5 p-3.5 rounded-2xl border border-white/10 flex justify-between items-center text-xs font-mono z-10">
          <span className="text-white/40">RECOMMENDED: <strong className="text-white">35 PSI</strong> (COLOURED SHIFT +/- 3 PSI)</span>
          <span className="text-white/40">MAX SAFE INFLATION: <strong className="text-[#FF5252]">44 PSI</strong></span>
        </div>
      </div>

      {/* RIGHT: Selected Tire details and Simulation (1.2fr) */}
      <div className="flex flex-col gap-5 overflow-y-auto pl-4 border-l border-white/5 justify-between h-full">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Telemetry Target</span>
            <h3 className="font-display font-bold text-xl text-white">{selectedTire.name} Details</h3>
          </div>

          {/* Large display readings */}
          <div className="glass-card-solid p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-white/40 font-medium font-mono">Tire Core Status</span>
              <span className={`text-xs font-mono font-bold uppercase ${getStatusText(selectedTire.status)}`}>
                {selectedTire.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5 border-t border-white/5 pt-3.5">
              <div className="bg-white/3 p-3 rounded-xl border border-white/5 flex items-center gap-3">
                <Gauge className="w-5 h-5 text-[#00B8D9]" />
                <div>
                  <div className="text-[9px] text-white/40 uppercase font-mono">Air Pressure</div>
                  <div className="text-base font-bold font-mono text-white">{selectedTire.pressure} PSI</div>
                </div>
              </div>

              <div className="bg-white/3 p-3 rounded-xl border border-white/5 flex items-center gap-3">
                <Thermometer className="w-5 h-5 text-orange-400" />
                <div>
                  <div className="text-[9px] text-white/40 uppercase font-mono">Chamber Temp</div>
                  <div className="text-base font-bold font-mono text-white">{selectedTire.temperature}°C</div>
                </div>
              </div>
            </div>
          </div>

          {/* Wear/Life percentage indicator */}
          <div className="glass-card p-4 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/50 font-medium">Estimated Remaining Tread Life</span>
              <span className="font-mono font-bold text-white">{selectedTire.wear}%</span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-3 bg-black/20 rounded-full overflow-hidden border border-white/5">
              <div 
                className={`h-full rounded-full ${
                  selectedTire.wear >= 70 ? "bg-[#00E676]" : selectedTire.wear >= 50 ? "bg-[#FFB300]" : "bg-[#FF5252]"
                }`}
                style={{ width: `${selectedTire.wear}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-white/40 mt-0.5">
              <span>0% (Slick)</span>
              <span>100% (New)</span>
            </div>
          </div>

          {/* Tire Service History */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Service History Logs</h4>
            <div className="glass-card-solid p-4 flex flex-col gap-2 text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/40">Last Rotated:</span>
                <span className="font-mono text-white font-bold">{selectedTire.lastServiced}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-white/40">Wear Pattern:</span>
                <span className="font-mono text-white font-bold">
                  {selectedTire.wear < 60 ? "Elevated Inner Toe Wear" : "Symmetric wear pattern"}
                </span>
              </div>
            </div>
          </div>

          {/* Specific warnings if applicable */}
          {selectedTire.pressure < 32 && (
            <div className="bg-[#FFB300]/10 border border-[#FFB300]/30 rounded-2xl p-3.5 flex gap-3 text-xs text-[#E6EDF2] leading-relaxed">
              <AlertTriangle className="w-5 h-5 text-[#FFB300] shrink-0 mt-0.5 animate-bounce" />
              <div>
                <strong className="text-[#FFB300]">Low Inflation Threshold Triggered!</strong>
                <p className="text-xs text-white/50 mt-1">Driving with low pressure increases rolling friction, accelerates tread wear, and decreases battery mileage by up to 6%.</p>
              </div>
            </div>
          )}
        </div>

        {/* Interactive re-inflate button */}
        <button
          onClick={handleReinflate}
          disabled={selectedTire.pressure === 35}
          className={`w-full min-h-[56px] py-3 rounded-2xl font-display font-bold text-[17px] flex items-center justify-center gap-2 transition-all ${
            selectedTire.pressure === 35 
              ? "bg-[#30363D]/30 border border-[#30363D] text-[#8B949E] cursor-not-allowed" 
              : "bg-[#00E676] hover:bg-[#00c853] text-[#0D1117] shadow-lg shadow-[#00E676]/10 active:scale-[0.98] cursor-pointer"
          }`}
          id="btn-reinflate-tire"
        >
          <Plus className="w-5 h-5" />
          <span>{selectedTire.pressure === 35 ? "Tire Pressure Optimal (35 PSI)" : "Run Re-inflation Pump"}</span>
        </button>
      </div>
    </div>
  );
}
