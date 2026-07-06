import React, { useEffect, useRef, useState } from "react";
import Globe from "globe.gl";
import { SimulatedEvent } from "../../services/api";

interface GlobeSceneProps {
  events: SimulatedEvent[];
  isPaused: boolean;
  speed: number;
}

export const GlobeScene: React.FC<GlobeSceneProps> = ({ events, isPaused, speed }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const globeInstanceRef = useRef<any>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Globe.gl
    const globe = new Globe(containerRef.current)
      .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-dark.jpg") // Fallback dark earth map
      .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
      .backgroundImageUrl("https://unpkg.com/three-globe/example/img/night-sky.png") // Star background
      .atmosphereColor("#00f2ff")
      .atmosphereAltitude(0.18)
      .showAtmosphere(true);

    globeInstanceRef.current = globe;

    // Controls configurations
    const controls = globe.controls();
    controls.enableZoom = true;
    controls.autoRotate = !isPaused;
    controls.autoRotateSpeed = 0.5 * speed;

    // Custom dark country polygons styling
    fetch("https://unpkg.com/geojson-places@1.1.1/data/countries.geojson")
      .then((res) => res.json())
      .then((countriesGeoJson) => {
        globe
          .polygonsData(countriesGeoJson.features)
          .polygonCapColor(() => "rgba(5, 15, 30, 0.7)")
          .polygonSideColor(() => "rgba(2, 6, 12, 0.8)")
          .polygonStrokeColor(() => "rgba(0, 242, 255, 0.15)")
          .polygonLabel((d: any) => `
            <div class="px-3 py-2 bg-slate-950/90 border border-cyan-500/30 rounded text-xs text-white shadow-lg font-mono">
              <strong class="text-cyan-400">${d.properties.NAME || d.properties.name}</strong>
            </div>
          `);
      })
      .catch((err) => {
        console.warn("Failed to load country geojson borders, falling back to simple globe face", err);
      });

    // Handle container resize
    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        globe.width(width).height(height);
      }
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      if (globeInstanceRef.current) {
        globeInstanceRef.current._destructor && globeInstanceRef.current._destructor();
      }
    };
  }, []);

  // Update arcs & rings when events change
  useEffect(() => {
    const globe = globeInstanceRef.current;
    if (!globe) return;

    // Map events to arcs data
    const arcsData = events.map((evt) => ({
      startLat: evt.sourceLat,
      startLng: evt.sourceLng,
      endLat: evt.destLat,
      endLng: evt.destLng,
      color: evt.color,
      name: `${evt.threatType} (Severity: ${evt.severity})`,
      event: evt,
    }));

    // Map events to ring impacts at destination
    const ringsData = events.map((evt) => ({
      lat: evt.destLat,
      lng: evt.destLng,
      color: evt.color,
      maxR: evt.severity === "Critical" ? 10 : evt.severity === "High" ? 8 : 5,
    }));

    // Setup Globe viz
    globe
      .arcsData(arcsData)
      .arcStartLat((d: any) => d.startLat)
      .arcStartLng((d: any) => d.startLng)
      .arcEndLat((d: any) => d.endLat)
      .arcEndLng((d: any) => d.endLng)
      .arcColor((d: any) => d.color)
      .arcDashLength(0.5)
      .arcDashGap(1)
      .arcDashAnimateTime(1000 / speed)
      .arcStroke(1.5)
      .arcLabel((d: any) => `
        <div class="px-3 py-2 bg-slate-950/90 border border-red-500/30 rounded text-xs text-white shadow-lg font-mono leading-relaxed">
          <div class="text-xs text-red-400 font-bold mb-1">🚨 ${d.event.threatType}</div>
          <div>Origin: ${d.event.sourceFlag} ${d.event.sourceCountry}</div>
          <div>Target: ${d.event.destFlag} ${d.event.destCountry}</div>
          <div>Org: <span class="text-cyan-300 font-semibold">${d.event.orgName}</span></div>
          <div>Sector: <span class="text-amber-300">${d.event.targetSector}</span></div>
          <div>Severity: <span class="text-red-500 font-bold">${d.event.severity}</span></div>
        </div>
      `);

    globe
      .ringsData(ringsData)
      .ringLat((d: any) => d.lat)
      .ringLng((d: any) => d.lng)
      .ringColor((d: any) => d.color)
      .ringMaxRadius((d: any) => d.maxR)
      .ringPropagationSpeed(3 * speed)
      .ringRepeatPeriod(800);
  }, [events, speed]);

  // Handle controls update (pause / resume auto-rotate)
  useEffect(() => {
    const globe = globeInstanceRef.current;
    if (!globe) return;
    const controls = globe.controls();
    controls.autoRotate = !isPaused;
    controls.autoRotateSpeed = 0.5 * speed;
  }, [isPaused, speed]);

  const handleReset = () => {
    const globe = globeInstanceRef.current;
    if (globe) {
      globe.pointOfView({ lat: 20, lng: 0, altitude: 2.2 }, 1000);
    }
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setFullscreen(false));
    }
  };

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Visual Decals */}
      <div className="absolute left-4 top-4 border-l-2 border-t-2 border-cyan-400 w-4 h-4 pointer-events-none z-10"></div>
      <div className="absolute right-4 top-4 border-r-2 border-t-2 border-cyan-400 w-4 h-4 pointer-events-none z-10"></div>
      <div className="absolute left-4 bottom-4 border-l-2 border-b-2 border-cyan-400 w-4 h-4 pointer-events-none z-10"></div>
      <div className="absolute right-4 bottom-4 border-r-2 border-b-2 border-cyan-400 w-4 h-4 pointer-events-none z-10"></div>

      {/* Floating map controls */}
      <div className="absolute top-4 left-4 flex gap-2 z-10 pointer-events-auto">
        <button
          onClick={handleReset}
          className="px-2.5 py-1.5 bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/30 text-cyan-400 font-mono text-[10px] tracking-wider rounded font-bold cursor-pointer transition-all uppercase"
        >
          Reset Globe
        </button>
        <button
          onClick={handleToggleFullscreen}
          className="px-2.5 py-1.5 bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/30 text-cyan-400 font-mono text-[10px] tracking-wider rounded font-bold cursor-pointer transition-all uppercase"
        >
          {fullscreen ? "Exit Full" : "Fullscreen"}
        </button>
      </div>

      <div className="absolute top-4 right-4 z-10 text-[10px] font-mono text-cyan-500/60 flex items-center gap-1.5 bg-slate-900/80 px-2 py-1 rounded border border-cyan-500/10">
        <span className={`w-1.5 h-1.5 rounded-full ${isPaused ? "bg-amber-500 animate-pulse" : "bg-emerald-500 animate-ping"}`} />
        {isPaused ? "SIMULATION PAUSED" : `LIVE SPEEDS: ${speed}X`}
      </div>

      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};
