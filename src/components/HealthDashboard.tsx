import { motion } from "motion/react";
import { 
  ShieldAlert, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight, 
  Wrench, 
  Sparkles,
  RefreshCw
} from "lucide-react";
import { VehicleComponent, MaintenanceTimelineItem } from "../types";

interface HealthDashboardProps {
  components: VehicleComponent[];
  timeline: MaintenanceTimelineItem[];
  onSelectComponent: (id: string) => void;
  onResetData: () => void;
}

export default function HealthDashboard({ 
  components, 
  timeline, 
  onSelectComponent,
  onResetData 
}: HealthDashboardProps) {
  // Calculate aggregate score
  const totalScore = components.reduce((acc, curr) => acc + curr.healthScore, 0);
  const overallHealth = Math.round(totalScore / components.length);

  // Filter alerts & faults
  const warnings = components.filter(c => c.status === "Warning");
  const criticals = components.filter(c => c.status === "Critical");
  const allAlerts = [...criticals, ...warnings];

  // Upcoming maintenance
  const upcomingMaintenance = timeline.filter(item => item.urgency !== "Done").slice(0, 3);

  // Overall Status Rating
  const getOverallStatusText = (score: number) => {
    if (score >= 90) return { text: "SYSTEM NOMINAL", color: "text-[#00E676]", bg: "bg-[#00E676]/10" };
    if (score >= 70) return { text: "SERVICE REQUIRED", color: "text-[#FFB300]", bg: "bg-[#FFB300]/10" };
    return { text: "CRITICAL FAILURE RISK", color: "text-[#FF5252]", bg: "bg-[#FF5252]/10" };
  };

  const statusProfile = getOverallStatusText(overallHealth);

  return (
    <div className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6" id="dashboard-view">
      {/* 1.8fr - Center Panel (Main Metrics, Gauges & Active Diagnostics) */}
      <div className="flex flex-col gap-6 overflow-y-auto pr-2">
        {/* Core Vehicle Health Ring Hero Card */}
        <div className="glass-card-solid p-6 relative overflow-hidden flex items-center justify-between gap-6 neon-glow-accent">
          {/* Subtle ambient back lighting */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#00B8D9]/10 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="flex flex-col gap-3 max-w-[60%]">
            <span className="text-[11px] font-mono font-bold text-white/40 tracking-widest uppercase">
              System Diagnostics Summary
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight leading-tight">
              Aura Real-Time Health Diagnostics
            </h2>
            <p className="text-sm text-white/60">
              Continuous monitoring of {components.length} micro-sensor nodes. Drive motor, traction cells, safety braking, and thermal control systems are synced.
            </p>
            <div className="flex gap-3 mt-2">
              <span className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider ${statusProfile.color} ${statusProfile.bg}`}>
                {statusProfile.text}
              </span>
              <button 
                onClick={onResetData}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-xs font-mono font-medium text-white/80"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Re-calibrate Sensors</span>
              </button>
            </div>
          </div>

          {/* Epic Widescreen circular gauge */}
          <div className="relative flex items-center justify-center shrink-0 w-44 h-44 bg-black/20 rounded-full border border-white/5 shadow-inner">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="64"
                className="stroke-[#161B22]"
                strokeWidth="10"
                fill="transparent"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="64"
                className={`${
                  overallHealth >= 90 ? "stroke-[#00E676]" : overallHealth >= 70 ? "stroke-[#FFB300]" : "stroke-[#FF5252]"
                }`}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 64}
                initial={{ strokeDashoffset: 2 * Math.PI * 64 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 64 * (1 - overallHealth / 100) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-display font-extrabold text-4xl text-white leading-none">
                {overallHealth}
              </span>
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-mono mt-1 font-semibold">
                Health Index
              </span>
            </div>
          </div>
        </div>

        {/* Alerts Center - Active issues in clean landscape columns */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-[#FFB300]" />
              Today's Live Alerts ({allAlerts.length})
            </h3>
            <span className="text-xs font-mono text-white/40">Updated just now via CAN-bus</span>
          </div>

          {allAlerts.length === 0 ? (
            <div className="glass-card-solid p-8 flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#00E676]/10 flex items-center justify-center text-[#00E676]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">All Subsystems Fully Nominal</h4>
                <p className="text-sm text-[#8B949E] mt-1">No active diagnostic fault codes detected in powertrain or chassis controllers.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {allAlerts.map((component) => (
                <div 
                  key={component.id}
                  onClick={() => onSelectComponent(component.id)}
                  className={`glass-card-solid p-5 cursor-pointer hover:bg-white/5 transition-all flex flex-col justify-between h-[150px] relative ${
                    component.status === "Critical" ? "neon-glow-critical" : "neon-glow-warning"
                  }`}
                  id={`alert-card-${component.id}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        component.status === "Critical" ? "bg-[#FF5252]/10 text-[#FF5252]" : "bg-[#FFB300]/10 text-[#FFB300]"
                      }`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm tracking-wide leading-tight">{component.name}</h4>
                        <span className="font-mono text-[10px] text-white/40">{component.faultCode}</span>
                      </div>
                    </div>
                    <span className={`text-xs font-mono font-bold uppercase ${
                      component.status === "Critical" ? "text-[#FF5252]" : "text-[#FFB300]"
                    }`}>
                      {component.status}
                    </span>
                  </div>

                  <p className="text-xs text-white/60 line-clamp-2 pr-4 leading-relaxed">
                    {component.faultDescription}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#30363D]/30 pt-2.5">
                    <span className="text-xs font-semibold text-white/50">
                      Current: <span className="text-white font-mono">{component.value}</span>
                    </span>
                    <span className="text-xs font-semibold text-[#00B8D9] flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                      Inspect Telemetry <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Critical Systems List */}
        <div className="flex flex-col gap-3 mt-2">
          <h3 className="font-display font-bold text-xl text-white">Component Status Grid</h3>
          <div className="grid grid-cols-4 gap-3">
            {components.map((comp) => (
              <div
                key={comp.id}
                onClick={() => onSelectComponent(comp.id)}
                className="glass-card hover:bg-white/5 p-4 rounded-2xl cursor-pointer transition-all flex flex-col justify-between min-h-[110px]"
                id={`grid-comp-${comp.id}`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-white line-clamp-1">{comp.name.split(" ")[0]}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    comp.status === "Critical" ? "bg-[#FF5252]" : comp.status === "Warning" ? "bg-[#FFB300]" : "bg-[#00E676]"
                  }`} />
                </div>
                <div className="mt-3">
                  <div className="text-[10px] text-white/40 uppercase font-mono">Health</div>
                  <div className="text-lg font-display font-bold text-white mt-0.5">{comp.healthScore}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1.2fr - Right Panel (Fault Logs & Upcoming Maintenance calendar) */}
      <div className="flex flex-col gap-6 overflow-y-auto pl-4 border-l border-white/5">
        {/* Recent Fault Logs panel */}
        <div className="glass-card-solid p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-lg text-white">Recent DTC Fault Logs</h3>
            <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-white/80 font-mono border border-white/10">7 Active PIDs</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {components.filter(c => c.faultCode !== null).map((f) => (
              <div 
                key={f.id}
                onClick={() => onSelectComponent(f.id)}
                className="p-3 bg-white/3 rounded-xl border border-white/5 hover:border-[#FFB300]/30 transition-colors cursor-pointer flex items-center justify-between"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-mono font-bold text-[#FFB300] uppercase">{f.faultCode}</span>
                  <span className="text-sm font-semibold text-[#C9D1D9]">{f.name}</span>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-mono bg-[#FF5252]/10 text-[#FF5252] px-2 py-0.5 rounded">
                    {f.status === "Critical" ? "STOP" : "WARN"}
                  </span>
                  <span className="text-[10px] text-white/40 font-mono">Bus ID: CAN_CH_2</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Maintenance Timeline */}
        <div className="glass-card p-5 flex flex-col gap-4 flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#00B8D9]" />
              Maintenance Schedule
            </h3>
            <span className="text-xs text-[#00B8D9] font-mono font-medium">Predictive Cycle ON</span>
          </div>

          <div className="flex flex-col gap-3.5">
            {upcomingMaintenance.map((m) => (
              <div 
                key={m.id}
                className="p-4 bg-white/3 rounded-xl border border-white/5 flex flex-col gap-2 relative overflow-hidden"
              >
                {/* Visual side highlights */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  m.urgency === "Overdue" ? "bg-[#FF5252]" : m.urgency === "Predictive" ? "bg-[#00B8D9]" : "bg-[#FFB300]"
                }`} />

                <div className="flex justify-between items-start pl-1">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-white/40 uppercase font-mono font-bold tracking-wide">{m.category}</span>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{m.service}</h4>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    m.urgency === "Overdue" ? "bg-[#FF5252]/10 text-[#FF5252]" : m.urgency === "Predictive" ? "bg-[#00B8D9]/10 text-[#00B8D9]" : "bg-[#FFB300]/10 text-[#FFB300]"
                  }`}>
                    {m.urgency}
                  </span>
                </div>

                <div className="flex justify-between items-center pl-1 text-xs text-white/40 border-t border-white/5 pt-2 font-mono">
                  <span>Target: {m.mileage.toLocaleString()} mi</span>
                  <span>Est: {m.costEstimate}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick link to mechanics or calendar */}
          <div className="bg-white/5 p-3.5 rounded-xl border border-white/10 flex items-center gap-3 mt-auto">
            <Sparkles className="w-5 h-5 text-[#00B8D9] shrink-0" />
            <p className="text-xs text-white/50 leading-relaxed">
              Our AI algorithms predict your <strong className="text-white">Coolant system</strong> requires mechanical intervention immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
