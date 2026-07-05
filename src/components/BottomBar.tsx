import { Zap, Thermometer, Droplet, Flame, Wifi, Navigation } from "lucide-react";
import { CarStats, ConnectionState } from "../types";

interface BottomBarProps {
  stats: CarStats;
  connection: ConnectionState;
}

export default function BottomBar({ stats, connection }: BottomBarProps) {
  return (
    <footer className="h-[76px] shrink-0 glass-header px-6 flex items-center justify-between z-10 font-mono" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "none" }} id="bottom-bar">
      {/* Battery State of Charge */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 border border-[#00E676]/30 text-[#00E676]">
          <Zap className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">HV Battery</div>
          <div className="text-sm font-bold text-white">{stats.batterySoc}% SoC</div>
        </div>
      </div>

      {/* Coolant Thermal Management */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#00B8D9]/10 border border-[#00B8D9]/30 text-[#00B8D9]">
          <Thermometer className="w-5 h-5" />
        </div>
        <div>
          <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Coolant Temp</div>
          <div className={`text-sm font-bold ${stats.coolantTemp > 100 ? "text-[#FF5252]" : "text-white"}`}>
            {stats.coolantTemp}°C
          </div>
        </div>
      </div>

      {/* Engine/Motor Oil Pressure */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500/10 border border-[#FFB300]/30 text-[#FFB300]">
          <Droplet className="w-5 h-5" />
        </div>
        <div>
          <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Oil Pressure</div>
          <div className="text-sm font-bold text-white">{stats.oilPressure} PSI</div>
        </div>
      </div>

      {/* Simulated ICE Auxiliary Core */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400">
          <Flame className="w-5 h-5" />
        </div>
        <div>
          <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Aux Engine</div>
          <div className="text-sm font-bold text-white">{stats.engineTemp}°C</div>
        </div>
      </div>

      {/* Connectivity Status Badges */}
      <div className="flex items-center gap-6 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
        <div className="flex items-center gap-2">
          <Wifi className={`w-4 h-4 ${connection.internet ? "text-[#00B8D9]" : "text-[#FF5252]"}`} />
          <span className="text-xs font-semibold text-white/60">WiFi</span>
        </div>
        <div className="w-[1px] h-3 bg-white/10" />
        <div className="flex items-center gap-2">
          <Navigation className={`w-4 h-4 ${connection.gps ? "text-[#00E676]" : "text-white/30"}`} />
          <span className="text-xs font-semibold text-white/60">GPS</span>
        </div>
      </div>
    </footer>
  );
}
