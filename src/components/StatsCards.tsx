import React from "react";
import { SimStats } from "../services/api";
import { Shield, ShieldAlert, Globe, Radio, Flame, Activity } from "lucide-react";
import { motion } from "motion/react";

interface StatsCardsProps {
  stats: SimStats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const cards = [
    {
      id: "total-threats",
      title: "Total Simulated Threats",
      value: stats.totalThreats.toLocaleString(),
      icon: Shield,
      color: "text-cyan-400",
      borderColor: "border-cyan-500/20",
      glowColor: "rgba(6, 182, 212, 0.05)",
      desc: "Cumulative count since startup"
    },
    {
      id: "critical-threats",
      title: "Critical Incidents",
      value: stats.criticalThreats.toLocaleString(),
      icon: ShieldAlert,
      color: "text-red-500",
      borderColor: "border-red-500/30",
      glowColor: "rgba(239, 68, 68, 0.08)",
      desc: "Requires active isolation",
      isCritical: true
    },
    {
      id: "countries-involved",
      title: "Countries Involved",
      value: stats.countriesInvolved.toString(),
      icon: Globe,
      color: "text-purple-400",
      borderColor: "border-purple-500/20",
      glowColor: "rgba(168, 85, 247, 0.05)",
      desc: "Unique geolocated routes"
    },
    {
      id: "threats-today",
      title: "Threats Blocked Today",
      value: stats.threatsToday.toLocaleString(),
      icon: Flame,
      color: "text-amber-500",
      borderColor: "border-amber-500/20",
      glowColor: "rgba(245, 158, 11, 0.05)",
      desc: "Continuous firewall intercepts"
    },
    {
      id: "avg-severity",
      title: "Average Severity",
      value: stats.averageSeverity,
      icon: Radio,
      color: stats.averageSeverity === "Critical" ? "text-red-500 font-extrabold" : "text-amber-400 font-bold",
      borderColor: "border-slate-800",
      glowColor: "rgba(255, 255, 255, 0.02)",
      desc: "Calculated threat vector weight"
    },
    {
      id: "epm",
      title: "Events Per Minute",
      value: `${stats.eventsPerMinute} EPM`,
      icon: Activity,
      color: "text-emerald-400 animate-pulse",
      borderColor: "border-emerald-500/20",
      glowColor: "rgba(16, 185, 129, 0.05)",
      desc: "Real-time intake rate index"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 w-full">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ scale: 1.02 }}
            style={{
              boxShadow: `inset 0 0 15px ${card.glowColor}`,
              background: "rgba(10, 15, 25, 0.7)"
            }}
            className={`p-4 rounded-xl border ${card.borderColor} backdrop-blur-md flex flex-col justify-between h-[115px] group transition-all duration-300 relative overflow-hidden`}
          >
            {/* Decal Background light */}
            <div className={`absolute -right-3 -top-3 w-12 h-12 rounded-full filter blur-xl opacity-10 group-hover:opacity-20 transition-opacity duration-300 ${card.isCritical ? 'bg-red-500' : 'bg-cyan-500'}`} />

            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase leading-none truncate">
                {card.title}
              </span>
              <Icon className={`w-4 h-4 ${card.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
            </div>

            <div className="mt-2">
              <span className={`text-xl font-bold font-mono tracking-tight ${card.color}`}>
                {card.value}
              </span>
              <p className="text-[9px] text-slate-500 font-mono mt-0.5 truncate uppercase">
                {card.desc}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
