import { useState } from "react";
import { Play, Star, Settings, Backpack, Navigation, HelpCircle, ArrowLeft, Volume2, CreditCard, ShoppingBag, Eye, User, Sparkles, Layout } from "lucide-react";
import { Crop } from "../types";

export default function UiMockups() {
  const [activeScreen, setActiveScreen] = useState<string>("menu");
  
  // States for Shop simulation
  const [gold, setGold] = useState<number>(550);
  const [shopBag, setShopBag] = useState<{name: string, qty: number}[]>([
    { name: "Potato Seed", qty: 2 },
    { name: "Wood", qty: 30 }
  ]);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // States for Settings Simulation
  const [difficulty, setDifficulty] = useState<string>("Normal");
  const [volume, setVolume] = useState<number>(70);
  const [resolution, setResolution] = useState<string>("1280x720 (Native 2S)");

  // State for Map hover/clicks
  const [selectedRegion, setSelectedRegion] = useState<string>("Farm");

  const regions: Record<string, { desc: string; npc: string; items: string; color: string }> = {
    Farm: { desc: "Your primary cultivation fields, full of tillable soil and wild wood.", npc: "Robin (Carpenter)", items: "Turnip, Potato, Wood", color: "border-emerald-500 bg-emerald-500/10" },
    Town: { desc: "Pelican Village. Shop, saloon, and general gathering square.", npc: "Harvey, Penny, Gus, Clint, Caroline", items: "Beer, Pizza, Salad", color: "border-teal-500 bg-teal-500/10" },
    Beach: { desc: "Sea shoreline. Docks and tides fishing shop.", npc: "Willy (Fisherman), Elliott", items: "Coral, Seaweed, Lobster", color: "border-sky-500 bg-sky-500/10" },
    Mines: { desc: "Procedural ore mine shafts containing coal, copper, and gems.", npc: "Abigail, Clint, Linus", items: "Geode, Obsidian, Copper", color: "border-rose-500 bg-rose-500/10" },
    Mountain: { desc: "Cabin hills above Pelican Village. Carpenter workshop location.", npc: "Robin, Demetrius, Wizard", items: "Hardwood, Clay", color: "border-amber-500 bg-amber-500/10" }
  };

  const shopItems = [
    { name: "Turnip Seed", cost: 20, icon: "🌱" },
    { name: "Potato Seed", cost: 45, icon: "🥔" },
    { name: "Tomato Seed", cost: 60, icon: "🍅" },
    { name: "Starfruit Seed", cost: 400, icon: "⭐" },
  ];

  const handleBuy = (item: { name: string, cost: number }) => {
    if (gold >= item.cost) {
      setGold(prev => prev - item.cost);
      setErrorMsg("");
      setShopBag(prev => {
        const exist = prev.find(i => i.name === item.name);
        if (exist) {
          return prev.map(i => i.name === item.name ? { ...i, qty: i.qty + 1 } : i);
        } else {
          return [...prev, { name: item.name, qty: 1 }];
        }
      });
    } else {
      setErrorMsg("Insufficient Gold for this seed purchase!");
      setTimeout(() => setErrorMsg(""), 3000);
    }
  };

  const handleSellAll = () => {
    if (shopBag.length > 0) {
      setGold(prev => prev + 180);
      setShopBag([]);
      setErrorMsg("");
    }
  };

  return (
    <div className="flex flex-col xl:flex-row gap-4" id="ui-mockups">
      {/* Mockup Toolbar navigation (acts like screen selection list) */}
      <div className="xl:w-1/4 bg-slate-900/40 p-3 rounded-xl border border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          <h3 className="text-xs font-bold text-white tracking-tight flex items-center gap-1.5 mb-2 uppercase">
            <Layout className="text-indigo-400 w-3.5 h-3.5" />
            UI Screens Canvas
          </h3>
          <p className="text-[10px] text-slate-500 mb-4 leading-relaxed">
            Select a simulated screen coordinate space from the menu list below.
          </p>
          
          <div className="space-y-0.5">
            {[
              { id: "menu", name: "Main Menu UI", icon: Play },
              { id: "inventory", name: "Player Inventory", icon: Backpack },
              { id: "map", name: "World Map Grid", icon: Navigation },
              { id: "shop", name: "Seed Shop Terminal", icon: ShoppingBag },
              { id: "settings", name: "Settings Configuration", icon: Settings },
            ].map((scr) => {
              const ScreenIcon = scr.icon;
              return (
                <button
                  key={scr.id}
                  onClick={() => setActiveScreen(scr.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold select-none flex items-center gap-2 transition-all cursor-pointer border ${
                    activeScreen === scr.id
                      ? "bg-slate-800 text-emerald-450 border-slate-700/60 font-bold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-850/40 border-transparent"
                  }`}
                >
                  <ScreenIcon className="w-3.5 h-3.5 shrink-0 animate-pulse-slow" />
                  {scr.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-500 font-mono space-y-1">
          <div className="flex justify-between">
            <span>Coordinates:</span>
            <span className="text-slate-450">1280x720 Native</span>
          </div>
          <div className="flex justify-between">
            <span>Palette Vibe:</span>
            <span className="font-bold text-amber-500 uppercase">Cozy Forest</span>
          </div>
        </div>
      </div>

      {/* Screen Canvas Window Frame */}
      <div className="xl:w-3/4 bg-slate-900/20 rounded-xl border border-slate-800 p-4 flex flex-col justify-center items-center shadow-2xl relative min-h-[460px]">
        {/* Absolute Ribbon */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded text-[8px] uppercase font-bold tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          <Eye className="w-3 h-3" /> Canvas Frame Preview
        </div>

        {/* --- MAIN MENU SCREEN --- */}
        {activeScreen === "menu" && (
          <div className="w-full max-w-sm aspect-video flex flex-col justify-between items-center rounded-lg border-2 border-amber-900 bg-gradient-to-b from-blue-950 to-indigo-900 p-6 text-center shadow-lg relative overflow-hidden select-none">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-40"></div>
            
            <div className="mt-3 z-10">
              <h2 className="text-lg font-black text-amber-300 tracking-wider uppercase font-mono bg-amber-950/40 px-3 py-1.5 border border-amber-500/30 rounded shadow">
                🚜 Pelican Harvest
              </h2>
              <p className="text-[9px] text-amber-200 font-mono tracking-widest uppercase mt-0.5">
                Simulation Engine
              </p>
            </div>

            <div className="space-y-1.5 w-40 z-10">
              <button onClick={() => setActiveScreen("inventory")} className="w-full py-1 text-[10px] rounded bg-amber-500 text-amber-950 hover:bg-amber-400 font-bold border-b border-amber-700 shadow transition-all cursor-pointer">
                START SIMULATOR
              </button>
              <button onClick={() => setActiveScreen("settings")} className="w-full py-1 text-[10px] rounded bg-slate-850 text-slate-300 hover:bg-slate-700 font-semibold border-b border-slate-950 shadow transition-all cursor-pointer">
                SETTINGS COOP
              </button>
            </div>

            <div className="text-[9px] text-slate-500 font-mono pb-1 z-10 leading-relaxed">
              RPG SIM LIFE v1.0.4<br />
              POWERED BY PYGAME & GEMINI AI
            </div>
          </div>
        )}

        {/* --- INVENTORY SCREEN --- */}
        {activeScreen === "inventory" && (
          <div className="w-full max-w-md bg-slate-900 border-2 border-amber-950 rounded-lg p-3.5 text-slate-200 font-mono shadow-md">
            <div className="border-b border-amber-900 pb-2 mb-3 flex justify-between items-center">
              <h3 className="font-bold text-amber-450 text-xs flex items-center gap-1.5">
                <Backpack className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                COZY INVENTORY STORAGE (24 SLOTS)
              </h3>
              <span className="text-[9px] bg-amber-500/10 text-amber-400 px-1.5 py-0.5 rounded border border-amber-500/30">
                Lvl 1 Pouch
              </span>
            </div>

            <p className="text-[10px] text-slate-400 mb-3 font-sans leading-normal">
              Simulated grid coordinate matrix. Highlighted yellow cells indicate tilled hotbar keys (1-8).
            </p>

            {/* Inventory grid */}
            <div className="grid grid-cols-8 gap-1.5">
              {[
                { name: "Hoe Tool", icon: "⛏️", qty: 1, hot: true },
                { name: "Water Can", icon: "💧", qty: 1, hot: true },
                { name: "Iron Axe", icon: "🪓", qty: 1, hot: true },
                { name: "Potato Seed", icon: "🌱", qty: 12, hot: true },
                { name: "Wheat Seed", icon: "🌾", qty: 8, hot: true },
                { name: "Wild Wood", icon: "🪵", qty: 54, hot: true },
                { name: "Hard Stone", icon: "🪨", qty: 32, hot: true },
                { name: "Raw Copper", icon: "🟫", qty: 3, hot: true },
                // Row 2
                { name: "Turnip", icon: "🧅", qty: 6, hot: false },
                { name: "Salad Pack", icon: "🥗", qty: 2, hot: false },
                { name: "Red Apple", icon: "🍎", qty: 4, hot: false },
                { name: "Wild Rose", icon: "🌹", qty: 1, hot: false },
                null, null, null, null,
                // Row 3
                null, null, null, null, null, null, null, null
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded border p-1 flex flex-col justify-between items-center select-none text-[11px] relative ${
                    item 
                      ? "bg-slate-850 border-slate-700 hover:border-amber-400 cursor-pointer" 
                      : "bg-slate-950/40 border-slate-800"
                  } ${item?.hot ? "ring-1 ring-amber-500/40 border-amber-600/50" : ""}`}
                >
                  {item ? (
                    <>
                      <span className="text-xs mt-1.5">{item.icon}</span>
                      <span className="text-[8px] text-emerald-400 font-bold self-end bg-black/60 px-0.5 rounded">
                        x{item.qty}
                      </span>
                    </>
                  ) : (
                    <span className="text-[8px] text-slate-700 font-bold self-center justify-self-center">
                      ({idx + 1})
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-slate-800 pt-2 flex justify-between items-center text-[10px] text-slate-500">
              <span>🎮 Tooltip: Keys [1-8] select utility tools</span>
              <span>Slots: 12/24</span>
            </div>
          </div>
        )}

        {/* --- MAP SCREEN --- */}
        {activeScreen === "map" && (
          <div className="w-full max-w-md bg-slate-900 border-2 border-amber-950 rounded-lg p-3.5 text-slate-200 font-mono shadow-md">
            <h3 className="font-bold text-amber-450 text-xs mb-2 flex items-center gap-1.5 border-b border-amber-900 pb-2">
              <Navigation className="w-3.5 h-3.5 text-emerald-500" />
              PELICAN REGIONS MAP EXPLORER
            </h3>

            <p className="text-[10px] text-slate-400 mb-3 font-sans leading-normal">
              Click individual nodes on the spatial grid layout to inspect regional residents.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {/* Map Nodes lists */}
              <div className="md:col-span-2 col-span-1 space-y-1">
                {Object.keys(regions).map((name) => (
                  <button
                    key={name}
                    onClick={() => setSelectedRegion(name)}
                    className={`w-full text-left px-2 py-1.5 rounded text-[10px] select-none transition-all cursor-pointer font-bold border ${svgClassBorder(name, selectedRegion)}`}
                  >
                    🏠 {name.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Map detail preview */}
              <div className={`md:col-span-3 col-span-1 border-2 rounded p-3 flex flex-col justify-between ${regions[selectedRegion].color}`}>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-black text-slate-200 uppercase">{selectedRegion}</h4>
                    <span className="text-[8px] bg-emerald-500/20 text-emerald-300 font-mono px-1 rounded uppercase tracking-wider">ACTIVE</span>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed font-sans mb-1.5">
                    {regions[selectedRegion].desc}
                  </p>
                </div>
                
                <div className="space-y-1 text-[11px] border-t border-slate-800/40 pt-2 shrink-0">
                  <div className="flex justify-between">
                    <span className="text-slate-500 text-[9px]">NPC:</span>
                    <span className="text-amber-400 font-bold truncate max-w-[120px]">{regions[selectedRegion].npc}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 text-[9px]">Items:</span>
                    <span className="text-slate-300 truncate max-w-[120px]">{regions[selectedRegion].items}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- SHOP SCREEN --- */}
        {activeScreen === "shop" && (
          <div className="w-full max-w-md bg-slate-900 border-2 border-amber-950 rounded-lg p-3.5 text-slate-200 font-mono shadow-md">
            <div className="border-b border-amber-900 pb-2 mb-3 flex justify-between items-center">
              <h3 className="font-bold text-amber-450 text-xs flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-emerald-500" />
                PIERRE'S SPRING SEEDS
              </h3>
              <div className="text-xs bg-slate-950/80 px-2.5 py-0.5 border border-amber-500/30 text-yellow-400 rounded font-bold">
                🪙 {gold} Gold
              </div>
            </div>

            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-1.5 text-[11px] rounded mb-2.5 text-center font-sans">
                ⚠️ {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 mb-3">
              {shopItems.map((item, idx) => (
                <div key={idx} className="bg-slate-950/40 rounded border border-slate-800 p-2 flex justify-between items-center hover:border-amber-400/60 transition-all select-none">
                  <div>
                    <span className="text-sm mr-1">{item.icon}</span>
                    <span className="text-[11px] font-bold text-slate-200">{item.name}</span>
                    <p className="text-[9px] text-slate-500 mt-0.5">{item.cost} Gold</p>
                  </div>
                  <button
                    onClick={() => handleBuy(item)}
                    className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-amber-950 text-[9px] font-bold tracking-tight shadow cursor-pointer transition-all uppercase"
                  >
                    Buy
                  </button>
                </div>
              ))}
            </div>

            {/* Shopping cart list */}
            <div className="bg-slate-950 border border-slate-850 rounded p-2.5 flex justify-between items-center">
              <div>
                <span className="text-[9px] text-slate-500 uppercase font-black block">Cargo Rack</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {shopBag.length === 0 ? (
                    <span className="text-[11px] text-slate-650 font-sans italic">Empty cargo.</span>
                  ) : (
                    shopBag.map((item, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-850 text-slate-300 font-semibold border border-slate-800">
                        {item.name} x{item.qty}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {shopBag.length > 0 && (
                <button
                  onClick={handleSellAll}
                  className="px-2 py-1 bg-red-500/10 hover:bg-red-500/25 text-red-400 rounded text-[9px] font-bold border border-red-500/20 shadow transition-all cursor-pointer select-none uppercase"
                >
                  Sell
                </button>
              )}
            </div>
          </div>
        )}

        {/* --- SETTINGS SCREEN --- */}
        {activeScreen === "settings" && (
          <div className="w-full max-w-md bg-slate-900 border-2 border-amber-950 rounded-lg p-3.5 text-slate-200 font-mono shadow-md">
            <h3 className="font-bold text-amber-450 text-xs mb-3 flex items-center gap-2 border-b border-amber-900 pb-2">
              <Settings className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              CONFIG DESKTOP ENGINE
            </h3>

            <div className="space-y-3">
              {/* Diff */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-1.5">
                <div>
                  <span className="text-[11px] font-bold text-slate-300 block">Game Difficulty Scale</span>
                  <span className="text-[9px] text-slate-500 font-sans">Alters crop growth rates.</span>
                </div>
                <div className="flex gap-1 mt-1 md:mt-0 font-mono">
                  {["Cozy", "Normal", "Hardcore"].map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setDifficulty(diff)}
                      className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase cursor-pointer transition-all border ${
                        difficulty === diff 
                          ? "bg-amber-500 text-amber-900 border-amber-400" 
                          : "bg-slate-805 hover:text-slate-205 text-slate-400 border-transparent"
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-1.5">
                <div>
                  <span className="text-[11px] font-bold text-slate-300 block">Audio Master Volume</span>
                  <span className="text-[9px] text-slate-500 font-sans">Controls ambient farm breeze.</span>
                </div>
                <div className="flex items-center gap-2 w-32 mt-1 md:mt-0">
                  <Volume2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <span className="text-[11px] font-bold w-6 text-right">{volume}%</span>
                </div>
              </div>

              {/* Resolution selection */}
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-300 block">Display Resolution Scale</span>
                  <span className="text-[9px] text-slate-500 font-sans">Adaptive Pygame coordinate surface metrics.</span>
                </div>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-[11px] text-slate-200 rounded py-0.5 pl-1.5 pr-6 mt-1 md:mt-0 focus:outline-none focus:border-amber-400/60"
                >
                  <option>1280x720 (Native 2S)</option>
                  <option>1920x1080 (HD Scale)</option>
                  <option>2560x1440 (Ultra Crop)</option>
                </select>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-805 pt-2 flex justify-between items-center text-[10px] text-slate-500">
              <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-indigo-400" /> AI: Active sync</span>
              <span>Status: COZY READY</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function svgClassBorder(name: string, active: string) {
  if (name === active) {
    return "bg-emerald-500/10 text-emerald-300 border-emerald-500/50";
  }
  return "text-slate-500 hover:text-slate-350 border-slate-800 hover:bg-slate-850/60";
}
