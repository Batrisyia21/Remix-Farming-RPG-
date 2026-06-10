import { useState } from "react";
import { PYGAME_SCRIPTS } from "../data/pygameCode";
import { FileCode, Search, Copy, Check, Info } from "lucide-react";

export default function CodeBrowser({ selectedFile, setSelectedFile }: { selectedFile: string; setSelectedFile: (file: string) => void }) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const activeScript = PYGAME_SCRIPTS.find(s => s.filename === selectedFile) || PYGAME_SCRIPTS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeScript.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredScripts = PYGAME_SCRIPTS.filter(s =>
    s.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" id="code-browser">
      {/* Sidebar - Files catalog */}
      <div className="lg:col-span-1 space-y-3">
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white tracking-tight flex items-center gap-1.5">
              <FileCode className="text-teal-400 w-3.5 h-3.5" />
              Source Inventory
            </h3>
            <span className="text-[9px] bg-teal-500/10 text-teal-400 border border-teal-500/20 px-1.5 py-0.5 rounded font-mono font-medium">
              13 FILES
            </span>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-2 top-2 h-3 w-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search scripts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950/60 border border-slate-800 rounded-lg py-1 pl-7 pr-2.5 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500/30 transition-all font-sans"
            />
          </div>

          {/* File selector buttons */}
          <div className="space-y-0.5 max-h-[380px] overflow-y-auto pr-1 select-scrollbar">
            {filteredScripts.length === 0 ? (
              <div className="text-slate-500 text-[11px] text-center py-4">No matching files.</div>
            ) : (
              filteredScripts.map((script) => (
                <button
                  key={script.filename}
                  onClick={() => setSelectedFile(script.filename)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] font-mono transition-all flex items-center justify-between group cursor-pointer ${
                    selectedFile === script.filename
                      ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/15"
                      : "text-slate-400 hover:text-slate-205 hover:bg-slate-850/60 border border-transparent"
                  }`}
                >
                  <span className="truncate">{script.filename}</span>
                  <span className="text-[9px] text-slate-500 group-hover:text-emerald-400 transition-all font-sans">
                    {script.filename.endsWith(".db") ? "SQL" : "PY"}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* System parameters descriptor */}
        <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-800 space-y-1.5">
          <div className="flex items-start gap-2">
            <Info className="text-amber-450 w-3.5 h-3.5 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-[11px] font-bold text-slate-350">Pygame Runtime Guide</h4>
              <p className="text-[10px] text-slate-500 leading-normal mt-0.5">
                To test locally: install via <code className="text-slate-400 font-mono">pip install pygame google-genai</code>. Keep all scripts in same directory as <code className="text-slate-400 font-mono">main.py</code>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Code Viewer Panel */}
      <div className="lg:col-span-3 flex flex-col bg-slate-950/40 rounded-xl border border-slate-800 overflow-hidden shadow-lg h-[500px]">
        {/* Header toolbar */}
        <div className="bg-slate-900/60 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400/80"></span>
              <span className="w-2 h-2 rounded-full bg-amber-400/80"></span>
              <span className="w-2 h-2 rounded-full bg-emerald-400/80"></span>
              <span className="text-[11px] font-mono text-slate-400 ml-1 font-semibold">
                {activeScript.filename}
              </span>
            </div>
            <p className="text-slate-500 text-[10px] mt-0.5 border-l-2 border-emerald-500/40 pl-1.5">
              {activeScript.description}
            </p>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 text-slate-200 hover:text-slate-100 hover:bg-slate-700 font-bold rounded-md text-[10px] transition-all cursor-pointer border border-slate-700"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy Draft
              </>
            )}
          </button>
        </div>

        {/* Code workspace */}
        <div className="p-3 overflow-auto flex-1 font-mono text-[11px] text-slate-300 bg-slate-950 select-text selection:bg-emerald-550/30 select-scrollbar">
          <pre className="p-1 leading-normal">
            <code>{activeScript.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
