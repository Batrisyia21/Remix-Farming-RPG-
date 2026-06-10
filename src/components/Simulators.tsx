import React, { useState, useEffect, useRef } from "react";
import { Play, Sparkles, Sprout, ShieldAlert, CheckCircle, RotateCcw, Volume2, User, Gift, Heart, ArrowRight } from "lucide-react";
import { VILLAGERS } from "../data/villagers";
import { Villager } from "../types";

export default function Simulators() {
  const [activeTab, setActiveTab] = useState<"crop" | "fish" | "npc">("crop");

  return (
    <div className="space-y-4" id="simulators-root">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Sparkles className="text-amber-405 w-4 h-4 animate-pulse" />
            Cozy Farming RPG Simulators
          </h2>
          <p className="text-slate-500 text-xs mt-0.5">
            Interact with live crop growth, fishing physics, and AI NPC dialogs.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-slate-900 border border-slate-800 p-0.5 rounded-lg gap-1 mt-3 md:mt-0">
          {[
            { id: "crop", name: "Crop Cultivation", icon: Sprout },
            { id: "fish", name: "Fishing Game", icon: Play },
            { id: "npc", name: "AI NPC Gift & Chat", icon: User },
          ].map((tb) => {
            const TabIcon = tb.icon;
            return (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id as any)}
                className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
                  activeTab === tb.id
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/25"
                    : "text-slate-400 hover:text-slate-205 border border-transparent"
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                {tb.name}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "crop" && <CropSimulator />}
      {activeTab === "fish" && <FishingSimulator />}
      {activeTab === "npc" && <NpcDialogueSimulator />}
    </div>
  );
}

// 1. CROP GROWTH SIMULATOR
function CropSimulator() {
  const cropTemplates = {
    Turnip: { growthDays: 4, value: 35, bg: "bg-red-400" },
    Potato: { growthDays: 6, value: 80, bg: "bg-amber-600" },
    Tomato: { growthDays: 8, value: 155, bg: "bg-red-500" },
    Starfruit: { growthDays: 13, value: 750, bg: "bg-yellow-400" }
  };

  const [tilled, setTilled] = useState<boolean>(true);
  const [watered, setWatered] = useState<boolean>(false);
  const [plantedCrop, setPlantedCrop] = useState<string>("Turnip");
  const [cropAge, setCropAge] = useState<number>(0);
  const [money, setMoney] = useState<number>(500);

  const activeCropMeta = cropTemplates[plantedCrop as keyof typeof cropTemplates];
  const progressPct = Math.min(100, (cropAge / activeCropMeta.growthDays) * 100);

  const handleTill = () => {
    setTilled(prev => !prev);
    if (!tilled) {
      setWatered(false);
      setCropAge(0);
    }
  };

  const handleWater = () => {
    if (tilled) setWatered(true);
  };

  const handleSleep = () => {
    if (tilled && watered) {
      setCropAge(prev => prev + 1);
    }
    setWatered(false); // resets watered status overnight
  };

  const handleHarvest = () => {
    if (cropAge >= activeCropMeta.growthDays) {
      setMoney(prev => prev + activeCropMeta.value);
      setCropAge(0);
      setWatered(false);
    }
  };

  const handleReplant = (name: string) => {
    setPlantedCrop(name);
    setCropAge(0);
    setWatered(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      {/* Controls */}
      <div className="lg:col-span-2 space-y-3">
        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-[10px] font-bold font-mono uppercase text-slate-500">Farming Toolbox</span>
            <span className="text-xs font-bold text-yellow-500 font-mono bg-slate-950/50 px-2.5 py-0.5 border border-slate-800/80 rounded">
              🪙 {money} Gold
            </span>
          </div>

          <div className="space-y-1.5">
            <button
              onClick={handleTill}
              className={`w-full py-1.5 rounded text-[11px] font-bold cursor-pointer transition-all border ${
                tilled 
                  ? "bg-amber-900/20 text-amber-350 border-amber-900/30" 
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-transparent"
              }`}
            >
              🛠️ {tilled ? "Soil Tilled [HOE]" : "Till Soil [HOE]"}
            </button>

            <button
              onClick={handleWater}
              disabled={!tilled}
              className={`w-full py-1.5 rounded text-[11px] font-bold border cursor-pointer transition-all ${
                watered 
                  ? "bg-sky-500/10 text-sky-300 border-sky-500/20" 
                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-transparent disabled:opacity-40 disabled:cursor-not-allowed"
              }`}
            >
              💧 {watered ? "Irrigated [WATER]" : "Water Tile [WATER]"}
            </button>

            <button
              onClick={handleSleep}
              disabled={!tilled || !watered}
              className="w-full py-1.5 rounded bg-slate-100 hover:bg-white text-slate-950 text-[11px] font-bold tracking-wide shadow cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              😴 Next Sunrise (Advances age)
            </button>

            {progressPct >= 100 && (
              <button
                onClick={handleHarvest}
                className="w-full py-2 rounded bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-[11px] font-bold tracking-wider animate-bounce select-none cursor-pointer uppercase"
              >
                🌾 Harvest grown crop (+{activeCropMeta.value}G)
              </button>
            )}
          </div>

          {/* Plant Seeds selection */}
          <div className="pt-3 border-t border-slate-800">
            <span className="text-[9px] text-slate-500 font-bold tracking-wider uppercase block mb-1.5">Replant Seeds</span>
            <div className="flex flex-wrap gap-1">
              {Object.keys(cropTemplates).map((name) => (
                <button
                  key={name}
                  onClick={() => handleReplant(name)}
                  className={`px-2 py-1 rounded text-[10px] font-semibold cursor-pointer transition-all border ${
                    plantedCrop === name 
                      ? "bg-amber-500/20 border-amber-500/30 text-amber-300"
                      : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-205"
                  }`}
                >
                  🌱 {name} ({cropTemplates[name as keyof typeof cropTemplates].growthDays}d)
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Field Render View */}
      <div className="lg:col-span-3 flex flex-col items-center justify-center bg-slate-950/40 rounded-xl border border-slate-800 p-6 min-h-[260px]">
        {/* Render Soil tile */}
        <div className={`relative aspect-square w-40 rounded-xl border-4 flex flex-col justify-center items-center transition-all ${
          tilled 
            ? watered
              ? "bg-amber-950/70 border-amber-950/60"
              : "bg-yellow-950/40 border-amber-900/30"
            : "bg-slate-900 border-slate-800"
        }`}>
          {tilled ? (
            <div className="flex flex-col items-center select-none text-center">
              {/* Crop stages visuals */}
              {progressPct >= 100 ? (
                <>
                  <div className={`w-14 h-14 rounded-full ${activeCropMeta.bg} animate-pulse relative flex items-center justify-center`}>
                    <Sprout className="w-8 h-8 text-white/90" />
                  </div>
                  <span className="text-xs font-bold text-emerald-400 mt-3 font-mono">Mature {plantedCrop}!</span>
                </>
              ) : progressPct >= 50 ? (
                <>
                  <div className="w-10 h-10 rounded-full bg-emerald-600 border border-emerald-500 flex items-center justify-center">
                    <Sprout className="w-5 h-5 text-zinc-200" />
                  </div>
                  <span className="text-xs text-emerald-300 mt-2 font-mono">Sprout (Stage 2)</span>
                </>
              ) : progressPct > 0 ? (
                <>
                  <div className="w-6 h-6 rounded-full bg-emerald-700/80 border border-emerald-600 flex items-center justify-center">
                    <div className="w-2 h-2 bg-emerald-300 rounded"></div>
                  </div>
                  <span className="text-xs text-zinc-400 mt-2 font-mono">Seedling (Stage 1)</span>
                </>
              ) : (
                <>
                  <div className="w-4 h-2 bg-yellow-900/60 rounded border border-amber-800/40"></div>
                  <span className="text-xs text-zinc-500 mt-2 font-mono">Seed buried</span>
                </>
              )}

              <div className="font-mono text-[9px] text-zinc-500 mt-4 uppercase uppercase opacity-80 leading-normal">
                {plantedCrop} - Age: {cropAge} / {activeCropMeta.growthDays} Days
              </div>
            </div>
          ) : (
            <div className="text-center font-mono text-zinc-600 italic select-none text-xs">
              Clear wild grass first<br />Using Hoe tool.
            </div>
          )}

          {watered && (
            <span className="absolute bottom-2 right-2 text-[10px] bg-sky-500/20 text-sky-400 border border-sky-500/30 px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-wider leading-none">
              💦 Damp Soil
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// 2. FISHING GAME MINI-GAME SIMULATOR
function FishingSimulator() {
  const [isGameActive, setIsGameActive] = useState<boolean>(false);
  const [fishY, setFishY] = useState<number>(150);
  const [barY, setBarY] = useState<number>(200);
  const [progress, setProgress] = useState<number>(25); // 0-100
  const [gameResult, setGameResult] = useState<string | null>(null);

  const physicsRef = useRef<any>(null);
  const barVelRef = useRef<number>(0);
  const fishTargetRef = useRef<number>(150);
  const fishTimerRef = useRef<number>(0);

  const triggerStart = () => {
    setFishY(150);
    setBarY(180);
    setProgress(30);
    setGameResult(null);
    barVelRef.current = 0;
    fishTargetRef.current = 150;
    fishTimerRef.current = 0;
    setIsGameActive(true);
  };

  useEffect(() => {
    if (!isGameActive) return;

    const interval = setInterval(() => {
      // 1. Simulate gravitational decays
      // Bar is pushed up if mouse is held down (simulated by key press or simple active slider button!)
      // Since it's a browser interface, we let them press a "HOLD MOUSE [HOVER]" button or use active states.
      // For ease of playability, we let users PRESS OR HOVER a boost button!
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [isGameActive]);

  // Framewise loop simulated inside JS to keep the gauge moving
  useEffect(() => {
    if (!isGameActive) return;

    let frameId: number;
    let localProg = progress;
    let localBarY = barY;
    let localBarVel = barVelRef.current;
    let localFishY = fishY;

    const tick = () => {
      // Gravity drag
      localBarVel += 0.35; // gravity pulls bar down
      localBarY += localBarVel;

      // Bound checks (Box height is 300px, bar height is 60px)
      if (localBarY < 0) {
        localBarY = 0;
        localBarVel = 0;
      } else if (localBarY > 240) {
        localBarY = 240;
        localBarVel = 0;
      }

      // Fish wander
      fishTimerRef.current += 1;
      if (fishTimerRef.current >= 40) {
        fishTimerRef.current = 0;
        fishTargetRef.current = Math.random() * 260; // target inside 300px limits
      }

      // Slow drag
      localFishY += (fishTargetRef.current - localFishY) * 0.08;

      // Isoverlapping checks (Fish is a point, bar has 60px depth bounds)
      const isOverlap = localFishY >= localBarY && localFishY <= localBarY + 60;
      if (isOverlap) {
        localProg += 0.4;
      } else {
        localProg -= 0.25;
      }

      localProg = Math.max(0, Math.min(100, localProg));

      setFishY(localFishY);
      setBarY(localBarY);
      setProgress(localProg);
      barVelRef.current = localBarVel;

      if (localProg >= 100) {
        setIsGameActive(false);
        setGameResult("SUCCESS");
      } else if (localProg <= 0) {
        setIsGameActive(false);
        setGameResult("ESCAPE");
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isGameActive]);

  const handleHoldBoost = () => {
    barVelRef.current -= 1.8; // boost velocity up
    if (barVelRef.current < -8) barVelRef.current = -8;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-905 p-4 rounded-xl border border-slate-800">
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold text-slate-200">Willy's Docks Catches Mini-Game</h3>
        <p className="text-[10px] text-slate-500 leading-normal font-sans">
          How to play: Hit **"STAND ON TACKLE"** below to spark. Keep the green slider bar directly surrounding the jumping fish icon. Press **"PULL LINE [PRESS / TAP]"** rapidly to boost the green bar up; let go to drift down gravitationally.
        </p>

        {!isGameActive ? (
          <div className="space-y-3">
            {gameResult === "SUCCESS" && (
              <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs rounded-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>EXCELLENT TACKLE! You captured the Golden Koi Fish (+120 Gold)!</span>
              </div>
            )}
            {gameResult === "ESCAPE" && (
              <div className="p-3 bg-red-500/15 border border-red-500/30 text-red-350 font-mono text-xs rounded-lg flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
                <span>ALAS, THE REEL SNAPPED! The aquatic critter glided back...</span>
              </div>
            )}

            <button
              onClick={triggerStart}
              className="px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-bold tracking-wider cursor-pointer shadow transition-all uppercase"
            >
              STAND ON TACKLE
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <button
              onMouseDown={handleHoldBoost}
              onTouchStart={handleHoldBoost}
              className="w-full py-4 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-mono text-xs font-bold tracking-wider select-none active:scale-95 cursor-pointer shadow transition-all uppercase"
            >
              🚀 PULL LINE [PRESS / TAP]
            </button>
            <span className="text-[10px] text-zinc-500 font-mono block text-center uppercase mt-1">
              * Tap / Press repeatedly to hover gravity
            </span>
          </div>
        )}
      </div>

      {/* Slider view columns */}
      <div className="flex items-center justify-center min-h-[350px]">
        {/* Minigame tray wrapper */}
        <div className="flex items-stretch gap-6 h-[300px]">
          {/* Main gauge shaft */}
          <div className="w-16 bg-zinc-900 border-2 border-zinc-700 rounded-lg relative overflow-hidden select-none">
            {/* Slider bar */}
            <div
              className="absolute left-1 right-1 bg-emerald-500/50 border-y-2 border-emerald-400 rounded transition-all duration-75"
              style={{
                top: `${barY}px`,
                height: "60px"
              }}
            ></div>

            {/* Fish */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-amber-500 border-2 border-amber-300 rounded-full flex items-center justify-center transition-all duration-75"
              style={{
                top: `${fishY}px`
              }}
            >
              🐟
            </div>
          </div>

          {/* Progress volume tube */}
          <div className="flex flex-col justify-end w-4 bg-zinc-900 rounded border-2 border-zinc-800 relative h-full">
            <div
              className="bg-red-500 rounded-b transition-all duration-100"
              style={{ height: `${progress}%` }}
            ></div>
            <span className="absolute -right-12 top-1 w-8 text-right font-mono text-[9px] text-zinc-500 font-bold">
              {Math.floor(progress)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. AI NPC DIALOGUE & FRIENDSHIP SIMULATOR
function NpcDialogueSimulator() {
  const [selectedNpc, setSelectedNpc] = useState<Villager>(VILLAGERS[0]);
  const [typedMessage, setTypedMessage] = useState<string>("");
  const [dialogueLog, setDialogueLog] = useState<{ role: string; text: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [friendship, setFriendship] = useState<number>(0);

  const gifts = [
    { name: "Perfect Diamond", icon: "💎", reactionType: "loved", value: 80 },
    { name: "Aged Goat Cheese", icon: "🧀", reactionType: "liked", value: 45 },
    { name: "Fresh Strawberry", icon: "🍓", reactionType: "liked", value: 45 },
    { name: "Empty Soda Can", icon: "🥫", reactionType: "hated", value: -40 },
    { name: "Compost Trash", icon: "🪰", reactionType: "hated", value: -40 },
  ];

  const handleGift = (gift: { name: string; reactionType: string; value: number; icon: string }) => {
    // Modify local friendship bounds
    setFriendship(prev => Math.min(250, Math.max(0, prev + gift.value)));
    
    // Fallback or custom speech dialogue reaction matching villager.giftReactions
    const reactions = selectedNpc.giftReactions || { loved: "Thank you!", liked: "That is nice.", hated: "Ew..." };
    const speech = reactions[gift.reactionType as keyof typeof reactions] || "Oh, thank you.";

    setDialogueLog(prev => [
      ...prev,
      { role: "user", text: `[Gifts ${gift.icon} ${gift.name} to ${selectedNpc.name}]` },
      { role: "villager", text: `*${selectedNpc.name} blushes as she holds the gift*:\n"${speech}"` }
    ]);
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || loading) return;

    const userMsg = typedMessage;
    setTypedMessage("");
    setDialogueLog(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          villager: selectedNpc,
          history: dialogueLog.slice(-4) // Send recent history Context limits
        })
      });

      const data = await response.json();
      setDialogueLog(prev => [...prev, { role: "villager", text: data.text }]);
      // Randomly bump friendship points slightly for active nice interaction
      setFriendship(prev => Math.min(250, prev + 10));
    } catch (err) {
      console.error(err);
      setDialogueLog(prev => [...prev, { role: "villager", text: "*Disturbed interface hums*:\n\"Connection offline... could not invoke server AI.\"" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 bg-slate-900/20 p-4 rounded-xl border border-slate-800">
      {/* Selector sidebar */}
      <div className="space-y-3">
        <div>
          <span className="text-[10px] font-bold text-slate-400 block mb-1.5">Select conversation partner</span>
          <div className="flex gap-1 overflow-x-auto pb-1.5 pr-1 select-scrollbar">
            {VILLAGERS.slice(0, 10).map((npc) => (
              <button
                key={npc.id}
                onClick={() => {
                  setSelectedNpc(npc);
                  setDialogueLog([]);
                  setFriendship(0);
                }}
                className={`px-2 py-1 rounded-md text-[10px] font-semibold cursor-pointer transition-all border shrink-0 flex items-center gap-1 ${
                  selectedNpc.id === npc.id
                    ? "bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold shadow"
                    : "bg-slate-950 text-slate-400 border-slate-850 hover:text-slate-205"
                }`}
              >
                <span>{npc.emoji}</span>
                <span>{npc.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected profile details card */}
        <div className="bg-slate-900/40 rounded-xl border border-slate-800 p-3 space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
                <span className="text-sm leading-none">{selectedNpc.emoji}</span>
                {selectedNpc.name}
              </h4>
              {/* Friendship meter */}
              <div className="flex items-center gap-1 text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20 text-[9px] font-bold font-mono">
                <Heart className="w-3 h-3 fill-current shrink-0" />
                <span>{friendship}PTS</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 leading-normal font-sans mt-1">
              {selectedNpc.description}
            </p>
          </div>

          <div className="text-[9px] space-y-0.5 bg-slate-950/60 p-2 rounded border border-slate-850">
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider">Schedule:</span>
              <span className="text-slate-350 truncate w-32 font-mono text-right">{selectedNpc.schedule.general}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider">Loved:</span>
              <span className="text-slate-350 truncate w-32 text-right">{selectedNpc.likes.join(", ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-bold uppercase tracking-wider">Hated:</span>
              <span className="text-red-400 truncate w-32 text-right">{selectedNpc.dislikes.join(", ")}</span>
            </div>
          </div>

          {/* Action gift lists */}
          <div>
            <span className="text-[9px] text-slate-500 font-bold tracking-wider uppercase block mb-1.5">Give active gift</span>
            <div className="flex flex-wrap gap-1">
              {gifts.map((g, i) => (
                <button
                  key={i}
                  onClick={() => handleGift(g)}
                  className="px-2 py-0.5 text-[9px] font-mono rounded bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-300 transition-all cursor-pointer flex items-center gap-1 shadow-sm select-none"
                >
                  <span>{g.icon}</span>
                  <span>{g.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* dialogue history and texting */}
      <div className="lg:col-span-2 flex flex-col justify-between border-l border-slate-800 pl-4 h-[340px]">
        {/* Logs */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pb-3 pr-1 select-scrollbar">
          {dialogueLog.length === 0 ? (
            <div className="my-auto text-slate-505 text-[11px] italic text-center py-16 font-sans flex flex-col items-center justify-center gap-1.5">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>Say "Hello" or select a gift package to ignite conversations.</span>
            </div>
          ) : (
            dialogueLog.map((log, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] rounded-lg p-2.5 text-xs leading-relaxed ${
                  log.role === "user"
                    ? "bg-slate-900 border border-slate-800 text-slate-300 self-end ml-auto"
                    : "bg-indigo-950/20 border border-indigo-500/10 text-indigo-200"
                }`}
              >
                <div>
                  <span className="font-bold text-[8px] uppercase font-mono tracking-wider block mb-0.5 text-slate-500 border-b border-slate-800/45 pb-0.5">
                    {log.role === "user" ? "Player / Farmer" : selectedNpc.name}
                  </span>
                  <p className="whitespace-pre-line leading-normal">{log.text}</p>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className="text-slate-500 text-[9px] font-mono tracking-widest animate-pulse p-1.5">
              *** {selectedNpc.name.toUpperCase()} IS FORMULATING DIALOGUE... ***
            </div>
          )}
        </div>

        {/* Text form submit */}
        <form onSubmit={handleChatSubmit} className="flex gap-2 pt-2 border-t border-slate-800">
          <input
            type="text"
            placeholder={`Say something to ${selectedNpc.name}...`}
            value={typedMessage}
            onChange={(e) => setTypedMessage(e.target.value)}
            disabled={loading}
            className="flex-1 bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400/30 transition-all font-sans disabled:opacity-45"
          />
          <button
            type="submit"
            disabled={loading || !typedMessage.trim()}
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold rounded-lg text-xs tracking-tight shadow uppercase cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
