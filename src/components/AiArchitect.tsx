import React, { useState } from "react";
import { Sparkles, MessageSquare, Send, RotateCcw, Copy, Check, FileCode, Hammer, Heart, Compass, ShieldAlert, BadgeCheck } from "lucide-react";
import { VILLAGERS } from "../data/villagers";
import { Quest } from "../types";

export default function AiArchitect() {
  const [activeMode, setActiveMode] = useState<"chat" | "quest">("chat");

  // Chat/Architect states
  const [prompt, setPrompt] = useState<string>("");
  const [systemContext, setSystemContext] = useState<string>("Player Physics & Collision Layouts");
  const [response, setResponse] = useState<string>("Hello, developer! Select a system on the side panel or enter physical mechanics requirements. I will compile custom Pygame class scripts, SQL tables, and algorithms for your Farming life RPG!");
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Quest Generator states
  const [loadingQuest, setLoadingQuest] = useState<boolean>(false);
  const [questRequester, setQuestRequester] = useState<string>("Robin");
  const [questSeason, setQuestSeason] = useState<string>("Spring");
  const [questDiff, setQuestDiff] = useState<string>("Medium");
  const [questError, setQuestError] = useState<string>("");
  const [generatedQuest, setGeneratedQuest] = useState<Quest | null>({
    title: "Slightly Bruised Wood",
    requester: "Robin",
    description: "Hey there, farmer! I'm constructing a custom modular bookcase for Demetrius's research vault in the mountain cottage, but I ran out of dry Pine Wood. Could you swing by with 40 fresh boards from the forest?",
    reward: "180 Gold & 45 Friendship Points",
    objectives: [
      "Fell forest trees to gather 40 Pine Wood logs",
      "Deliver wood stack directly to Robin's Mountain Carpenter store"
    ]
  });

  const handleCopyCode = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleArchitectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    const originalPrompt = prompt;
    setPrompt("");

    try {
      const res = await fetch("/api/gemini/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: originalPrompt,
          system: systemContext,
        })
      });

      const data = await res.json();
      setResponse(data.text);
    } catch (err) {
      console.error(err);
      setResponse("### ⚠️ API Operational Error\nFailed to invoke server-side Gemini service. Verify that your `GEMINI_API_KEY` is fully configured in **Settings > Secrets** panels.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuest = async () => {
    if (loadingQuest) return;
    setLoadingQuest(true);
    setQuestError("");

    try {
      const res = await fetch("/api/gemini/generate-quest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          villagerName: questRequester,
          season: questSeason,
          difficulty: questDiff
        })
      });

      const data = await res.json();
      if (data.quest) {
        setGeneratedQuest(data.quest);
      } else {
        setQuestError("Failed to parse response payload.");
      }
    } catch (err) {
      console.error(err);
      setQuestError("Failed to compile custom quest via Gemini API.");
    } finally {
      setLoadingQuest(false);
    }
  };

  return (
    <div className="space-y-4" id="ai-architect-root">
      <div className="flex border-b border-slate-800 pb-3 justify-between items-center flex-col md:flex-row gap-2">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Sparkles className="text-indigo-400 w-4 h-4 animate-pulse" />
            Gemini Assistant: Core Co-Designer Studio
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5 font-sans leading-normal">
            Harness real intelligence via server-side Gemini API channels to build custom sub-mechanics.
          </p>
        </div>

        {/* Mode Toggles */}
        <div className="flex bg-slate-900 border border-slate-800 p-0.5 rounded-lg gap-1 select-none">
          <button
            onClick={() => setActiveMode("chat")}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded cursor-pointer transition-all flex items-center gap-1 ${
              activeMode === "chat" 
                ? "bg-slate-850 border-slate-705 text-amber-300 font-bold" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            System Designer
          </button>
          
          <button
            onClick={() => setActiveMode("quest")}
            className={`px-2.5 py-1 text-[11px] font-semibold rounded cursor-pointer transition-all flex items-center gap-1 ${
              activeMode === "quest" 
                ? "bg-slate-850 border-slate-705 text-amber-300 font-bold" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            Quest Architect
          </button>
        </div>
      </div>

      {/* --- DESIGNER MODE --- */}
      {activeMode === "chat" && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Side options */}
          <div className="lg:col-span-1 space-y-3">
            <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <div>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1.5">
                  1. Subject Context
                </span>
                <select
                  value={systemContext}
                  onChange={(e) => setSystemContext(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-805 rounded-lg py-1.5 pl-2 pr-6 text-xs text-slate-300 focus:outline-none focus:border-indigo-500/50 cursor-pointer"
                >
                  <option>Player Physics & Collision Layouts</option>
                  <option>Crop Databases & Irrigation Vectors</option>
                  <option>Procedural Mine block Durability</option>
                  <option>Willy's Slider mini-games loops</option>
                  <option>Blacksmith Forge & Recipes matrices</option>
                  <option>Relational SQLite Save/Writes routines</option>
                </select>
              </div>

              <div className="text-[10px] text-slate-500 leading-normal font-sans bg-slate-950/40 p-2 rounded border border-slate-850">
                <strong>System Guidance:</strong> Gemini analyzes your custom request, matches it directly with our established database schemas, and yields copyable, complete Python/Pygame integration scripts.
              </div>
            </div>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-3 flex flex-col bg-slate-900/40 rounded-xl border border-slate-800 overflow-hidden shadow-lg h-[460px]">
            {/* Header */}
            <div className="bg-slate-950/60 px-4 py-2 border-b border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase flex items-center gap-1">
                <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" /> Focus subject: {systemContext}
              </span>
              <button
                onClick={handleCopyCode}
                className="px-2.5 py-1 bg-slate-800 text-slate-300 hover:text-slate-100 text-xs font-bold rounded transition-all border border-slate-700/80 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Response area */}
            <div className="p-4 overflow-auto flex-1 font-sans text-xs text-slate-200 bg-transparent select-text leading-relaxed select-scrollbar">
              <div className="whitespace-pre-line max-w-none text-xs font-mono select-text">
                {response}
              </div>
              {loading && (
                <div className="py-3 text-center font-mono text-[10px] text-indigo-450 tracking-widest animate-pulse border-t border-slate-800/40 mt-3 leading-normal">
                  *** COMPILING BLUEPRINTS VIA GEMINI-3.5-FLASH ***
                </div>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleArchitectSubmit} className="p-3 bg-slate-950/60 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder="Ask architect to modify, refine, or write custom Python modules..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={loading}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-all font-sans disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-amber-955 font-bold rounded-lg text-xs tracking-tight shadow uppercase cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- QUEST GENERATOR MODE --- */}
      {activeMode === "quest" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Controls */}
          <div className="lg:col-span-1 bg-slate-900/40 p-4 rounded-xl border border-slate-800 space-y-3 shadow-md">
            <h4 className="text-[10px] font-bold text-slate-350 border-b border-slate-800 pb-1.5 uppercase tracking-wide">
              Generate RPG bulletin quest
            </h4>

            {questError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-1.5 text-[10px] rounded text-center font-sans">
                ⚠️ {questError}
              </div>
            )}

            {/* NPC selector */}
            <div>
              <label className="text-[9px] text-slate-550 font-bold block mb-1">NPC Requester</label>
              <select
                value={questRequester}
                onChange={(e) => setQuestRequester(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded py-1 pl-2 pr-8 text-xs text-slate-200 cursor-pointer focus:outline-none focus:border-indigo-500/50"
              >
                {VILLAGERS.slice(0, 10).map((v) => (
                  <option key={v.id} value={v.name}>{v.emoji} {v.name}</option>
                ))}
              </select>
            </div>

            {/* Season Selector */}
            <div>
              <label className="text-[9px] text-slate-550 font-bold block mb-1">World Season</label>
              <select
                value={questSeason}
                onChange={(e) => setQuestSeason(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded py-1 pl-2 pr-8 text-xs text-slate-200 cursor-pointer focus:outline-none focus:border-indigo-500/50"
              >
                <option>Spring</option>
                <option>Summer</option>
                <option>Fall</option>
                <option>Winter</option>
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="text-[9px] text-slate-550 font-bold block mb-1">Quest Difficulty</label>
              <select
                value={questDiff}
                onChange={(e) => setQuestDiff(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded py-1 pl-2 pr-8 text-xs text-slate-200 cursor-pointer focus:outline-none focus:border-indigo-500/50"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Heroic</option>
              </select>
            </div>

            <button
              onClick={handleGenerateQuest}
              disabled={loadingQuest}
              className="w-full py-1.5 bg-indigo-500 hover:bg-indigo-400 text-white text-[11px] font-bold font-mono tracking-wide rounded shadow uppercase transition-all select-none cursor-pointer disabled:opacity-40"
            >
              {loadingQuest ? "COMPILING QUEST..." : "GENERATE QUEST"}
            </button>
          </div>

          {/* Output view */}
          <div className="lg:col-span-2 flex items-center justify-center min-h-[300px]">
            {generatedQuest ? (
              <div className="w-full bg-slate-950/40 border-2 border-slate-800 p-4 rounded-xl font-mono relative shadow-xl">
                {/* Board sign */}
                <span className="absolute -top-2.5 left-4 bg-amber-900 text-amber-100 text-[9px] font-bold px-2 py-0.5 border border-amber-500/40 rounded shadow-md uppercase">
                  📌 HELP WANTED BOARD
                </span>

                <div className="space-y-3 mt-2">
                  <div>
                    <h3 className="text-xs font-bold text-yellow-500 uppercase">
                      Quest: "{generatedQuest.title}"
                    </h3>
                    <p className="text-[8px] text-slate-500 font-bold tracking-wider mt-0.5">
                      REQUESTER: {generatedQuest.requester} | DIFFICULTY: {questDiff.toUpperCase()}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed font-sans italic border-l-2 border-indigo-500/35 pl-2.5">
                    "{generatedQuest.description}"
                  </p>

                  <div className="space-y-1.5 border-t border-slate-800 w-full pt-3">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Objectives:</span>
                    <ul className="space-y-0.5 text-[11px]">
                      {generatedQuest.objectives.map((obj, idx) => (
                        <li key={idx} className="flex gap-2 items-start text-slate-350">
                          <span className="text-indigo-400 select-none">✔</span>
                          <span className="font-sans leading-normal">{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center bg-slate-950/65 px-2.5 py-1.5 border border-slate-800 rounded text-[11px] mt-3">
                    <span className="text-slate-500 font-bold uppercase text-[9px]">Loot Payouts:</span>
                    <span className="text-yellow-405 font-bold">{generatedQuest.reward}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-slate-600 italic text-[11px] text-center">Hit "Generate" to construct custom procedural bulletin board quests.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
