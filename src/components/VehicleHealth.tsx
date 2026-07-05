import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";
import { 
  ArrowLeft, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight, 
  Gauge, 
  HeartPulse, 
  Wrench, 
  Activity, 
  Timer, 
  DollarSign, 
  ShieldAlert, 
  Play, 
  HelpCircle,
  Hammer
} from "lucide-react";
import { VehicleComponent } from "../types";
import HowToSolve from "./HowToSolve";

interface VehicleHealthProps {
  components: VehicleComponent[];
  selectedComponentId: string | null;
  setSelectedComponentId: (id: string | null) => void;
}

export default function VehicleHealth({ 
  components, 
  selectedComponentId, 
  setSelectedComponentId 
}: VehicleHealthProps) {
  const [showHowToSolve, setShowHowToSolve] = useState<boolean>(false);

  const selectedComponent = components.find(c => c.id === selectedComponentId);

  // Return to lists
  const handleBack = () => {
    if (showHowToSolve) {
      setShowHowToSolve(false);
    } else {
      setSelectedComponentId(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Healthy": return "text-[#00E676]";
      case "Warning": return "text-[#FFB300]";
      case "Critical": return "text-[#FF5252]";
      default: return "text-white";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "Healthy": return "bg-[#00E676]/10 border-[#00E676]/30";
      case "Warning": return "bg-[#FFB300]/10 border-[#FFB300]/30";
      case "Critical": return "bg-[#FF5252]/10 border-[#FF5252]/30";
      default: return "bg-gray-800";
    }
  };

  // If a component is selected and we want to view the "How to Solve" view
  if (selectedComponent && showHowToSolve) {
    return (
      <div className="h-full flex flex-col gap-4" id="how-to-solve-view">
        {/* Breadcrumb / Top Row */}
        <div className="flex items-center gap-4">
          <button 
            onClick={handleBack}
            className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white"
            id="btn-back-how-to-solve"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-display font-bold text-2xl text-white">Repair Guide: {selectedComponent.name}</h2>
            <p className="text-xs text-white/40">Diagnostic Trouble Code: <span className="font-mono text-[#00B8D9]">{selectedComponent.faultCode || "NONE"}</span></p>
          </div>
        </div>

        {/* The Split Screen How To Solve component */}
        <div className="flex-1 overflow-hidden">
          <HowToSolve component={selectedComponent} />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full">
      <AnimatePresence mode="wait">
        {!selectedComponent ? (
          /* ========================================================
             1. SUBSYSTEM LISTING GRID (Default state)
             ======================================================== */
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="h-full flex flex-col gap-4"
            id="components-list-container"
          >
            <div>
              <h2 className="font-display font-bold text-2xl text-white">Vehicle Subsystem Telemetry</h2>
              <p className="text-sm text-white/60">Select any primary hardware module to run detailed sensors inspections and check active diagnostic logs.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1 overflow-y-auto pb-4 pr-1">
              {components.map((comp) => (
                <div
                  key={comp.id}
                  onClick={() => setSelectedComponentId(comp.id)}
                  className={`glass-card-solid p-6 cursor-pointer hover:bg-white/5 hover:border-white/15 transition-all flex justify-between items-center group ${
                    comp.status === "Critical" ? "neon-glow-critical" : comp.status === "Warning" ? "neon-glow-warning" : "hover:shadow-lg hover:shadow-[#00B8D9]/5"
                  }`}
                  id={`subsystem-row-${comp.id}`}
                >
                  <div className="flex items-center gap-5">
                    {/* Status Circle & Health percentage */}
                    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-2xl bg-black/20 border border-white/5">
                      <HeartPulse className={`w-8 h-8 ${
                        comp.status === "Critical" ? "text-[#FF5252]" : comp.status === "Warning" ? "text-[#FFB300]" : "text-[#00E676]"
                      }`} />
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-white/40 uppercase">
                        {comp.category}
                      </span>
                      <h3 className="font-display font-bold text-lg text-white group-hover:text-[#00B8D9] transition-colors leading-tight">
                        {comp.name}
                      </h3>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-xs font-semibold text-white/50">
                          Value: <strong className="text-white font-mono">{comp.value || "Normal"}</strong>
                        </span>
                        <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                        <span className="text-xs font-semibold text-white/50">
                          Code: <strong className="text-white font-mono">{comp.faultCode || "None"}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider font-semibold">Node Health</div>
                      <div className={`text-2xl font-display font-bold ${
                        comp.status === "Critical" ? "text-[#FF5252]" : comp.status === "Warning" ? "text-[#FFB300]" : "text-[#00E676]"
                      }`}>
                        {comp.healthScore}%
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-[#00B8D9] transition-transform group-hover:translate-x-1 shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* ========================================================
             2. DEDICATED TELEMETRY SCREEN (Three-column layout)
             ======================================================== */
          <motion.div 
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6"
            id="component-details-container"
          >
            {/* Left 1.8fr - Gauge, Telemetry parameters & Historical Charts */}
            <div className="flex flex-col gap-5 overflow-y-auto pr-2">
              {/* Back Row */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleBack}
                  className="flex items-center justify-center w-11 h-11 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white"
                  id="btn-back-to-list"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{selectedComponent.category} Subsystem</span>
                  <h2 className="font-display font-bold text-2xl text-white leading-tight">{selectedComponent.name} Details</h2>
                </div>
              </div>

              {/* Central gauge and Telemetry summary in parallel wide row */}
              <div className="grid grid-cols-[1.3fr_1.7fr] gap-4">
                {/* Gauge box */}
                <div className="glass-card-solid p-5 flex flex-col items-center justify-center relative overflow-hidden h-[180px]">
                  {/* Gauge arc using SVG */}
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-28 h-28 transform -rotate-90">
                      <circle cx="56" cy="56" r="46" className="stroke-black/20" strokeWidth="8" fill="transparent" />
                      <circle 
                        cx="56" 
                        cy="56" 
                        r="46" 
                        className={`stroke-current ${
                          selectedComponent.status === "Critical" ? "text-[#FF5252]" : selectedComponent.status === "Warning" ? "text-[#FFB300]" : "text-[#00E676]"
                        }`} 
                        strokeWidth="8" 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 46}
                        strokeDashoffset={2 * Math.PI * 46 * (1 - selectedComponent.healthScore / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-3xl font-display font-extrabold text-white leading-none">
                        {selectedComponent.healthScore}%
                      </span>
                      <span className="text-[9px] text-white/40 uppercase font-mono font-semibold tracking-wider mt-0.5">
                        Calibration
                      </span>
                    </div>
                  </div>
                </div>

                {/* Telemetry quick sensors list */}
                <div className="glass-card-solid p-5 flex flex-col justify-between h-[180px]">
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Live Sensor Bus Telemetry</h4>
                  <div className="grid grid-cols-2 gap-3 mt-2 flex-1 items-center">
                    {selectedComponent.telemetry.map((t, idx) => (
                      <div key={idx} className="bg-white/3 p-2.5 rounded-xl border border-white/5 flex flex-col gap-0.5">
                        <span className="text-[10px] text-white/40 font-medium truncate">{t.label}</span>
                        <span className={`text-sm font-bold font-mono ${
                          t.status === "Critical" ? "text-[#FF5252]" : t.status === "Warning" ? "text-[#FFB300]" : "text-[#00E676]"
                        }`}>
                          {t.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Historical Wear Chart using recharts */}
              <div className="glass-card p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white font-display flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#00B8D9]" />
                    Historical Sensor Trend Cycle (60 Day Calibration)
                  </h3>
                  <span className="text-xs font-mono text-white/40">Sensor PIDs: CAN_BUS_H_112</span>
                </div>

                <div className="h-[210px] w-full font-mono text-xs mt-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={selectedComponent.history} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00B8D9" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#00B8D9" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" tickLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.3)" tickLine={false} domain={[0, 110]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "rgba(22, 27, 34, 0.9)", borderColor: "rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", backdropFilter: "blur(8px)" }}
                        labelStyle={{ fontWeight: "bold", color: "rgba(255,255,255,0.5)" }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#00B8D9" strokeWidth={2.5} fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Right 1.2fr - Diagnostic Details & Action Trigger */}
            <div className="flex flex-col gap-5 overflow-y-auto pl-4 border-l border-white/5 justify-between h-full">
              <div className="flex flex-col gap-4">
                {/* Status capsule */}
                <div className={`p-4 rounded-[20px] border flex items-center justify-between ${getStatusBg(selectedComponent.status)}`}>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`w-6 h-6 ${getStatusColor(selectedComponent.status)}`} />
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono">DTC Diagnostic Status</div>
                      <div className="text-sm font-bold text-white uppercase font-display">{selectedComponent.status} Level Detected</div>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold px-2 py-1 bg-black/30 rounded-lg">
                    {selectedComponent.faultCode || "NO_FAULT"}
                  </span>
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Fault Description</h4>
                  <p className="text-sm text-white/80 leading-relaxed bg-white/3 p-4 rounded-2xl border border-white/5">
                    {selectedComponent.faultDescription}
                  </p>
                </div>

                {/* Causes & Risks */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card p-3.5 flex flex-col gap-1">
                    <span className="text-[10px] text-white/40 uppercase font-mono font-bold">Possible Causes</span>
                    <ul className="text-xs text-[#C9D1D9] list-disc list-inside mt-1 space-y-1">
                      {selectedComponent.possibleCauses.map((cause, idx) => (
                        <li key={idx} className="leading-normal">{cause}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-card p-3.5 flex flex-col gap-1">
                    <span className="text-[10px] text-white/40 uppercase font-mono font-bold">Severity Analysis</span>
                    <p className="text-xs text-[#C9D1D9] leading-normal mt-1 pr-1">
                      {selectedComponent.riskAnalysis}
                    </p>
                  </div>
                </div>

                {/* Estimated Repair Parameters */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card-solid p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                      <DollarSign className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[9px] text-white/40 uppercase font-mono">Est. Repair Cost</div>
                      <div className="text-xs font-bold text-white">{selectedComponent.estimatedRepairCost}</div>
                    </div>
                  </div>

                  <div className="glass-card-solid p-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                      <Timer className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[9px] text-white/40 uppercase font-mono">Est. Labor Time</div>
                      <div className="text-xs font-bold text-white">{selectedComponent.estimatedTime}</div>
                    </div>
                  </div>
                </div>

                {/* Continue Driving Risk Badge */}
                <div className={`p-3.5 rounded-2xl border flex items-center gap-3 font-mono text-xs ${
                  selectedComponent.safeToContinueDriving 
                    ? "bg-[#00E676]/10 border-[#00E676]/20 text-[#00E676]" 
                    : "bg-[#FF5252]/10 border-[#FF5252]/20 text-[#FF5252] animate-pulse"
                }`}>
                  <ShieldAlert className="w-5 h-5" />
                  <div>
                    <span className="font-semibold uppercase tracking-wider block">
                      {selectedComponent.safeToContinueDriving ? "Safe to Continue Driving" : "DO NOT DRIVE - SCHEDULE SERVICE"}
                    </span>
                    <span className="text-[10px] text-white/40 leading-normal mt-0.5 block font-sans">
                      {selectedComponent.recommendedAction}
                    </span>
                  </div>
                </div>
              </div>

              {/* Large touch targets CTA button - MIN HEIGHT 56px */}
              <button
                onClick={() => setShowHowToSolve(true)}
                className="w-full min-h-[56px] py-3 bg-gradient-to-r from-[#00B8D9] to-cyan-600 hover:from-cyan-500 hover:to-cyan-700 active:scale-[0.98] transition-all rounded-2xl font-display font-bold text-[17px] text-[#0D1117] flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/10 mt-4 cursor-pointer"
                id="btn-trigger-solve-guide"
              >
                <Hammer className="w-5 h-5 text-[#0D1117]" />
                <span>Open Resolution & Repair Guide</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
