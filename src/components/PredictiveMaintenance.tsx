import { useState } from "react";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";
import { 
  LineChart, 
  Calendar, 
  AlertTriangle, 
  CheckCircle, 
  ChevronRight, 
  TrendingUp, 
  ShieldAlert, 
  Hourglass,
  Clock,
  Briefcase
} from "lucide-react";
import { MaintenanceTimelineItem } from "../types";

interface PredictiveMaintenanceProps {
  timeline: MaintenanceTimelineItem[];
  onTriggerService: (serviceId: string) => void;
}

export default function PredictiveMaintenance({ timeline, onTriggerService }: PredictiveMaintenanceProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("m3"); // Default to the overdue one

  const selectedService = timeline.find(item => item.id === selectedServiceId) || timeline[0];

  // Remaining Useful Life (RUL) data for Recharts
  const rulData = [
    { name: "Coolant Valve", rul: 3, color: "#FF5252" },
    { name: "Brake Pads", rul: 15, color: "#FFB300" },
    { name: "Tire Tread", rul: 54, color: "#FFB300" },
    { name: "Cabin HEPA", rul: 78, color: "#00E676" },
    { name: "Drive Stator", rul: 95, color: "#00E676" },
    { name: "HV Batteries", rul: 98, color: "#00E676" },
  ];

  const handleCompleteService = (serviceId: string) => {
    onTriggerService(serviceId);
  };

  return (
    <div className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6" id="predictive-maint-view">
      {/* LEFT COLUMN: RUL Charts & Timeline Scroll */}
      <div className="flex flex-col gap-5 overflow-y-auto pr-2">
        {/* Remaining Useful Life (RUL) Chart */}
        <div className="glass-card-solid p-5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <Hourglass className="w-5 h-5 text-[#00B8D9]" />
                Remaining Useful Life (RUL) Index
              </h3>
              <p className="text-xs text-white/60 mt-0.5">Machine learning algorithm calculation comparing current usage vs. component fatigue curves.</p>
            </div>
            <span className="text-[10px] font-mono text-[#00B8D9] border border-[#00B8D9]/30 bg-[#00B8D9]/10 px-2 py-0.5 rounded font-semibold">
              PREDICTIVE ENGINE V2.1
            </span>
          </div>

          {/* Recharts Bar chart */}
          <div className="h-[180px] w-full font-mono text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rulData} layout="vertical" margin={{ top: 5, right: 15, left: 15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke="rgba(255,255,255,0.3)" tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.8)" tickLine={false} width={100} />
                <Tooltip 
                  cursor={{ fill: "rgba(22,27,34,0.4)" }}
                  contentStyle={{ backgroundColor: "rgba(22, 27, 34, 0.9)", borderColor: "rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", backdropFilter: "blur(8px)" }}
                />
                <Bar dataKey="rul" radius={[0, 8, 8, 0]} barSize={16}>
                  {rulData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Predictive Maintenance Timeline Scroll */}
        <div className="flex flex-col gap-3">
          <h3 className="font-display font-bold text-xl text-white">Active Service Forecast Timeline</h3>
          <div className="flex flex-col gap-3">
            {timeline.map((item) => {
              const isSelected = item.id === selectedServiceId;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedServiceId(item.id)}
                  className={`glass-card-solid p-4 cursor-pointer transition-all flex items-center justify-between group ${
                    isSelected 
                      ? "border-[#00B8D9] bg-white/5 shadow-md shadow-[#00B8D9]/5" 
                      : "hover:bg-white/5"
                  }`}
                  id={`timeline-item-${item.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      item.urgency === "Overdue" ? "bg-[#FF5252]/10 text-[#FF5252]" : item.urgency === "Predictive" ? "bg-[#00B8D9]/10 text-[#00B8D9]" : "bg-[#FFB300]/10 text-[#FFB300]"
                    }`}>
                      {item.urgency === "Overdue" ? "!" : "mi"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#00B8D9] transition-colors line-clamp-1">{item.service}</h4>
                      <div className="flex items-center gap-3 text-xs text-white/40 mt-1 font-mono">
                        <span>Target: {item.mileage.toLocaleString()} mi</span>
                        <span>•</span>
                        <span>Due Date: {item.dueDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      item.urgency === "Overdue" ? "bg-[#FF5252]/10 text-[#FF5252]" : item.urgency === "Predictive" ? "bg-[#00B8D9]/10 text-[#00B8D9]" : "bg-[#FFB300]/10 text-[#FFB300]"
                    }`}>
                      {item.urgency}
                    </span>
                    <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-[#00B8D9] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Service Details & Scheduling (1.2fr) */}
      <div className="flex flex-col gap-5 overflow-y-auto pl-4 border-l border-white/5 justify-between h-full">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Forecast Analysis</span>
            <h3 className="font-display font-bold text-xl text-white">Service Specifications</h3>
          </div>

          {/* Details Panel */}
          <div className="glass-card p-5 flex flex-col gap-4">
            <div className="flex justify-between items-start border-b border-white/5 pb-3">
              <div>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Subsystem</span>
                <div className="text-sm font-bold text-white mt-0.5">{selectedService.category}</div>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-white/5 px-2.5 py-1 rounded border border-white/10">
                DTC Safe
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] text-white/40 uppercase font-mono font-bold">Service Action</span>
              <p className="text-sm text-white/80 leading-relaxed">
                {selectedService.description}
              </p>
            </div>

            {/* Risk of ignoring */}
            <div className="bg-[#FF5252]/10 border border-[#FF5252]/20 p-3.5 rounded-xl flex gap-3 text-xs leading-relaxed">
              <ShieldAlert className="w-5 h-5 text-[#FF5252] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-semibold">Primary Risk if Ignored:</strong>
                <p className="text-white/50 text-xs mt-0.5">{selectedService.riskIfIgnored}</p>
              </div>
            </div>

            {/* Cost estimate */}
            <div className="bg-white/3 p-3.5 rounded-xl border border-white/5 flex justify-between items-center text-xs">
              <span className="text-white/40 font-semibold">Estimated Repair Cost</span>
              <span className="font-mono text-[#00E676] font-bold text-sm">{selectedService.costEstimate}</span>
            </div>
          </div>

          {/* Simulated scheduling info */}
          <div className="glass-card-solid p-4 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#00B8D9] shrink-0" />
            <div className="text-xs text-white/40">
              <span>Proposed Appointment slot: </span>
              <strong className="text-white block font-mono mt-0.5">July 22, 2026 @ 09:30 AM</strong>
            </div>
          </div>
        </div>

        {/* Large Touch Target Action Button (min 56px height) */}
        <button
          onClick={() => handleCompleteService(selectedService.id)}
          className="w-full min-h-[56px] py-3 bg-gradient-to-r from-[#00B8D9] to-cyan-600 hover:from-cyan-500 hover:to-cyan-700 active:scale-[0.98] transition-all rounded-2xl font-display font-bold text-[17px] text-[#0D1117] flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/10 mt-4 cursor-pointer"
          id="btn-complete-service"
        >
          <Briefcase className="w-5 h-5 text-[#0D1117]" />
          <span>Complete Scheduled Service</span>
        </button>
      </div>
    </div>
  );
}
