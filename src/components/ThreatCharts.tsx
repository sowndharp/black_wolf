import React, { useEffect, useRef } from "react";
import { SimulatedEvent } from "../services/api";
import { Chart, registerables } from "chart.js";

// Register Chart.js components
Chart.register(...registerables);

interface ThreatChartsProps {
  events: SimulatedEvent[];
}

export const ThreatCharts: React.FC<ThreatChartsProps> = ({ events }) => {
  const chartRef1 = useRef<HTMLCanvasElement>(null);
  const chartRef2 = useRef<HTMLCanvasElement>(null);
  const chartRef3 = useRef<HTMLCanvasElement>(null);
  const chartRef4 = useRef<HTMLCanvasElement>(null);

  const instanceRef1 = useRef<Chart | null>(null);
  const instanceRef2 = useRef<Chart | null>(null);
  const instanceRef3 = useRef<Chart | null>(null);
  const instanceRef4 = useRef<Chart | null>(null);

  // Deep helper to count occurrences of keys in object
  const getAggregations = (key: keyof SimulatedEvent) => {
    const counts: Record<string, number> = {};
    events.forEach((evt) => {
      const val = String(evt[key] || "Unknown");
      counts[val] = (counts[val] || 0) + 1;
    });
    return counts;
  };

  useEffect(() => {
    // 1. Threat Types aggregation
    const threatCounts = getAggregations("threatType");
    const threatLabels = Object.keys(threatCounts);
    const threatData = Object.values(threatCounts);

    if (chartRef1.current) {
      if (instanceRef1.current) instanceRef1.current.destroy();
      instanceRef1.current = new Chart(chartRef1.current, {
        type: "bar",
        data: {
          labels: threatLabels.map((l) => l.toUpperCase()),
          datasets: [
            {
              label: "Occurrences",
              data: threatData,
              backgroundColor: "rgba(6, 182, 212, 0.45)",
              borderColor: "#06b6d4",
              borderWidth: 1.5,
              borderRadius: 4,
            },
          ],
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "rgba(2, 6, 12, 0.95)",
              titleFont: { family: "JetBrains Mono", size: 10 },
              bodyFont: { family: "JetBrains Mono", size: 10 },
              borderColor: "rgba(6, 182, 212, 0.2)",
              borderWidth: 1,
            },
          },
          scales: {
            x: {
              grid: { color: "rgba(255, 255, 255, 0.04)" },
              ticks: { color: "rgba(255, 255, 255, 0.5)", font: { family: "JetBrains Mono", size: 9 } },
            },
            y: {
              grid: { display: false },
              ticks: { color: "rgba(255, 255, 255, 0.5)", font: { family: "JetBrains Mono", size: 8 } },
            },
          },
        },
      });
    }

    // 2. Severity distribution
    const severityCounts = getAggregations("severity");
    const severityLabels = ["Low", "Medium", "High", "Critical"];
    const severityColors = ["#10b981", "#eab308", "#f97316", "#ef4444"];
    const severityData = severityLabels.map((label) => severityCounts[label] || 0);

    if (chartRef2.current) {
      if (instanceRef2.current) instanceRef2.current.destroy();
      instanceRef2.current = new Chart(chartRef2.current, {
        type: "doughnut",
        data: {
          labels: severityLabels.map((l) => l.toUpperCase()),
          datasets: [
            {
              data: severityData,
              backgroundColor: severityColors.map((c) => `${c}30`),
              borderColor: severityColors,
              borderWidth: 1.5,
              hoverOffset: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "right",
              labels: {
                color: "rgba(255, 255, 255, 0.7)",
                font: { family: "JetBrains Mono", size: 9 },
                boxWidth: 8,
              },
            },
            tooltip: {
              backgroundColor: "rgba(2, 6, 12, 0.95)",
              bodyFont: { family: "JetBrains Mono", size: 10 },
            },
          },
        },
      });
    }

    // 3. Top Countries (Source & Destination combined)
    const srcCounts = getAggregations("sourceCountry");
    const sortedSrc = Object.entries(srcCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

    if (chartRef3.current) {
      if (instanceRef3.current) instanceRef3.current.destroy();
      instanceRef3.current = new Chart(chartRef3.current, {
        type: "polarArea",
        data: {
          labels: sortedSrc.map(([name]) => name.toUpperCase()),
          datasets: [
            {
              data: sortedSrc.map(([, count]) => count),
              backgroundColor: [
                "rgba(168, 85, 247, 0.25)",
                "rgba(59, 130, 246, 0.25)",
                "rgba(16, 185, 129, 0.25)",
                "rgba(251, 191, 36, 0.25)",
                "rgba(236, 72, 153, 0.25)",
              ],
              borderColor: ["#a855f7", "#3b82f6", "#10b981", "#fbbf24", "#ec4899"],
              borderWidth: 1.5,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                color: "rgba(255, 255, 255, 0.6)",
                font: { family: "JetBrains Mono", size: 8 },
                boxWidth: 8,
              },
            },
          },
          scales: {
            r: {
              grid: { color: "rgba(255, 255, 255, 0.05)" },
              angleLines: { color: "rgba(255, 255, 255, 0.05)" },
              ticks: { display: false },
              pointLabels: { display: false },
            },
          },
        },
      });
    }

    // 4. Target Sectors
    const sectorCounts = getAggregations("targetSector");
    const sortedSectors = Object.entries(sectorCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

    if (chartRef4.current) {
      if (instanceRef4.current) instanceRef4.current.destroy();
      instanceRef4.current = new Chart(chartRef4.current, {
        type: "line",
        data: {
          labels: sortedSectors.map(([name]) => name.toUpperCase()),
          datasets: [
            {
              label: "Incidents",
              data: sortedSectors.map(([, count]) => count),
              fill: true,
              backgroundColor: "rgba(168, 85, 247, 0.05)",
              borderColor: "#a855f7",
              borderWidth: 2,
              tension: 0.4,
              pointBackgroundColor: "#a855f7",
              pointBorderColor: "#fff",
              pointRadius: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: "rgba(2, 6, 12, 0.95)",
              bodyFont: { family: "JetBrains Mono", size: 10 },
            },
          },
          scales: {
            x: {
              grid: { display: false },
              ticks: { color: "rgba(255, 255, 255, 0.5)", font: { family: "JetBrains Mono", size: 8 } },
            },
            y: {
              grid: { color: "rgba(255, 255, 255, 0.04)" },
              ticks: { stepSize: 1, color: "rgba(255, 255, 255, 0.5)", font: { family: "JetBrains Mono", size: 9 } },
            },
          },
        },
      });
    }

    return () => {
      if (instanceRef1.current) instanceRef1.current.destroy();
      if (instanceRef2.current) instanceRef2.current.destroy();
      if (instanceRef3.current) instanceRef3.current.destroy();
      if (instanceRef4.current) instanceRef4.current.destroy();
    };
  }, [events]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
      {/* Chart 1: Threat classifications */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 backdrop-blur-md shadow-lg flex flex-col h-[230px]">
        <h4 className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3">
          Threat Classifications
        </h4>
        <div className="flex-1 relative min-h-0">
          <canvas ref={chartRef1} />
        </div>
      </div>

      {/* Chart 2: Severity Distribution */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 backdrop-blur-md shadow-lg flex flex-col h-[230px]">
        <h4 className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3">
          Severity Weight Index
        </h4>
        <div className="flex-1 relative min-h-0 flex items-center justify-center">
          <canvas ref={chartRef2} />
        </div>
      </div>

      {/* Chart 3: Top Source Countries */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 backdrop-blur-md shadow-lg flex flex-col h-[230px]">
        <h4 className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3">
          Geographic Origins Matrix
        </h4>
        <div className="flex-1 relative min-h-0 flex items-center justify-center">
          <canvas ref={chartRef3} />
        </div>
      </div>

      {/* Chart 4: Top Industries */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 backdrop-blur-md shadow-lg flex flex-col h-[230px]">
        <h4 className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-3">
          Affected Sectors Index
        </h4>
        <div className="flex-1 relative min-h-0">
          <canvas ref={chartRef4} />
        </div>
      </div>
    </div>
  );
};
