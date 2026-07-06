import React, { useState, useEffect } from "react";
import { useSocket } from "../hooks/useSocket";
import { StatsCards } from "../components/StatsCards";
import { GlobeScene } from "../components/Globe/GlobeScene";
import { EventFeed } from "../components/EventFeed";
import { FilterPanel, FilterState } from "../components/FilterPanel";
import { SimulationControls } from "../components/SimulationControls";
import { ThreatCharts } from "../components/ThreatCharts";
import { AlertTriangle, Clock, Server, Eye } from "lucide-react";
import { motion } from "motion/react";

export default function LiveAttackSimulation() {
  const {
    events,
    stats,
    isConnected,
    isSimulationPaused,
    speed,
    pauseSimulation,
    resumeSimulation,
    setSimulationSpeed,
    injectEvent,
  } = useSocket();

  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace("T", " ").substring(0, 19) + " UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    threatType: "",
    severity: "",
    sourceCountry: "",
    destCountry: "",
    sector: "",
  });

  // Extract unique sectors present in events for the filter dropdown
  const availableSectors = Array.from(new Set(events.map((e) => e.targetSector))).sort();

  // Filter the events
  const filteredEvents = events.filter((evt) => {
    if (filters.search && !evt.orgName.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.threatType && evt.threatType !== filters.threatType) return false;
    if (filters.severity && evt.severity !== filters.severity) return false;
    if (filters.sourceCountry && evt.sourceCountry !== filters.sourceCountry) return false;
    if (filters.destCountry && evt.destCountry !== filters.destCountry) return false;
    if (filters.sector && evt.targetSector !== filters.sector) return false;
    return true;
  });

  // Dynamic threat level computation for visual header banner
  const getThreatLevel = () => {
    if (stats.criticalThreats > 5) return { label: "CRITICAL", color: "text-red-500", bg: "bg-red-500/15 border-red-500/30" };
    if (stats.criticalThreats > 2) return { label: "ELEVATED", color: "text-orange-500", bg: "bg-orange-500/15 border-orange-500/30" };
    return { label: "STABLE", color: "text-emerald-500", bg: "bg-emerald-500/15 border-emerald-500/30" };
  };

  const threatLevel = getThreatLevel();

  return (
    <div className="bg-[#05070A] text-slate-100 min-h-screen font-sans flex flex-col gap-6 p-4 md:p-6 select-none overflow-x-hidden">
      
      {/* 1. Header Row */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
            <Server className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-bold font-mono tracking-wider text-white uppercase">
                Live Attack Simulation
              </h1>
              <span className="px-2.5 py-0.5 bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-[9px] font-bold rounded-full animate-pulse tracking-widest uppercase">
                SIMULATION RUNNING
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Cybersecurity Awareness operations, global visual telemetry monitoring.
            </p>
          </div>
        </div>

        {/* Header Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <div className="bg-slate-950/80 px-3 py-2 border border-slate-900 rounded-lg flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span className="text-slate-300 font-bold">{currentTime}</span>
          </div>

          <div className={`px-3 py-2 border rounded-lg flex items-center gap-2 font-bold ${threatLevel.bg}`}>
            <AlertTriangle className={`w-4 h-4 ${threatLevel.color}`} />
            <span className="text-slate-400 text-[10px]">THREAT INDEX:</span>
            <span className={threatLevel.color}>{threatLevel.label}</span>
          </div>

          <div className="bg-slate-950/80 px-3 py-2 border border-slate-900 rounded-lg flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-500 animate-ping" : "bg-red-500"}`} />
            <span className="text-slate-400 text-[10px]">TRANSIT FLOW:</span>
            <span className={isConnected ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
              {isConnected ? "ACTIVE" : "DISCONNECTED"}
            </span>
          </div>
        </div>
      </header>

      {/* 2. Mandatory Compliance Security Notice */}
      <motion.section
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-cyan-950/10 border border-cyan-500/20 text-cyan-400/90 rounded-xl p-3 text-[11px] font-mono leading-relaxed flex items-start gap-3 shadow-md"
      >
        <Eye className="w-5 h-5 shrink-0 text-cyan-400 mt-0.5" />
        <div>
          <span className="font-bold uppercase tracking-wider text-cyan-300 block mb-1">EDUCATIONAL DEMONSTRATION & COMPLIANCE SAFETY REPORT</span>
          This visualization displays simulated cybersecurity events for awareness, education, and training. It does not represent real-time attacks by default and is designed for demonstration purposes. The architecture supports future integration with authorized public threat-intelligence feeds.
        </div>
      </motion.section>

      {/* 3. Real-Time Stats Grid */}
      <StatsCards stats={stats} />

      {/* 4. Filter Configuration Deck */}
      <FilterPanel filters={filters} setFilters={setFilters} availableSectors={availableSectors} />

      {/* 5. Main Layout Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: 3D Globe + Speed Controls */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="h-[400px] md:h-[500px]">
            <GlobeScene events={filteredEvents} isPaused={isSimulationPaused} speed={speed} />
          </div>
          <SimulationControls
            isPaused={isSimulationPaused}
            speed={speed}
            pauseSimulation={pauseSimulation}
            resumeSimulation={resumeSimulation}
            setSpeed={setSimulationSpeed}
            injectEvent={injectEvent}
          />
        </div>

        {/* Right Side: Event logs stream */}
        <div className="lg:col-span-1 h-full">
          <EventFeed events={filteredEvents} />
        </div>
      </div>

      {/* 6. Threat Analytics Visualization Charts */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
          <div className="w-1.5 h-4 bg-purple-500 rounded-full" />
          <h3 className="font-mono text-xs font-bold tracking-widest text-slate-300 uppercase">
            Operational Telemetry Charts
          </h3>
        </div>
        <ThreatCharts events={filteredEvents} />
      </section>
      
    </div>
  );
}
