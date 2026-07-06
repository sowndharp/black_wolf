import React from "react";
import { SimulatedEvent } from "../services/api";
import { SEVERITY_CONFIGS } from "../constants/threatTypes";
import { ShieldCheck, Eye, RefreshCw, Trash2, ShieldX } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EventFeedProps {
  events: SimulatedEvent[];
}

export const EventFeed: React.FC<EventFeedProps> = ({ events }) => {
  return (
    <div className="flex flex-col h-full bg-slate-950/40 border border-slate-800/80 rounded-xl backdrop-blur-md overflow-hidden shadow-2xl relative">
      {/* Header decal */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <h3 className="font-mono text-xs font-bold tracking-widest text-slate-300 uppercase">
            Live Threat Stream
          </h3>
        </div>
        <div className="text-[10px] font-mono bg-red-500/10 border border-red-500/20 text-red-400 px-2 py-0.5 rounded uppercase font-semibold">
          {events.length} ACTIVE
        </div>
      </div>

      {/* Feed container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[500px] lg:max-h-[640px] custom-scrollbar scroll-smooth">
        <AnimatePresence initial={false}>
          {events.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-500 font-mono text-xs"
            >
              <RefreshCw className="w-8 h-8 text-cyan-500/40 animate-spin mb-3" />
              <span>WAITING FOR SECURE TRANSIT...</span>
              <p className="text-[10px] text-slate-600 mt-1">SIMULATION ENGINE IS RUNNING</p>
            </motion.div>
          ) : (
            events.map((evt) => {
              const severityInfo = SEVERITY_CONFIGS[evt.severity] || {
                label: evt.severity,
                color: "#94a3b8",
                bg: "rgba(148, 163, 184, 0.1)",
              };

              // Determine icon based on status
              const StatusIcon = evt.status === "Blocked" ? ShieldCheck :
                                 evt.status === "Mitigated" ? ShieldCheck :
                                 evt.status === "Detected" ? Eye : ShieldX;

              return (
                <motion.div
                  key={evt.id}
                  layout
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -50, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  style={{
                    borderLeftColor: evt.color,
                    borderLeftWidth: "4px"
                  }}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-lg p-3 relative flex flex-col justify-between overflow-hidden group transition-colors shadow-lg"
                >
                  {/* Subtle hover backlight */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none duration-300"
                    style={{ backgroundColor: evt.color }}
                  />

                  {/* Top line of metadata */}
                  <div className="flex justify-between items-start gap-1 mb-2">
                    <div className="flex items-center gap-1.5 flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-slate-200 font-mono truncate leading-none">
                        {evt.threatType}
                      </span>
                    </div>
                    <span 
                      style={{ color: severityInfo.color, backgroundColor: severityInfo.bg, borderColor: `${severityInfo.color}30` }}
                      className="px-1.5 py-0.5 border text-[9px] font-mono rounded font-extrabold tracking-wider uppercase leading-none shrink-0"
                    >
                      {severityInfo.label}
                    </span>
                  </div>

                  {/* Description / target information */}
                  <div className="text-[10px] text-slate-400 font-mono space-y-1 mb-2.5 leading-normal">
                    <div className="flex justify-between">
                      <span className="text-slate-500 shrink-0">TARGET:</span>
                      <span className="text-cyan-400 font-semibold truncate text-right pl-2">{evt.orgName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 shrink-0">SECTOR:</span>
                      <span className="text-amber-400/95 truncate text-right pl-2">{evt.targetSector}</span>
                    </div>
                  </div>

                  {/* Bottom details - geo routes and statuses */}
                  <div className="flex items-center justify-between text-[10px] font-mono border-t border-slate-800/60 pt-2 text-slate-500">
                    <div className="flex items-center gap-1 flex-1 min-w-0">
                      <span className="text-xs shrink-0" title={evt.sourceCountry}>{evt.sourceFlag}</span>
                      <span className="truncate max-w-[50px] uppercase font-bold text-slate-400">{evt.sourceCountryCode}</span>
                      <span className="text-cyan-500 font-bold shrink-0">&rarr;</span>
                      <span className="text-xs shrink-0" title={evt.destCountry}>{evt.destFlag}</span>
                      <span className="truncate max-w-[50px] uppercase font-bold text-slate-400">{evt.destCountryCode}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 pl-1">
                      <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded border text-[9px] font-extrabold tracking-wider uppercase leading-none ${
                        evt.status === "Blocked" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                        evt.status === "Mitigated" ? "bg-teal-500/10 text-teal-400 border-teal-500/20" :
                        evt.status === "Investigating" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                        "bg-red-500/10 text-red-400 border-red-500/20"
                      }`}>
                        <StatusIcon className="w-2.5 h-2.5 shrink-0" />
                        <span>{evt.status}</span>
                      </div>
                      
                      <span className="text-[9px] text-slate-600 font-mono">
                        {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
