import { useState } from "react";
import { 
  Settings, 
  Cpu, 
  RefreshCw, 
  Wifi, 
  Sliders, 
  CheckCircle2, 
  Info,
  Shield,
  Gauge
} from "lucide-react";
import { ConnectionState, CarStats } from "../types";

interface SettingsProps {
  connection: ConnectionState;
  setConnection: (conn: ConnectionState) => void;
  stats: CarStats;
  setStats: (stats: CarStats) => void;
  onResetData: () => void;
}

export default function SettingsView({ 
  connection, 
  setConnection, 
  stats, 
  setStats, 
  onResetData 
}: SettingsProps) {
  const [speed, setSpeed] = useState<number>(0);
  const [climateTemp, setClimateTemp] = useState<number>(21.5);

  const handleToggle = (type: keyof ConnectionState) => {
    setConnection({
      ...connection,
      [type]: !connection[type],
    });
  };

  return (
    <div className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6" id="settings-view">
      {/* LEFT: Core Simulation Knobs & Calibration Control (1.8fr) */}
      <div className="flex flex-col gap-5 overflow-y-auto pr-2">
        <div>
          <h2 className="font-display font-bold text-2xl text-white">System Calibration & Infotainment Settings</h2>
          <p className="text-sm text-white/60">Configure simulated drive characteristics and ECU transponder connection states.</p>
        </div>

        {/* Infotainment Simulated Drive Sliders */}
        <div className="glass-card-solid p-5 flex flex-col gap-4">
          <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#00B8D9]" />
            ECU Signal Simulator (Drive Logs)
          </h3>

          <div className="grid grid-cols-2 gap-4 mt-1">
            {/* Speed slider */}
            <div className="bg-white/3 p-4 rounded-xl border border-white/5 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs text-white/40 font-semibold">
                <span>SIMULATED VEHICLE SPEED</span>
                <span className="font-mono text-white text-sm font-bold">{speed} MPH</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="85" 
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#00B8D9]"
              />
            </div>

            {/* Climate slider */}
            <div className="bg-white/3 p-4 rounded-xl border border-white/5 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs text-white/40 font-semibold">
                <span>CABIN CLIMATE TEMPERATURE</span>
                <span className="font-mono text-[#00E676] text-sm font-bold">{climateTemp.toFixed(1)}°C</span>
              </div>
              <input 
                type="range" 
                min="16" 
                max="28" 
                step="0.5"
                value={climateTemp}
                onChange={(e) => setClimateTemp(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#00E676]"
              />
            </div>
          </div>
        </div>

        {/* Manual hardware overrides */}
        <div className="glass-card-solid p-5 flex flex-col gap-4">
          <h3 className="font-display font-bold text-lg text-white">Wireless Sensor Gateway States</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/3 p-4 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-bold text-white">OBD-II Dongle Link</span>
                <span className="text-xs text-white/40">CAN-bus hardware receiver</span>
              </div>
              <button 
                onClick={() => handleToggle("obd")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold font-mono transition-colors ${
                  connection.obd ? "bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/30" : "bg-gray-800 text-white/40 border border-transparent"
                }`}
              >
                {connection.obd ? "LINKED" : "UNBOUND"}
              </button>
            </div>

            <div className="bg-white/3 p-4 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-bold text-white">Driver Bluetooth Mesh</span>
                <span className="text-xs text-white/40">Audio and contact sharing</span>
              </div>
              <button 
                onClick={() => handleToggle("bluetooth")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold font-mono transition-colors ${
                  connection.bluetooth ? "bg-[#00B8D9]/10 text-[#00B8D9] border border-[#00B8D9]/30" : "bg-gray-800 text-white/40 border border-transparent"
                }`}
              >
                {connection.bluetooth ? "LINKED" : "OFFLINE"}
              </button>
            </div>
          </div>
        </div>

        {/* Reset / Calibration trigger */}
        <div className="bg-[#FFB300]/5 border border-[#FFB300]/20 p-5 rounded-[24px] flex justify-between items-center gap-4">
          <div className="flex flex-col gap-1">
            <strong className="text-white text-sm">Force Sensor Calibration & Clearance</strong>
            <p className="text-xs text-white/40">This sweeps active memory registers, clears fault codes (re-inflating tires, resetting coolant thermals) to a baseline state of health.</p>
          </div>
          <button
            onClick={onResetData}
            className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FFB300] hover:bg-amber-400 font-display font-bold text-sm text-[#0D1117] cursor-pointer active:scale-95 transition-all"
            id="btn-recalibrate-settings"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            <span>Reset Telemetry</span>
          </button>
        </div>
      </div>

      {/* RIGHT: Vehicle HW details & Network Logs (1.2fr) */}
      <div className="flex flex-col gap-5 overflow-y-auto pl-4 border-l border-white/5 justify-between h-full">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Vehicle Specs</span>
            <h3 className="font-display font-bold text-xl text-white">System Information</h3>
          </div>

          {/* Details list */}
          <div className="glass-card p-5 flex flex-col gap-4 text-xs font-mono">
            <div className="flex justify-between items-center border-b border-white/5 pb-3 text-white/40">
              <span>PID Property</span>
              <span>Register Value</span>
            </div>

            <div className="flex justify-between">
              <span className="text-white/40">CHASSIS VIN:</span>
              <span className="text-white font-bold">5YJ3E1EB9JF******</span>
            </div>

            <div className="flex justify-between">
              <span className="text-white/40">OS REVISION:</span>
              <span className="text-white font-bold">AURA_R1T_v4.2.1-PRO</span>
            </div>

            <div className="flex justify-between">
              <span className="text-white/40">ECU firmware:</span>
              <span className="text-[#00E676] font-bold">SECURE (SHA256)</span>
            </div>

            <div className="flex justify-between">
              <span className="text-white/40">AI COPILOT:</span>
              <span className="text-white font-bold">Gemini 3.5 Flash</span>
            </div>

            <div className="flex justify-between">
              <span className="text-white/40">API LINK STATUS:</span>
              <span className="text-[#00B8D9] font-bold">ACTIVE PROXY</span>
            </div>
          </div>

          {/* Secure enclave check */}
          <div className="bg-[#161B22]/40 p-4 rounded-2xl border border-white/5 flex gap-3 text-xs leading-relaxed text-white/50">
            <Shield className="w-5 h-5 text-[#00E676] shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold block mb-1">Enclave Encryption Link</span>
              All sensory transmission over standard CAN-bus is fully AES-256 encrypted prior to leaving the vehicle frame.
            </div>
          </div>
        </div>

        {/* Informational credit */}
        <div className="glass-card-solid p-4 flex items-center gap-3">
          <Info className="w-5 h-5 text-white/40 shrink-0" />
          <span className="text-[11px] text-white/40 leading-normal font-mono">
            Licensed to pranavrao210@gmail.com.
          </span>
        </div>
      </div>
    </div>
  );
}
