import { useState, useEffect } from "react";
import { Bluetooth, Radio, Bell, Compass, Wifi, Cpu } from "lucide-react";
import { ConnectionState } from "../types";

interface TopBarProps {
  connection: ConnectionState;
  setConnection: (conn: ConnectionState) => void;
  activeView: string;
}

export default function TopBar({ connection, setConnection, activeView }: TopBarProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleConnection = (type: keyof ConnectionState) => {
    setConnection({
      ...connection,
      [type]: !connection[type],
    });
  };

  return (
    <header className="h-[72px] shrink-0 glass-header px-6 flex items-center justify-between z-10" id="top-bar">
      {/* Left: Brand name & Current Page Context */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00B8D9] animate-pulse" />
          <span className="text-2xl font-semibold tracking-tight text-white font-display">
            Rivian R1T
          </span>
        </div>
        <div className="h-4 w-[1px] bg-white/10" />
        <span className="text-white/70 text-sm font-medium tracking-wide uppercase">
          {activeView.replace("-", " ")} Mode
        </span>
      </div>

      {/* Center: Live Diagnostic Connection Hub */}
      <div className="flex items-center gap-6 bg-white/5 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-sm">
        <button
          onClick={() => toggleConnection("obd")}
          className={`flex items-center gap-2 text-xs font-mono font-medium transition-all ${
            connection.obd ? "text-[#00E676]" : "text-[#FF5252]"
          }`}
          id="btn-obd-toggle"
        >
          <Cpu className={`w-4 h-4 ${connection.obd ? "animate-pulse" : ""}`} />
          <span>OBD-II: {connection.obd ? "CONNECTED" : "OFFLINE"}</span>
        </button>

        <div className="w-[1px] h-3.5 bg-white/10" />

        <button
          onClick={() => toggleConnection("bluetooth")}
          className={`flex items-center gap-2 text-xs font-mono font-medium transition-all ${
            connection.bluetooth ? "text-[#00B8D9]" : "text-white/30"
          }`}
          id="btn-bt-toggle"
        >
          <Bluetooth className="w-4 h-4" />
          <span>BT: {connection.bluetooth ? "LINKED" : "SEARCHING"}</span>
        </button>

        <div className="w-[1px] h-3.5 bg-white/10" />

        <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#00E676]">
          <Compass className="w-4 h-4 text-[#00E676]" />
          <span>GPS: ACTIVE</span>
        </div>
      </div>

      {/* Right: Digital Clock, Active Alerts, & User profile */}
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2 text-xl font-mono font-semibold tracking-widest text-[#E0E0E0]">
          {time}
        </div>

        <div className="h-5 w-[1px] bg-white/10" />

        <div className="relative cursor-pointer hover:bg-white/10 p-2 rounded-full transition-colors border border-transparent hover:border-white/5" id="btn-notifications">
          <Bell className="w-5 h-5 text-white/50" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5252]" />
        </div>

        {/* User profile capsule */}
        <div className="flex items-center gap-3 bg-white/5 pl-3 pr-4 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
          <div className="w-8 h-8 rounded-full bg-[#00B8D9] border-2 border-white/20 flex items-center justify-center font-display font-bold text-xs text-[#0D1117] shadow-lg shadow-[#00B8D9]/20">
            PR
          </div>
          <span className="text-xs font-medium text-white/80">Pranav R.</span>
        </div>
      </div>
    </header>
  );
}
