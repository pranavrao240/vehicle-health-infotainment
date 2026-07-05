import { Wrench, Settings, Hammer, ShieldAlert, Sparkles, HelpCircle, CheckSquare } from "lucide-react";
import { VehicleComponent } from "../types";

interface HowToSolveProps {
  component: VehicleComponent;
}

export default function HowToSolve({ component }: HowToSolveProps) {
  const { diyRepair, proRepair } = component;

  return (
    <div className="h-full grid grid-cols-2 gap-6 overflow-hidden select-none" id="repair-split-pane">
      {/* LEFT SIDE: Professional Certified Repair */}
      <div className="glass-card p-5 flex flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00B8D9]/10 text-[#00B8D9] flex items-center justify-center">
                <Settings className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">Professional Service Path</h3>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Certified Automotive Standards</span>
              </div>
            </div>
            <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
              proRepair.difficulty === "Expert" || proRepair.difficulty === "Complex"
                ? "bg-[#FF5252]/10 text-[#FF5252]" : proRepair.difficulty === "Moderate" ? "bg-[#FFB300]/10 text-[#FFB300]" : "bg-[#00E676]/10 text-[#00E676]"
            }`}>
              {proRepair.difficulty} Level
            </span>
          </div>

          {/* Tools & Time summary row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/3 p-3 rounded-xl border border-white/5">
              <span className="text-[9px] text-white/40 uppercase font-mono font-bold">Labor Timeline</span>
              <div className="text-sm font-bold text-white mt-1">{proRepair.time}</div>
            </div>
            <div className="bg-white/3 p-3 rounded-xl border border-white/5">
              <span className="text-[9px] text-white/40 uppercase font-mono font-bold">Service Warranty</span>
              <div className="text-sm font-bold text-[#00E676] mt-1">12 Mo / 12,000 mi</div>
            </div>
          </div>

          {/* Required Professional Tools */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Specialized Shop Tools</h4>
            <div className="flex flex-wrap gap-2">
              {proRepair.tools.map((tool, idx) => (
                <span key={idx} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-semibold text-white/90 font-mono">
                  🛠 {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Professional Step by Step Instructions */}
          <div className="flex flex-col gap-2.5 mt-2">
            <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Precision Repair Protocol</h4>
            <div className="flex flex-col gap-3">
              {proRepair.steps.map((step, idx) => (
                <div key={idx} className="flex gap-3 items-start bg-white/3 p-3 rounded-xl border border-white/5">
                  <span className="w-5 h-5 shrink-0 rounded-full bg-[#00B8D9]/10 text-[#00B8D9] font-mono text-xs font-bold flex items-center justify-center border border-[#00B8D9]/30 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Warning footnote */}
        <div className="bg-[#00B8D9]/5 p-3 rounded-xl border border-[#00B8D9]/20 text-[11px] text-white/50 flex items-center gap-2 mt-4 font-mono leading-relaxed">
          <Sparkles className="w-4 h-4 text-[#00B8D9]" />
          <span>Professional paths are fully covered if your vehicle has active extended powertrain warranty logs.</span>
        </div>
      </div>

      {/* RIGHT SIDE: DIY Garage Repair */}
      <div className="glass-card p-5 flex flex-col justify-between overflow-y-auto">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFB300]/10 text-[#FFB300] flex items-center justify-center">
                <Hammer className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">DIY Garage / Self Care</h3>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Independent Mechanical Maintenance</span>
              </div>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 bg-amber-500/10 text-[#FFB300] rounded-full border border-amber-500/20">
              User Serviceable
            </span>
          </div>

          {/* DIY Basic tools selection - visually beautiful */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Basic DIY Tools Needed</h4>
            <div className="grid grid-cols-2 gap-2">
              {diyRepair.tools.map((tool, idx) => (
                <div key={idx} className="bg-white/3 p-2.5 rounded-xl border border-white/5 flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-[#00E676] shrink-0" />
                  <span className="text-xs font-semibold text-white/90 truncate">{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Critical Warnings - MUST stand out */}
          <div className="bg-[#FF5252]/10 border border-[#FF5252]/30 rounded-[20px] p-4 flex gap-3.5 items-start neon-glow-critical">
            <ShieldAlert className="w-6 h-6 text-[#FF5252] shrink-0 mt-0.5 animate-pulse" />
            <div className="flex flex-col gap-1">
              <span className="text-xs font-mono font-bold text-[#FF5252] uppercase tracking-widest">Crucial Safety Protocol</span>
              <p className="text-xs text-[#E6EDF2] leading-relaxed">
                {diyRepair.warning}
              </p>
            </div>
          </div>

          {/* Emergency / Roadside Bypass Guide */}
          <div className="flex flex-col gap-2.5 mt-2">
            <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono">Emergency / Roadside Response</h4>
            <div className="bg-white/3 p-4 rounded-[20px] border border-white/5 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-[#00B8D9]">BYPASS LOCK</span>
                <span>Active Roadside Override Options</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">
                {diyRepair.emergencyRepair}
              </p>
            </div>
          </div>
        </div>

        {/* Reassuring note */}
        <div className="bg-[#FFB300]/5 p-3 rounded-xl border border-[#FFB300]/20 text-[11px] text-white/50 flex items-center gap-2 mt-4 font-mono leading-relaxed">
          <HelpCircle className="w-4 h-4 text-[#FFB300]" />
          <span>If unsure about DIY specs, engage Aura Copilot AI to request mechanical walk-throughs.</span>
        </div>
      </div>
    </div>
  );
}
