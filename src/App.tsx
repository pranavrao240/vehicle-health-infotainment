import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import BottomBar from "./components/BottomBar";
import HealthDashboard from "./components/HealthDashboard";
import VehicleHealth from "./components/VehicleHealth";
import TireHealth from "./components/TireHealth";
import PredictiveMaintenance from "./components/PredictiveMaintenance";
import AIAssistant from "./components/AIAssistant";
import NearbyMechanics from "./components/NearbyMechanics";
import SettingsView from "./components/Settings";

import { 
  INITIAL_CAR_STATS, 
  INITIAL_TIRE_STATES, 
  INITIAL_VEHICLE_COMPONENTS, 
  PREDICTIVE_TIMELINE, 
  NEARBY_MECHANICS 
} from "./data";
import { ConnectionState, CarStats, VehicleComponent, TireState, MaintenanceTimelineItem } from "./types";

export default function App() {
  const [activeView, setActiveView] = useState<string>("dashboard");

  // Global Diagnostic Toggles
  const [connection, setConnection] = useState<ConnectionState>({
    bluetooth: true,
    obd: true,
    gps: true,
    internet: true,
  });

  const [stats, setStats] = useState<CarStats>(INITIAL_CAR_STATS);
  const [components, setComponents] = useState<VehicleComponent[]>(INITIAL_VEHICLE_COMPONENTS);
  const [tires, setTires] = useState<TireState[]>(INITIAL_TIRE_STATES);
  const [timeline, setTimeline] = useState<MaintenanceTimelineItem[]>(PREDICTIVE_TIMELINE);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  // Quick navigation handler from alerts/logs
  const handleSelectComponent = (id: string) => {
    setSelectedComponentId(id);
    setActiveView("vehicle-health");
  };

  // Reinflate tire simulation handler
  const handleUpdateTirePressure = (tireId: string, newPressure: number) => {
    setTires(prev => 
      prev.map(t => {
        if (t.id === tireId) {
          return {
            ...t,
            pressure: newPressure,
            status: newPressure >= 32 && newPressure <= 38 ? "Healthy" : "Warning",
          };
        }
        return t;
      })
    );
  };

  // Mark maintenance forecast as resolved
  const handleTriggerService = (serviceId: string) => {
    setTimeline(prev => 
      prev.map(item => {
        if (item.id === serviceId) {
          return {
            ...item,
            urgency: "Done",
          };
        }
        return item;
      })
    );
  };

  // System recalibration & reset
  const handleResetData = () => {
    setComponents(INITIAL_VEHICLE_COMPONENTS);
    setTires(INITIAL_TIRE_STATES);
    setTimeline(PREDICTIVE_TIMELINE);
    setStats(INITIAL_CAR_STATS);
    setSelectedComponentId(null);
  };

  // Count active warnings or criticals
  const activeAlertCount = components.filter(c => c.status !== "Healthy").length;

  return (
    <div className="w-screen h-screen bg-[#0D1117] flex flex-col overflow-hidden text-[#E6EDF2] font-sans antialiased" id="infotainment-app">
      
      {/* Top 72px Status Bar */}
      <TopBar 
        connection={connection} 
        setConnection={setConnection} 
        activeView={activeView} 
      />

      {/* Main Core: Sidebar + Screen Panel */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left fixed 280px navigation rail */}
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView} 
          alertCount={activeAlertCount} 
        />

        {/* Center / Content Stage */}
        <main className="flex-1 p-6 overflow-hidden bg-[#0D1117] relative flex flex-col justify-between" id="stage-panel">
          
          {/* Subsystem views manager */}
          <div className="flex-1 overflow-hidden" id="view-router">
            {activeView === "dashboard" && (
              <HealthDashboard 
                components={components} 
                timeline={timeline} 
                onSelectComponent={handleSelectComponent} 
                onResetData={handleResetData}
              />
            )}

            {activeView === "vehicle-health" && (
              <VehicleHealth 
                components={components} 
                selectedComponentId={selectedComponentId}
                setSelectedComponentId={setSelectedComponentId}
              />
            )}

            {activeView === "tire-health" && (
              <TireHealth 
                tires={tires} 
                onUpdateTirePressure={handleUpdateTirePressure} 
              />
            )}

            {activeView === "predictive-maintenance" && (
              <PredictiveMaintenance 
                timeline={timeline} 
                onTriggerService={handleTriggerService} 
              />
            )}

            {activeView === "ai-assistant" && (
              <AIAssistant 
                components={components} 
              />
            )}

            {activeView === "nearby-mechanics" && (
              <NearbyMechanics 
                mechanics={NEARBY_MECHANICS} 
              />
            )}

            {activeView === "settings" && (
              <SettingsView 
                connection={connection} 
                setConnection={setConnection} 
                stats={stats} 
                setStats={setStats} 
                onResetData={handleResetData}
              />
            )}
          </div>
        </main>
      </div>

      {/* Bottom 76px Performance Dock */}
      <BottomBar 
        stats={stats} 
        connection={connection} 
      />
    </div>
  );
}
