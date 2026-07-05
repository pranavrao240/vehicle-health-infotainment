/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HealthStatus = "Healthy" | "Warning" | "Critical";

export interface TelemetryPoint {
  label: string;
  value: string;
  status: HealthStatus;
}

export interface HistoryData {
  time: string;
  value: number;
}

export interface DIYRepairInfo {
  tools: string[];
  emergencyRepair: string;
  warning: string;
}

export interface ProRepairInfo {
  tools: string[];
  time: string;
  difficulty: "Easy" | "Moderate" | "Complex" | "Expert";
  steps: string[];
}

export interface VehicleComponent {
  id: string;
  name: string;
  category: string;
  healthScore: number;
  status: HealthStatus;
  value: string;
  unit: string;
  faultCode: string | null;
  faultDescription: string;
  possibleCauses: string[];
  riskAnalysis: string;
  estimatedRepairCost: string;
  estimatedTime: string;
  safeToContinueDriving: boolean;
  recommendedAction: string;
  telemetry: TelemetryPoint[];
  history: HistoryData[];
  diyRepair: DIYRepairInfo;
  proRepair: ProRepairInfo;
}

export interface TireState {
  id: "fl" | "fr" | "rl" | "rr";
  name: string;
  pressure: number; // PSI
  temperature: number; // °C
  wear: number; // Wear score 0-100
  status: HealthStatus;
  lastServiced: string;
}

export interface MaintenanceTimelineItem {
  id: string;
  mileage: number;
  service: string;
  category: string;
  dueDate: string;
  urgency: "Scheduled" | "Overdue" | "Predictive" | "Done";
  iconName: string;
  costEstimate: string;
  description: string;
  riskIfIgnored: string;
}

export interface Mechanic {
  id: string;
  name: string;
  distance: string;
  rating: number;
  reviews: number;
  phone: string;
  address: string;
  coordinates: { x: number; y: number }; // Simulated map layout relative %
  isTeslaCertified: boolean;
  isOpenNow: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "system";
  text: string;
  timestamp: string;
}

export interface ConnectionState {
  bluetooth: boolean;
  obd: boolean;
  gps: boolean;
  internet: boolean;
}

export interface CarStats {
  batterySoc: number; // %
  fuelLevel: number; // % or electric battery pack temp
  engineTemp: number; // °C
  coolantTemp: number; // °C
  oilPressure: number; // PSI
}
