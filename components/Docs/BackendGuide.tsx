import React from 'react';
import { Terminal, Copy } from 'lucide-react';

const FASTAPI_CODE = `
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse
import cv2
import numpy as np
import json

app = FastAPI()

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/sensor-stream")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Receive raw bytes (image) or text (JSON metadata)
            data = await websocket.receive_text() 
            # Parse JSON: { "type": "frame", "payload": "base64...", "sensors": {...} }
            data_json = json.loads(data)
            
            # Process logic (Stub)
            # if data_json['type'] == 'injury_alert':
            #     print(f"Alert: {data_json['severity']}")
            
            await manager.broadcast(f"Received frame at {data_json.get('timestamp')}")
            
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print("Pixel disconnected")

# Run with: uvicorn main:app --host 0.0.0.0 --port 8000
`.trim();

const OPENVINO_CODE = `
from openvino.runtime import Core
import cv2
import numpy as np

# 1. Initialize OpenVINO Core for 11th Gen Intel (Tiger Lake)
core = Core()

# 2. Load the model (YOLOv8 converted to OpenVINO IR format .xml)
# Optimization: FP16 is often faster on integrated Intel Xe Graphics
model_path = "yolov8n_openvino_model/yolov8n.xml"
model = core.read_model(model_path)

# 3. Compile model for the device
# "GPU" uses the Intel Iris Xe Graphics, "CPU" uses the i5/i7 cores.
# "AUTO" lets OpenVINO decide best throughput.
compiled_model = core.compile_model(model=model, device_name="AUTO")

input_layer = compiled_model.input(0)
output_layer = compiled_model.output(0)

def detect_injuries(frame):
    # Preprocessing (Resize to 640x640, Normalize)
    resized = cv2.resize(frame, (640, 640))
    input_tensor = np.expand_dims(resized.transpose(2, 0, 1), 0)
    
    # Inference
    results = compiled_model([input_tensor])[output_layer]
    
    # Post-processing (NMS, Class filtering) would go here...
    return results
`.trim();

export const BackendGuide: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="border-b border-slate-800 pb-6">
        <h2 className="text-3xl font-bold text-white mb-2">Backend & Deployment</h2>
        <p className="text-slate-400 text-lg">Python scripts for Laptop Server (FastAPI) and Model Optimization (OpenVINO)</p>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
             <div className="flex items-center justify-between px-4 py-3 bg-slate-800/50 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-bold text-slate-200">main.py (FastAPI Server)</span>
                </div>
                <button className="text-slate-500 hover:text-white transition-colors" title="Copy Code">
                    <Copy className="w-4 h-4" />
                </button>
             </div>
             <div className="p-4 bg-slate-950 overflow-x-auto">
                <pre className="text-xs font-mono text-emerald-400 leading-relaxed">
                    <code>{FASTAPI_CODE}</code>
                </pre>
             </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
             <div className="flex items-center justify-between px-4 py-3 bg-slate-800/50 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-bold text-slate-200">inference.py (OpenVINO Optimization)</span>
                </div>
                <button className="text-slate-500 hover:text-white transition-colors" title="Copy Code">
                    <Copy className="w-4 h-4" />
                </button>
             </div>
             <div className="p-4 bg-slate-950 overflow-x-auto">
                <pre className="text-xs font-mono text-blue-400 leading-relaxed">
                    <code>{OPENVINO_CODE}</code>
                </pre>
             </div>
             <div className="px-4 py-3 bg-blue-900/10 border-t border-slate-800">
                <p className="text-xs text-blue-300">
                    <strong>Note:</strong> For 11th Gen Intel CPUs, use `device_name="GPU"` to leverage the Iris Xe integrated graphics for significantly faster inference compared to CPU.
                </p>
             </div>
        </div>
      </div>
    </div>
  );
};