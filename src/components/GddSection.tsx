import { useState } from "react";
import { DESIGN_DOCS, DesignCard } from "../data/designDoc";
import { BookOpen, Map, Database, Layout, Milestone, CheckCircle, HelpCircle } from "lucide-react";

export default function GddSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Game Overview", "World Design", "AI Features", "Technical Design", "Roadmap"];

  const filteredDocs = selectedCategory === "All" 
    ? DESIGN_DOCS 
    : DESIGN_DOCS.filter(d => d.category === selectedCategory);

  return (
    <div className="space-y-4" id="gdd-section">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
            <BookOpen className="text-emerald-400 w-5 h-5" />
            Game Design Document (GDD)
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">
            Comprehensive system specifications and design framework for Pelican RPG.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1 mt-2 md:mt-0 bg-slate-900/80 p-1 rounded-lg border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDocs.map((doc, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-850 bg-slate-900/40 p-4 flex flex-col justify-between hover:border-slate-700/50 transition-all shadow-md group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-1.5 py-0.5 rounded text-[9px] uppercase font-bold tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                  {doc.category}
                </span>
                <span className="text-slate-600 group-hover:text-amber-500/50 transition-all text-[10px]">
                  ★ SPECIFICATION
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-100 tracking-tight mb-1.5">
                {doc.title}
              </h3>
              <div className="text-slate-300 text-xs whitespace-pre-line leading-relaxed font-sans">
                {doc.content}
              </div>
            </div>

            {doc.tags && (
              <div className="flex flex-wrap gap-1 mt-3 pt-2.5 border-t border-slate-800">
                {doc.tags.map((tg, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono font-medium tracking-tight px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-850"
                  >
                    #{tg}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Visual SQLite Database Schema Component */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-4">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Database className="text-cyan-400 w-4 h-4" />
          Technical Blueprint: Relational Save System SQLite Schema
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Table: State */}
          <div className="border border-slate-800 bg-slate-950/40 rounded-lg overflow-hidden">
            <div className="bg-yellow-500/5 border-b border-slate-800 p-2 flex justify-between items-center">
              <span className="font-mono font-bold text-xs text-yellow-500">game_state</span>
              <span className="text-[8px] bg-yellow-500/10 text-yellow-400 px-1.5 py-0.5 rounded font-mono uppercase">TABLE</span>
            </div>
            <div className="p-2 font-mono text-[11px] space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>🔑 <span className="text-slate-200 font-bold">id</span></span>
                <span className="text-slate-500">INT PRIMARY</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ day</span>
                <span className="text-slate-500">INT (1-28)</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ season</span>
                <span className="text-slate-500">TEXT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ gold</span>
                <span className="text-slate-500">INT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ hour</span>
                <span className="text-slate-500">INT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ minute</span>
                <span className="text-slate-500">INT</span>
              </div>
            </div>
          </div>

          {/* Table: Inventory */}
          <div className="border border-slate-800 bg-slate-950/40 rounded-lg overflow-hidden">
            <div className="bg-cyan-500/5 border-b border-slate-800 p-2 flex justify-between items-center">
              <span className="font-mono font-bold text-xs text-cyan-400">inventory_items</span>
              <span className="text-[8px] bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded font-mono uppercase">TABLE</span>
            </div>
            <div className="p-2 font-mono text-[11px] space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>🔑 <span className="text-slate-200 font-bold">id</span></span>
                <span className="text-slate-500">INT PRIMARY</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>🔗 slot_index</span>
                <span className="text-slate-500">INT (0-23)</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ name</span>
                <span className="text-slate-500">TEXT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ item_type</span>
                <span className="text-slate-500">TEXT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ qty</span>
                <span className="text-slate-500">INT</span>
              </div>
            </div>
          </div>

          {/* Table: Farm Terrain */}
          <div className="border border-slate-800 bg-slate-950/40 rounded-lg overflow-hidden">
            <div className="bg-emerald-500/5 border-b border-slate-800 p-2 flex justify-between items-center">
              <span className="font-mono font-bold text-xs text-emerald-400">terrain_coordinates</span>
              <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-mono uppercase">TABLE</span>
            </div>
            <div className="p-2 font-mono text-[11px] space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>🔑 <span className="text-slate-200 font-bold">id</span></span>
                <span className="text-slate-500">INT PRIMARY</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>🔗 col</span>
                <span className="text-slate-500">INT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>🔗 row</span>
                <span className="text-slate-500">INT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ tilled</span>
                <span className="text-slate-500">INT (0/1)</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ watered</span>
                <span className="text-slate-500">INT (0/1)</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ crop_name</span>
                <span className="text-slate-500">TEXT</span>
              </div>
              <div className="flex justify-between text-slate-450">
                <span>⭐ crop_age</span>
                <span className="text-slate-500">INT</span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-[10px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-800">
          * Tables connect relative index mapping. In production databases, add composite indexes on (col, row) to maximize random-access lookup queries.
        </p>
      </div>
    </div>
  );
}
