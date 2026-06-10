import { useState, useEffect } from "react";
import { BookOpen, FileCode, PlayCircle, Sparkles, HelpCircle, ArrowRight, Github, Code, Info, HardDriveUpload, Check, Heart, Trophy, FileJson, Database } from "lucide-react";
import GddSection from "./components/GddSection";
import CodeBrowser from "./components/CodeBrowser";
import UiMockups from "./components/UiMockups";
import Simulators from "./components/Simulators";
import AiArchitect from "./components/AiArchitect";

export default function App() {
  const [activeTab, setActiveTab] = useState<"gdd" | "code" | "mockups" | "simulators" | "architect">("gdd");
  const [editorFile, setEditorFile] = useState<string>("main.py");
  const [apiStatus, setApiStatus] = useState<{ configured: boolean; message: string }>({
    configured: false,
    message: "Verifying API endpoints..."
  });

  useEffect(() => {
    // Check if Gemini API key secret is configured in backend Express environment
    fetch("/api/gemini/status")
      .then((res) => res.json())
      .then((data) => {
        setApiStatus(data);
      })
      .catch((err) => {
        console.error("Status check failed:", err);
        setApiStatus({
          configured: false,
          message: "Could not establish connection to the backend full-stack server."
        });
      });
  }, []);

  const handleSidebarFileClick = (filename: string) => {
    setEditorFile(filename);
    setActiveTab("code");
  };

  return (
    <div className="h-screen bg-slate-950 text-slate-200 font-sans flex flex-col overflow-hidden select-none antialiased">
      {/* Dynamic API Config Toast Notification Banner if NOT initialized */}
      {!apiStatus.configured && (
        <div className="bg-amber-500/10 border-b border-slate-800 text-amber-300 px-4 py-1.5 text-center text-[11px] flex justify-center items-center gap-1.5 font-mono select-none shrink-0">
          <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>
            {apiStatus.message} Real-time Gemini conversations are disabled. Provide a <strong>GEMINI_API_KEY</strong> in <strong>Settings &gt; Secrets</strong> to activate.
          </span>
        </div>
      )}

      {/* Primary Header navbar - EXACT h-12 bg-slate-900 style from the design */}
      <header className="h-12 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 select-none">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center shrink-0">
            <div className="w-3 h-3 bg-white rotate-45"></div>
          </div>
          <h1 className="font-bold text-xs md:text-sm tracking-tight text-white flex items-center gap-2">
            PELICAN HARVEST : ARCHITECT
            <span className="text-[10px] text-slate-400 font-normal">v1.1.0</span>
          </h1>
          <span className={`px-2 py-0.5 rounded text-[9px] font-mono border uppercase ${
            apiStatus.configured 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
              : "bg-slate-800 text-slate-400 border-slate-700"
          }`}>
            {apiStatus.configured ? "AI ACTIVE" : "AI SANDBOX"}
          </span>
        </div>

        {/* Compact Center Navigation tabs styled like IDE settings */}
        <div className="hidden lg:flex items-center gap-6 text-[11px] font-semibold text-slate-400">
          <button onClick={() => setActiveTab("gdd")} className={`hover:text-white transition-colors cursor-pointer ${activeTab === "gdd" ? "text-emerald-400 font-bold" : ""}`}>DOCS.GDD</button>
          <button onClick={() => setActiveTab("code")} className={`hover:text-white transition-colors cursor-pointer ${activeTab === "code" ? "text-emerald-400 font-bold" : ""}`}>PYGAME_SCRIPTS</button>
          <button onClick={() => setActiveTab("mockups")} className={`hover:text-white transition-colors cursor-pointer ${activeTab === "mockups" ? "text-emerald-400 font-bold" : ""}`}>UI_SCREENS</button>
          <button onClick={() => setActiveTab("simulators")} className={`hover:text-white transition-colors cursor-pointer ${activeTab === "simulators" ? "text-emerald-400 font-bold" : ""}`}>SYSTEM_SIM</button>
          <button onClick={() => setActiveTab("architect")} className={`hover:text-white transition-colors cursor-pointer ${activeTab === "architect" ? "text-emerald-400 font-bold" : ""}`}>GEMINI_ARCHITECT</button>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:block w-24 md:w-32 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="w-[85%] h-full bg-emerald-500"></div>
          </div>
          <span className="text-[10px] font-mono text-slate-400">STAGE: 85%</span>
        </div>
      </header>

      {/* Main Core View Area with left-hand sidebar layout matching the Design */}
      <div className="flex-1 flex overflow-hidden">
        {/* Compact Explorer Sidebar */}
        <aside className="w-52 md:w-56 border-r border-slate-800 bg-slate-900/40 flex flex-col shrink-0 select-none hidden md:flex">
          <div className="p-3.5 space-y-4">
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2.5">Project Explorer</div>
              <ul className="space-y-1">
                <li className="flex items-center gap-2 px-2 py-1 bg-slate-800/60 rounded text-xs text-slate-300">
                  <span className="text-blue-400 text-[10px]">📁</span> python_rpg
                </li>
                <ul className="pl-4 space-y-0.5 mt-1">
                  <li onClick={() => handleSidebarFileClick("main.py")} className={`flex items-center gap-1.5 py-1 px-2 rounded text-[11px] cursor-pointer transition-colors ${editorFile === "main.py" && activeTab === "code" ? "bg-slate-800 text-emerald-400 font-bold" : "text-slate-400 hover:text-slate-200"}`}>
                    <span className="text-[10px]">📄</span> main.py
                  </li>
                  <li onClick={() => handleSidebarFileClick("sprites.py")} className={`flex items-center gap-1.5 py-1 px-2 rounded text-[11px] cursor-pointer transition-colors ${editorFile === "sprites.py" && activeTab === "code" ? "bg-slate-800 text-emerald-400 font-bold" : "text-slate-400 hover:text-slate-200"}`}>
                    <span className="text-[10px]">📄</span> sprites.py
                  </li>
                  <li onClick={() => handleSidebarFileClick("sqlite_schema.db")} className={`flex items-center gap-1.5 py-1 px-2 rounded text-[11px] cursor-pointer transition-colors ${editorFile === "sqlite_schema.db" && activeTab === "code" ? "bg-slate-800 text-emerald-400 font-bold" : "text-slate-400 hover:text-slate-200"}`}>
                    <span className="text-[10px]">📄</span> schema.db
                  </li>
                  <li onClick={() => handleSidebarFileClick("npc_agent.py")} className={`flex items-center gap-1.5 py-1 px-2 rounded text-[11px] cursor-pointer transition-colors ${editorFile === "npc_agent.py" && activeTab === "code" ? "bg-slate-800 text-emerald-400 font-bold" : "text-slate-400 hover:text-slate-200"}`}>
                    <span className="text-[10px]">📄</span> npc_agent.py
                  </li>
                </ul>
                <li onClick={() => setActiveTab("gdd")} className={`flex items-center gap-2 px-2 py-1 rounded text-xs cursor-pointer transition-colors ${activeTab === "gdd" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"}`}>
                  <span className="text-amber-400 text-[10px]">📂</span> specifications
                </li>
                <li onClick={() => setActiveTab("architect")} className={`flex items-center gap-2 px-2 py-1 rounded text-xs cursor-pointer transition-colors ${activeTab === "architect" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"}`}>
                  <span className="text-purple-400 text-[10px]">📂</span> ai_blueprints
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-auto border-t border-slate-800 p-3 bg-slate-950/40 space-y-2">
            <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">SQLite DB Status</div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Tables Indexed:</span>
              <span className="text-emerald-400 font-medium">3/3</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>Data Rows:</span>
              <span className="text-emerald-400 font-medium">1,492</span>
            </div>
          </div>
        </aside>

        {/* Content Workspace Frame */}
        <section className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
          {/* Editor Header Style tabs selector for active view */}
          <div className="flex border-b border-slate-800 bg-slate-900/40 overflow-x-auto shrink-0 scrollbar-none">
            {[
              { id: "gdd", name: "specification.md", subtitle: "DOCS" },
              { id: "code", name: "pygame_engine.py", subtitle: "CODE" },
              { id: "mockups", name: "ui_screens.mock", subtitle: "MOCK" },
              { id: "simulators", name: "physics_sim.py", subtitle: "PLAY" },
              { id: "architect", name: "gemini_architect.ai", subtitle: "AI" },
            ].map((tb) => (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id as any)}
                className={`px-4 py-2 border-r border-slate-800 text-xs flex items-center gap-2.5 transition-all text-left cursor-pointer shrink-0 ${
                  activeTab === tb.id
                    ? "bg-slate-950 text-emerald-400 font-semibold border-b-2 border-b-emerald-400"
                    : "text-slate-440 hover:text-slate-250 opacity-60"
                }`}
              >
                <span className="font-mono">{tb.name}</span>
                <span className="px-1 py-0.2 bg-slate-800 text-[8px] text-slate-500 rounded uppercase font-mono font-bold tracking-wider shrink-0">{tb.subtitle}</span>
              </button>
            ))}
          </div>

          {/* Quick Informative Info strip */}
          <div className="bg-slate-900/20 border-b border-slate-800/40 px-6 py-2.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 shrink-0 select-none">
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-1.5 py-0.5 rounded font-mono font-medium">BETA SPEC: RPG CORE v1.4</span>
              <p className="text-slate-400 text-[11px]">Real-time interactive Python structures generated from full-stack system data.</p>
            </div>
            <div className="flex gap-4 font-mono text-[10px] text-slate-500">
              <div>ENGINE: <span className="text-slate-300">PYGAME</span></div>
              <div>DB: <span className="text-slate-300">SQLITE3</span></div>
            </div>
          </div>

          {/* Actual display panel with custom view scrollbars */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 select-text select-scrollbar bg-slate-950/20">
            {activeTab === "gdd" && <GddSection />}
            {activeTab === "code" && <CodeBrowser selectedFile={editorFile} setSelectedFile={setEditorFile} />}
            {activeTab === "mockups" && <UiMockups />}
            {activeTab === "simulators" && <Simulators />}
            {activeTab === "architect" && <AiArchitect />}
          </main>
        </section>
      </div>

      {/* Footer compact status line - EXACT bg-emerald-900 border-t border-emerald-800 design style */}
      <footer className="h-8 bg-emerald-950 border-t border-emerald-800 flex items-center justify-between px-4 text-[10px] font-mono text-slate-100 uppercase select-none shrink-0 leading-none">
        <div className="flex gap-4 items-center">
          <span>LOC: 4,829</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span>FPS: 60.0</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span>THREADS: 4</span>
        </div>
        <div className="flex items-center gap-2 font-semibold">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
          <span>SYNCED WITH GEMINI-3.5-FLASH</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="hidden sm:inline">DATABASE: SQLITE3</span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span>BUILD: SUCCESS</span>
        </div>
      </footer>
    </div>
  );
}

