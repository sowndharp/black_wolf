import { useEffect, useState, useCallback, useRef } from "react";
import { getSocket, disconnectSocket } from "../services/socket";
import { SimulatedEvent, fetchEvents, fetchStats, SimStats } from "../services/api";

export function useSocket() {
  const [events, setEvents] = useState<SimulatedEvent[]>([]);
  const [stats, setStats] = useState<SimStats>({
    totalThreats: 0,
    criticalThreats: 0,
    countriesInvolved: 0,
    threatsToday: 0,
    averageSeverity: "Medium",
    eventsPerMinute: 0
  });
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isSimulationPaused, setIsSimulationPaused] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1); // 0.5x, 1x, 2x, 5x, 10x

  const speedRef = useRef(1);
  const pausedRef = useRef(false);

  // Synchronize refs to read inside callbacks if needed
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    pausedRef.current = isSimulationPaused;
  }, [isSimulationPaused]);

  useEffect(() => {
    // 1. Initial REST fetch for backlog
    let isMounted = true;
    
    async function loadBacklog() {
      const initialEvents = await fetchEvents();
      const initialStats = await fetchStats();
      if (isMounted) {
        setEvents(initialEvents.slice(0, 25));
        setStats(initialStats);
      }
    }
    
    loadBacklog();

    // 2. Setup socket connection and listeners
    const socket = getSocket();
    setIsConnected(socket.connected);

    socket.on("connect", () => {
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    socket.on("sim_event", (event: SimulatedEvent) => {
      if (pausedRef.current) return; // Drop events if paused
      
      setEvents((prev) => {
        const updated = [event, ...prev];
        return updated.slice(0, 25); // cap at 25 events
      });
    });

    socket.on("stats_update", (updatedStats: SimStats) => {
      if (pausedRef.current) return;
      setStats(updatedStats);
    });

    socket.on("sim_status", (status: { paused: boolean; speed: number }) => {
      setIsSimulationPaused(status.paused);
      setSpeed(status.speed);
    });

    // Cleanup on unmount
    return () => {
      isMounted = false;
      socket.off("connect");
      socket.off("disconnect");
      socket.off("sim_event");
      socket.off("stats_update");
      socket.off("sim_status");
    };
  }, []);

  // Control commands
  const pauseSimulation = useCallback(() => {
    const socket = getSocket();
    socket.emit("control_sim", { paused: true, speed: speedRef.current });
    setIsSimulationPaused(true);
  }, []);

  const resumeSimulation = useCallback(() => {
    const socket = getSocket();
    socket.emit("control_sim", { paused: false, speed: speedRef.current });
    setIsSimulationPaused(false);
  }, []);

  const setSimulationSpeed = useCallback((newSpeed: number) => {
    const socket = getSocket();
    socket.emit("control_sim", { paused: pausedRef.current, speed: newSpeed });
    setSpeed(newSpeed);
  }, []);

  const injectEvent = useCallback((type: string) => {
    const socket = getSocket();
    socket.emit("inject_event", { type });
  }, []);

  return {
    events,
    stats,
    isConnected,
    isSimulationPaused,
    speed,
    pauseSimulation,
    resumeSimulation,
    setSimulationSpeed,
    injectEvent,
    setEvents
  };
}
