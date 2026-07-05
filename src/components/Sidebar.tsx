import { 
  LayoutDashboard, 
  Activity, 
  CircleDot, 
  LineChart, 
  Bot, 
  MapPin, 
  Settings, 
  ShieldAlert
} from "lucide-react";

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  alertCount: number;
}

export default function Sidebar({ activeView, setActiveView, alertCount }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: 0 },
    { id: "vehicle-health", label: "Vehicle Health", icon: Activity, badge: alertCount },
    { id: "tire-health", label: "Tire Health", icon: CircleDot, badge: 0 },
    { id: "predictive-maintenance", label: "Predictive Maint.", icon: LineChart, badge: 0 },
    { id: "ai-assistant", label: "AI Assistant", icon: Bot, badge: 0 },
    { id: "nearby-mechanics", label: "Nearby Mechanics", icon: MapPin, badge: 0 },
    { id: "settings", label: "Settings", icon: Settings, badge: 0 },
  ];

  return (
    <nav className="w-[280px] shrink-0 h-full glass-sidebar flex flex-col justify-between p-6 z-10 select-none" id="sidebar">
      {/* Upper Panel: Logo and Vehicle Name */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#00B8D9] to-[#00E676] flex items-center justify-center shadow-lg shadow-[#00B8D9]/20">
            <span className="font-display font-extrabold text-xl text-[#0D1117]">R</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-white leading-tight uppercase tracking-wider">
              AURA INFOTAIN
            </h1>
            <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono italic">
              v4.2 PRO SERIES
            </span>
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="text-[10px] text-white/40 uppercase font-mono tracking-wider">Propulsion Drive</div>
          <div className="text-sm font-bold text-white mt-1">Dual-Motor AWD</div>
          <div className="text-xs text-[#00E676] font-semibold mt-0.5">835 hp • Fully Calibrated</div>
        </div>

        {/* Navigation Touch Targets (min 56px height, spacious, large label) */}
        <div className="flex flex-col gap-2 mt-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full min-h-[56px] px-4 rounded-[24px] flex items-center justify-between text-left transition-all relative ${
                  isActive 
                    ? "bg-[#00B8D9] text-white shadow-xl shadow-[#00B8D9]/20" 
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
                id={`nav-item-${item.id}`}
              >
                <div className="flex items-center gap-4">
                  <Icon className="w-6 h-6" />
                  <span className="text-[18px] font-medium tracking-wide">
                    {item.label}
                  </span>
                </div>

                {/* Notification Alert Badges */}
                {item.badge > 0 && (
                  <span className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${
                    isActive ? "bg-[#0D1117] text-white" : "bg-[#FF5252] text-white animate-pulse"
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Branding Area */}
      <div className="border-t border-white/5 pt-4 flex flex-col gap-1 font-mono text-[10px] text-[#00B8D9]">
        <div className="flex justify-between">
          <span>HOST:</span>
          <span className="text-white/40">10.0.1.48</span>
        </div>
        <div className="flex justify-between">
          <span>TELEMETRY:</span>
          <span className="text-[#00E676]">SECURE</span>
        </div>
      </div>
    </nav>
  );
}
