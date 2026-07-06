import React from "react";
import { THREAT_TYPES } from "../constants/threatTypes";
import { COUNTRIES } from "../constants/countries";
import { Search, RotateCcw, Filter } from "lucide-react";

export interface FilterState {
  search: string;
  threatType: string;
  severity: string;
  sourceCountry: string;
  destCountry: string;
  sector: string;
}

interface FilterPanelProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableSectors: string[];
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  setFilters,
  availableSectors
}) => {
  const handleReset = () => {
    setFilters({
      search: "",
      threatType: "",
      severity: "",
      sourceCountry: "",
      destCountry: "",
      sector: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 backdrop-blur-md shadow-lg flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-400" />
          <h4 className="font-mono text-xs font-bold tracking-wider text-slate-300 uppercase">
            Operational Matrix Filters
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-bold border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400 rounded bg-slate-900/40 cursor-pointer transition-all"
        >
          <RotateCcw className="w-3 h-3" />
          RESET FILTERS
        </button>
      </div>

      {/* Grid of inputs */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
        {/* Search */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono text-slate-500 uppercase">Search Target / Org</label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="search"
              placeholder="Filter orgs..."
              value={filters.search}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-800/80 hover:border-slate-700 focus:border-cyan-500/50 rounded px-2.5 py-1.5 pl-8 text-xs text-white font-mono placeholder-slate-600 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Threat Type */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono text-slate-500 uppercase">Threat Type</label>
          <select
            name="threatType"
            value={filters.threatType}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-800/80 hover:border-slate-700 focus:border-cyan-500/50 rounded px-2 py-1.5 text-xs text-slate-300 font-mono outline-none cursor-pointer transition-colors"
          >
            <option value="">ALL THREATS</option>
            {Object.keys(THREAT_TYPES).map((type) => (
              <option key={type} value={type}>
                {type.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Severity */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono text-slate-500 uppercase">Severity</label>
          <select
            name="severity"
            value={filters.severity}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-800/80 hover:border-slate-700 focus:border-cyan-500/50 rounded px-2 py-1.5 text-xs text-slate-300 font-mono outline-none cursor-pointer transition-colors"
          >
            <option value="">ALL SEVERITIES</option>
            <option value="Low">LOW</option>
            <option value="Medium">MEDIUM</option>
            <option value="High">HIGH</option>
            <option value="Critical">CRITICAL</option>
          </select>
        </div>

        {/* Source Country */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono text-slate-500 uppercase">Source Country</label>
          <select
            name="sourceCountry"
            value={filters.sourceCountry}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-800/80 hover:border-slate-700 focus:border-cyan-500/50 rounded px-2 py-1.5 text-xs text-slate-300 font-mono outline-none cursor-pointer transition-colors"
          >
            <option value="">ALL ORIGINS</option>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.name}>
                {c.flag} {c.name.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Destination Country */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono text-slate-500 uppercase">Target Country</label>
          <select
            name="destCountry"
            value={filters.destCountry}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-800/80 hover:border-slate-700 focus:border-cyan-500/50 rounded px-2 py-1.5 text-xs text-slate-300 font-mono outline-none cursor-pointer transition-colors"
          >
            <option value="">ALL TARGETS</option>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.name}>
                {c.flag} {c.name.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Sector */}
        <div className="flex flex-col gap-1">
          <label className="text-[9px] font-mono text-slate-500 uppercase">Target Sector</label>
          <select
            name="sector"
            value={filters.sector}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-800/80 hover:border-slate-700 focus:border-cyan-500/50 rounded px-2 py-1.5 text-xs text-slate-300 font-mono outline-none cursor-pointer transition-colors"
          >
            <option value="">ALL SECTORS</option>
            {availableSectors.map((sec) => (
              <option key={sec} value={sec}>
                {sec.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
