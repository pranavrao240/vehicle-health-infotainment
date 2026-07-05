import { useState } from "react";
import { 
  MapPin, 
  Star, 
  Phone, 
  Navigation, 
  Award, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Compass
} from "lucide-react";
import { Mechanic } from "../types";

interface NearbyMechanicsProps {
  mechanics: Mechanic[];
}

export default function NearbyMechanics({ mechanics }: NearbyMechanicsProps) {
  const [selectedMechId, setSelectedMechId] = useState<string>("mec1");
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  const selectedMech = mechanics.find(m => m.id === selectedMechId) || mechanics[0];

  const handleStartNavigation = () => {
    setIsNavigating(!isNavigating);
  };

  return (
    <div className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6" id="mechanics-view">
      {/* LEFT: Large Interactive Vector Map (1.8fr) */}
      <div className="glass-card-solid overflow-hidden flex flex-col relative">
        
        {/* Widescreen Interactive Map canvas */}
        <div className="flex-1 bg-black/25 relative overflow-hidden select-none flex items-center justify-center">
          
          {/* Map Grid Grid lines overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px] opacity-10" />

          {/* Sci-Fi stylized Vector Roadways & waterways Map */}
          <svg className="absolute inset-0 w-full h-full text-white/5" xmlns="http://www.w3.org/2000/svg">
            {/* Waterway / River */}
            <path d="M-50,80 Q150,140 250,50 T650,220 T1100,100" fill="none" stroke="#003d4c" strokeWidth="32" strokeLinecap="round" className="opacity-40" />
            <path d="M-50,80 Q150,140 250,50 T650,220 T1100,100" fill="none" stroke="#00B8D9" strokeWidth="4" strokeLinecap="round" className="opacity-25" />

            {/* Road Networks */}
            {/* Main freeway */}
            <path d="M-10,250 L1100,250" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
            <path d="M-10,250 L1100,250" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="6 6" />

            {/* Diagonal road 1 */}
            <path d="M50,-10 L800,320" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            {/* Diagonal road 2 */}
            <path d="M800,-10 L100,320" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />

            {/* Local grids */}
            <path d="M120,50 L120,280" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />
            <path d="M480,20 L480,280" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />
            <path d="M600,100 L950,100" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="4" />

            {/* Glowing cyan navigation path to selected mechanic if active */}
            {isNavigating && (
              <>
                <path 
                  d={`M 400,150 L ${selectedMech.coordinates.x * 4.5 + 100},${selectedMech.coordinates.y * 2.2 + 40}`} 
                  fill="none" 
                  stroke="#00B8D9" 
                  strokeWidth="6" 
                  strokeLinecap="round" 
                  className="animate-pulse"
                />
                <path 
                  d={`M 400,150 L ${selectedMech.coordinates.x * 4.5 + 100},${selectedMech.coordinates.y * 2.2 + 40}`} 
                  fill="none" 
                  stroke="#00E676" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                />
              </>
            )}
          </svg>

          {/* Current Vehicle Position glowing marker */}
          <div 
            className="absolute z-10 flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: "400px", top: "150px" }}
          >
            <div className="w-5 h-5 rounded-full bg-cyan-500/25 flex items-center justify-center border-2 border-[#00B8D9] shadow-lg shadow-cyan-500/40 animate-pulse">
              <div className="w-2 h-2 rounded-full bg-[#00B8D9]" />
            </div>
            <span className="bg-black/60 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono font-bold text-white mt-1 uppercase tracking-wider">
              My R1T
            </span>
          </div>

          {/* Interactive Workshop map pins */}
          {mechanics.map((m) => {
            const isSelected = m.id === selectedMechId;
            // Map coordinates relative scale inside container
            const leftPos = m.coordinates.x * 4.5 + 100;
            const topPos = m.coordinates.y * 2.2 + 40;

            return (
              <button
                key={m.id}
                onClick={() => setSelectedMechId(m.id)}
                className="absolute z-10 flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-110"
                style={{ left: `${leftPos}px`, top: `${topPos}px` }}
                id={`map-pin-${m.id}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                  isSelected 
                    ? "bg-[#00B8D9] border-[#00E676] scale-115 text-[#0d1117] shadow-lg shadow-[#00B8D9]/40" 
                    : "bg-black/50 border-white/10 text-white/40 hover:border-white/20"
                }`}>
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <span className="bg-black/60 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded text-[8px] font-bold text-white mt-1 shadow truncate max-w-[80px]">
                  {m.name.split(" ")[0]}
                </span>
              </button>
            );
          })}

          {/* GPS Step by Step HUD overlay if navigating */}
          {isNavigating && (
            <div className="absolute top-4 left-4 bg-black/60 border border-[#00E676]/30 px-4 py-3 rounded-2xl flex items-center gap-3 z-20 shadow-xl backdrop-blur-md">
              <div className="w-9 h-9 rounded-xl bg-[#00E676]/10 text-[#00E676] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: "15s" }} />
              </div>
              <div className="font-mono text-xs">
                <span className="text-white/40 uppercase block text-[9px] font-bold">Navigation Route Active</span>
                <span className="text-white font-bold block mt-0.5">Route to {selectedMech.name} ({selectedMech.distance})</span>
                <span className="text-[#00E676] block mt-0.5">Turn right on Freeway Access Rd in 0.4 mi</span>
              </div>
            </div>
          )}
        </div>

        {/* Map legend status panel */}
        <div className="bg-white/5 p-3.5 border-t border-white/5 flex justify-between items-center text-xs font-mono">
          <span className="text-white/40">Linked Network: <strong className="text-white">Aura Cloud Locator v2</strong></span>
          <span className="text-white/40">Certified Centres: <strong className="text-[#00E676]">Active Filtering</strong></span>
        </div>
      </div>

      {/* RIGHT: Selected mechanic Details Card & List (1.2fr) */}
      <div className="flex flex-col gap-5 overflow-y-auto pl-4 border-l border-white/5 justify-between h-full">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Locate Specialists</span>
            <h3 className="font-display font-bold text-xl text-white">Certified Service Centers</h3>
          </div>

          {/* List panel */}
          <div className="flex flex-col gap-2.5">
            {mechanics.map((m) => {
              const isSelected = m.id === selectedMechId;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMechId(m.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col gap-1.5 ${
                    isSelected 
                      ? "bg-white/5 border-[#00B8D9] shadow-md shadow-[#00B8D9]/5" 
                      : "bg-white/3 border-white/5 hover:bg-white/5"
                  }`}
                  id={`mech-row-${m.id}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white line-clamp-1">{m.name}</h4>
                        {m.isTeslaCertified && (
                          <Award className="w-4 h-4 text-[#00E676] shrink-0" title="Premium EV Certified" />
                        )}
                      </div>
                      <span className="text-xs text-white/40 font-medium">{m.address}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-white shrink-0">{m.distance}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-2 text-xs font-mono text-white/40">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#FFB300] text-[#FFB300]" />
                      <strong className="text-white">{m.rating}</strong>
                      <span>({m.reviews})</span>
                    </div>
                    <span className={m.isOpenNow ? "text-[#00E676] font-semibold" : "text-[#FF5252] font-semibold"}>
                      {m.isOpenNow ? "OPEN NOW" : "CLOSED"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Mechanic Direct Action buttons */}
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            {/* Phone Dial target */}
            <a
              href={`tel:${selectedMech.phone}`}
              className="bg-white/5 hover:bg-white/10 p-3 rounded-2xl border border-white/10 flex items-center justify-center gap-2 transition-colors text-xs font-bold text-white"
              id="btn-call-mechanic"
            >
              <Phone className="w-4 h-4 text-[#00B8D9]" />
              <span>Call Workshop</span>
            </a>

            <div className="glass-card-solid p-3 flex items-center gap-2 text-xs">
              <Star className="w-4 h-4 text-[#FFB300]" />
              <div>
                <span className="text-[9px] text-white/40 uppercase font-mono">Expert Rating</span>
                <span className="font-bold text-white block mt-0.5">{selectedMech.rating} Stars</span>
              </div>
            </div>
          </div>

          {/* Start navigation large touch target (min 56px height) */}
          <button
            onClick={handleStartNavigation}
            className={`w-full min-h-[56px] py-3 rounded-2xl font-display font-bold text-[17px] flex items-center justify-center gap-2 transition-all ${
              isNavigating 
                ? "bg-[#FF5252] hover:bg-red-600 text-white shadow-lg shadow-red-900/10 cursor-pointer" 
                : "bg-[#00B8D9] hover:bg-cyan-400 text-[#0D1117] shadow-lg shadow-cyan-900/10 cursor-pointer"
            }`}
            id="btn-start-navigation"
          >
            <Navigation className="w-5 h-5" />
            <span>{isNavigating ? "Cancel Widescreen Navigation" : "Start Turn-by-Turn GPS"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
