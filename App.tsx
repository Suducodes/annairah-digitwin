import React, { useState, useEffect } from 'react';
import { Activity, Box, Code, Cpu, Layers, LayoutDashboard, ShieldAlert, Terminal, FileText } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { ArchitectureGuide } from './components/Docs/ArchitectureGuide';
import { BackendGuide } from './components/Docs/BackendGuide';
import { TabView } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>(TabView.DASHBOARD);
  const [apiKey, setApiKey] = useState<string>('');
  const [isApiKeySet, setIsApiKeySet] = useState<boolean>(false);

  useEffect(() => {
    // Check if API key is in environment (simulated check)
    if (process.env.API_KEY) {
      setApiKey(process.env.API_KEY);
      setIsApiKeySet(true);
    }
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case TabView.DASHBOARD:
        return <Dashboard apiKey={apiKey} />;
      case TabView.ARCHITECTURE:
        return <ArchitectureGuide />;
      case TabView.BACKEND_CODE:
        return <BackendGuide />;
      default:
        return <Dashboard apiKey={apiKey} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-indigo-500 mb-1">
            <Box className="w-6 h-6" />
            <span className="font-bold text-lg tracking-wider">DIGI-TWIN</span>
          </div>
          <div className="text-xs text-slate-500 font-mono">ACCIDENT SCENE RESPONSE</div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab(TabView.DASHBOARD)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === TabView.DASHBOARD
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Live Dashboard</span>
          </button>

          <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Documentation
          </div>

          <button
            onClick={() => setActiveTab(TabView.ARCHITECTURE)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === TabView.ARCHITECTURE
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-5 h-5" />
            <span className="font-medium">Mobile Architecture</span>
          </button>

          <button
            onClick={() => setActiveTab(TabView.BACKEND_CODE)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === TabView.BACKEND_CODE
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Code className="w-5 h-5" />
            <span className="font-medium">Backend Scripts</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-2 bg-slate-800 rounded-lg">
            <div className={`w-2 h-2 rounded-full ${isApiKeySet ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            <div className="flex flex-col">
              <span className="text-xs font-medium text-slate-300">System Status</span>
              <span className="text-[10px] text-slate-500">{isApiKeySet ? 'Online' : 'Restricted Mode'}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 backdrop-blur-sm">
          <h1 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
            {activeTab === TabView.DASHBOARD && <><Activity className="w-5 h-5 text-indigo-500" /> Mission Control</>}
            {activeTab === TabView.ARCHITECTURE && <><Layers className="w-5 h-5 text-indigo-500" /> System Architecture</>}
            {activeTab === TabView.BACKEND_CODE && <><Terminal className="w-5 h-5 text-indigo-500" /> Deployment Scripts</>}
          </h1>
          <div className="flex items-center gap-4">
             <div className="px-3 py-1 bg-slate-800 rounded-full border border-slate-700 text-xs font-mono text-slate-400">
                v1.0.4-beta
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-slate-950 p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;