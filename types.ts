export interface Injury {
  id: string;
  type: string;
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  confidence: number;
  location: string; // e.g., "Left Leg", "Head"
  timestamp: string;
}

export interface PatientData {
  id: string;
  status: 'Stable' | 'Critical' | 'Deceased';
  heartRate: number;
  spo2: number;
  detectedInjuries: Injury[];
  esiScore: number | null; // Emergency Severity Index (1-5)
}

export enum TabView {
  DASHBOARD = 'DASHBOARD',
  ARCHITECTURE = 'ARCHITECTURE',
  BACKEND_CODE = 'BACKEND_CODE',
  SETTINGS = 'SETTINGS'
}

export interface LogEntry {
  timestamp: string;
  source: 'System' | 'Pixel' | 'AI' | 'Backend';
  message: string;
  level: 'info' | 'warning' | 'error' | 'success';
}