import React from "react";
import { Play, Pause, Zap, Flame, ShieldAlert, ShieldX, Database } from "lucide-react";

interface SimulationControlsProps {
  isPaused: boolean;
  speed: number;
  pauseSimulation: () => void;
  resumeSimulation: () => void;
  setSpeed: (speed: number) => void;
  injectEvent: (type: string) => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  isPaused,
  speed,
  pauseSimulation,
  resumeSimulation,
  setSpeed,
  injectEvent
}) => {
  const speeds = [0.5, 1, 2, 5, 10];

  const injectors = [
    { type: "Phishing", label: "Spear Phishing Link", color: "text-amber-400 border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/15", icon: Flame },
    { type: "Malware", label: "Zero-Day Trojan Drops", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/15", icon: ShieldAlert },
    { type: "DDoS", label: "100Gbps SYN Flood", color: "text-pink-400 border-pink-500/20 bg-pink-500/5 hover:bg-pink-500/15", icon: ShieldX },
    { type: "Exploit Attempt", label: "SQLi Web Vulnerability Probe", color: "text-red-400 border-red-500/20 bg-red-500/5 hover:bg-red-500/15", icon: Database }
  ];

  return (
    <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 backdrop-blur-md shadow-lg flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Play/Pause & Speed */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-slate-500 uppercase">Engine State</span>
            <div className="flex items-center gap-1.5">
              {isPaused ? (
                <button
                  onClick={resumeSimulation}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-400 rounded text-xs font-mono font-bold tracking-wider cursor-pointer transition-all uppercase"
                >
                  <Play className="w-3.5 h-3.5 fill-emerald-400" />
                  Resume
                </button>
              ) : (
                <button
                  onClick={pauseSimulation}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-500/50 text-amber-400 rounded text-xs font-mono font-bold tracking-wider cursor-pointer transition-all uppercase"
                >
                  <Pause className="w-3.5 h-3.5 fill-amber-400" />
                  Pause
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono text-slate-500 uppercase">Speed Index</span>
            <div className="flex items-center gap-1 border border-slate-800 bg-slate-900 rounded p-0.5">
              {speeds.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2 py-1 text-[10px] font-mono font-extrabold rounded cursor-pointer transition-all ${
                    speed === s
                      ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
                      : "text-slate-500 hover:text-slate-300 border border-transparent"
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Injectors */}
        <div className="flex-1 flex flex-col gap-1">
          <span className="text-[9px] font-mono text-slate-500 uppercase flex items-center gap-1">
            <Zap className="w-2.5 h-2.5 text-cyan-400 animate-pulse" />
            Vectored Threat Injector Matrix
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {injectors.map((inj) => {
              const Icon = inj.icon;
              return (
                <button
                  key={inj.type}
                  onClick={() => injectEvent(inj.type)}
                  className={`flex items-center justify-center gap-2 border px-2.5 py-1.5 rounded text-[10px] font-mono font-bold transition-all duration-300 cursor-pointer ${inj.color}`}
                >
                  <Icon className="w-3 h-3" />
                  <span className="truncate">{inj.label.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
