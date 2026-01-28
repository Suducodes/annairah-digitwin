import React from 'react';
import { Smartphone, Cpu, Workflow, ArrowRight } from 'lucide-react';

export const ArchitectureGuide: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="border-b border-slate-800 pb-6">
        <h2 className="text-3xl font-bold text-white mb-2">Mobile Architecture Strategy</h2>
        <p className="text-slate-400 text-lg">Integration of Pixel 10 Pro (Tensor G5) for Edge AI Inference</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 mb-4 text-indigo-400">
            <Smartphone className="w-6 h-6" />
            <h3 className="font-bold text-lg">Device & Sensors</h3>
          </div>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Device:</strong> Pixel 10 Pro</span>
            </li>
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>SoC:</strong> Google Tensor G5 (Custom TPU)</span>
            </li>
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Primary Sensor:</strong> 50MP Main Camera (YOLO Input)</span>
            </li>
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Depth:</strong> Dual Pixel PD + ARCore Depth API (LiDAR fallback)</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 mb-4 text-indigo-400">
            <Workflow className="w-6 h-6" />
            <h3 className="font-bold text-lg">Inference Pipeline</h3>
          </div>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Model 1:</strong> YOLOv10 Nano (Int8 Quantized)</span>
            </li>
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Model 2:</strong> MediaPipe Pose (BlazePose)</span>
            </li>
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Delegate:</strong> NNAPI / TFLite GPU Delegate</span>
            </li>
            <li className="flex gap-2">
                <span className="text-indigo-500 font-bold">•</span>
                <span><strong>Latency Target:</strong> &lt; 15ms per frame</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-4 bg-slate-800/50 border-b border-slate-800 font-bold text-slate-200">
          Logic Flow: Injury to ESI Score
        </div>
        <div className="p-6 overflow-x-auto">
            <div className="flex items-center gap-4 text-sm min-w-[600px]">
                <div className="bg-indigo-900/30 border border-indigo-500/30 p-4 rounded text-center w-40">
                    <div className="font-bold text-indigo-300">YOLO Detection</div>
                    <div className="text-xs text-indigo-400 mt-1">"Heavy Bleeding"</div>
                </div>
                <ArrowRight className="text-slate-600" />
                <div className="bg-indigo-900/30 border border-indigo-500/30 p-4 rounded text-center w-40">
                    <div className="font-bold text-indigo-300">Resource Check</div>
                    <div className="text-xs text-indigo-400 mt-1">Requires Immediate Intervention?</div>
                </div>
                <ArrowRight className="text-slate-600" />
                <div className="bg-emerald-900/30 border border-emerald-500/30 p-4 rounded text-center w-40">
                    <div className="font-bold text-emerald-300">ESI Score</div>
                    <div className="text-xs text-emerald-400 mt-1">Calculated: 1 (Critical)</div>
                </div>
            </div>
            
            <div className="mt-8 space-y-4">
                <h4 className="text-sm font-bold text-slate-400">ESI Classification Rules</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-950 p-3 rounded border border-red-900/50">
                        <span className="text-red-400 font-bold text-xs">ESI 1 (Resuscitation)</span>
                        <p className="text-xs text-slate-400 mt-1">Unresponsive, heavy arterial bleed, intubated.</p>
                    </div>
                    <div className="bg-slate-950 p-3 rounded border border-orange-900/50">
                        <span className="text-orange-400 font-bold text-xs">ESI 2 (Emergent)</span>
                        <p className="text-xs text-slate-400 mt-1">High risk, severe pain, confused/lethargic.</p>
                    </div>
                     <div className="bg-slate-950 p-3 rounded border border-yellow-900/50">
                        <span className="text-yellow-400 font-bold text-xs">ESI 3 (Urgent)</span>
                        <p className="text-xs text-slate-400 mt-1">Two or more resources needed (X-ray + Lab).</p>
                    </div>
                     <div className="bg-slate-950 p-3 rounded border border-green-900/50">
                        <span className="text-green-400 font-bold text-xs">ESI 4/5 (Less Urgent)</span>
                        <p className="text-xs text-slate-400 mt-1">One or no resources needed.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};