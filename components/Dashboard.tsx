import React, { useState, useEffect } from 'react';
import { Scene3D } from './Scene3D';
import { AlertTriangle, User, Activity, MessageSquare, RefreshCw, Radio } from 'lucide-react';
import { PatientData, LogEntry } from '../types';
import { GoogleGenAI } from "@google/genai";

interface DashboardProps {
  apiKey: string;
}

const INITIAL_LOGS: LogEntry[] = [
    { timestamp: "10:42:01", source: "System", message: "Digital Twin Server Initialized on port 8000", level: "info" },
    { timestamp: "10:42:03", source: "Pixel", message: "Connected: Pixel 10 Pro (Tensor G5)", level: "success" },
    { timestamp: "10:42:05", source: "Pixel", message: "Receiving ARCore Depth Frame Stream (30fps)", level: "info" },
    { timestamp: "10:42:06", source: "Backend", message: "YOLOv10-OpenVINO model loaded on CPU", level: "info" },
    { timestamp: "10:42:10", source: "AI", message: "Detected: Severe laceration left leg (Confidence: 0.92)", level: "warning" },
];

export const Dashboard: React.FC<DashboardProps> = ({ apiKey }) => {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [selectedPatient, setSelectedPatient] = useState<string>("Person A");
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const mockPatients: PatientData[] = [
    { id: "Person A", status: "Critical", heartRate: 115, spo2: 92, detectedInjuries: [{ id: "1", type: "Heavy Bleeding", location: "Left Leg", severity: "Critical", confidence: 0.94, timestamp: "Now" }], esiScore: 1 },
    { id: "Person B", status: "Critical", heartRate: 98, spo2: 96, detectedInjuries: [{ id: "2", type: "Fracture", location: "Right Arm", severity: "High", confidence: 0.88, timestamp: "Now" }], esiScore: 2 },
    { id: "Person C", status: "Stable", heartRate: 85, spo2: 99, detectedInjuries: [{ id: "3", type: "Abrasion", location: "Forehead", severity: "Low", confidence: 0.99, timestamp: "Now" }], esiScore: 4 },
  ];

  const currentPatient = mockPatients.find(p => p.id === selectedPatient) || mockPatients[0];

  const runGeminiAnalysis = async () => {
    if (!apiKey) return;
    setIsAnalyzing(true);
    setAiAnalysis("");
    
    try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `
            You are an expert emergency medical responder assistant.
            Analyze the following patient data from an accident scene:
            Patient ID: ${currentPatient.id}
            Status: ${currentPatient.status}
            Heart Rate: ${currentPatient.heartRate} bpm
            SpO2: ${currentPatient.spo2}%
            Injuries: ${JSON.stringify(currentPatient.detectedInjuries)}
            Current ESI Score: ${currentPatient.esiScore}

            Provide a concise clinical recommendation (max 50 words) and confirm if the ESI score is appropriate.
        `;
        
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });

        setAiAnalysis(response.text || "No response generated.");
        setLogs(prev => [{
            timestamp: new Date().toLocaleTimeString(),
            source: "AI",
            message: "Generated clinical recommendation for " + currentPatient.id,
            level: "success"
        }, ...prev]);

    } catch (error) {
        console.error(error);
        setAiAnalysis("Error generating analysis. Please check API Key.");
        setLogs(prev => [{
            timestamp: new Date().toLocaleTimeString(),
            source: "System",
            message: "Gemini API Error",
            level: "error"
        }, ...prev]);
    } finally {
        setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if(apiKey) {
        runGeminiAnalysis();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPatient, apiKey]);

  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      {/* 3D Scene - Takes up most space */}
      <div className="col-span-12 lg:col-span-8 h-[500px] lg:h-full flex flex-col gap-4">
        <Scene3D />
        
        {/* Live Feed / Sensor Data Panel */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-hidden flex flex-col">
            <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                <Radio className="w-4 h-4" /> LIVE SYSTEM LOGS
            </h3>
            <div className="flex-1 overflow-y-auto font-mono text-xs space-y-2 pr-2">
                {logs.map((log, i) => (
                    <div key={i} className="flex gap-3 border-b border-slate-800/50 pb-1">
                        <span className="text-slate-500 w-16 shrink-0">{log.timestamp}</span>
                        <span className={`w-16 shrink-0 font-bold ${
                            log.source === 'Pixel' ? 'text-blue-400' : 
                            log.source === 'AI' ? 'text-purple-400' : 'text-slate-300'
                        }`}>{log.source}</span>
                        <span className={`${
                            log.level === 'error' ? 'text-red-400' :
                            log.level === 'warning' ? 'text-orange-400' :
                            log.level === 'success' ? 'text-emerald-400' : 'text-slate-400'
                        }`}>{log.message}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Right Sidebar - Patient Data & AI */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 h-full overflow-y-auto">
        
        {/* Patient Selector */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Detected Subjects</h3>
            <div className="flex gap-2 overflow-x-auto pb-2">
                {mockPatients.map(p => (
                    <button
                        key={p.id}
                        onClick={() => setSelectedPatient(p.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            selectedPatient === p.id 
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                    >
                        {p.id}
                    </button>
                ))}
            </div>
        </div>

        {/* ESI & Vitals Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-${currentPatient.status === 'Critical' ? 'red' : currentPatient.status === 'Stable' ? 'emerald' : 'slate'}-500/20 rounded-bl-full`} />
            
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-1">{currentPatient.id}</h2>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                        currentPatient.status === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                        'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                        {currentPatient.status.toUpperCase()}
                    </span>
                </div>
                <div className="text-right">
                    <div className="text-xs text-slate-500 uppercase font-bold">ESI Score</div>
                    <div className="text-4xl font-black text-white">{currentPatient.esiScore}</div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                        <Activity className="w-3 h-3" /> HR (BPM)
                    </div>
                    <div className="text-xl font-mono text-white">{currentPatient.heartRate}</div>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                        <Activity className="w-3 h-3" /> SpO2 (%)
                    </div>
                    <div className="text-xl font-mono text-white">{currentPatient.spo2}</div>
                </div>
            </div>

            <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase">Detected Injuries (YOLOv10)</h3>
                {currentPatient.detectedInjuries.map((injury) => (
                    <div key={injury.id} className="flex items-center justify-between bg-slate-950 p-3 rounded border-l-2 border-orange-500">
                        <div>
                            <div className="text-sm font-medium text-slate-200">{injury.type}</div>
                            <div className="text-xs text-slate-500">{injury.location}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-mono text-orange-400">{(injury.confidence * 100).toFixed(0)}%</div>
                            <div className="text-[10px] text-slate-600">CONFIDENCE</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* AI Analysis Panel */}
        <div className="flex-1 bg-gradient-to-b from-indigo-900/20 to-slate-900 border border-indigo-500/20 rounded-xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" /> GEMINI ANALYSIS
                </h3>
                <button 
                    onClick={runGeminiAnalysis}
                    disabled={isAnalyzing}
                    className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 transition-colors"
                >
                    <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
                </button>
            </div>
            
            <div className="flex-1 bg-slate-950/50 rounded-lg p-4 border border-slate-800 text-sm leading-relaxed text-slate-300 overflow-y-auto">
                {apiKey ? (
                    isAnalyzing ? (
                        <div className="flex items-center gap-2 text-indigo-400 animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-indigo-400" /> Analyzing Vitals...
                        </div>
                    ) : aiAnalysis ? (
                        aiAnalysis
                    ) : (
                        <span className="text-slate-600 italic">Waiting for analysis...</span>
                    )
                ) : (
                     <div className="text-amber-500 text-xs border border-amber-500/20 bg-amber-500/10 p-2 rounded">
                        API Key missing. Please configure your environment to enable Gemini features.
                     </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};