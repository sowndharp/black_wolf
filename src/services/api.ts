export interface SimulatedEvent {
  id: string;
  sourceCountry: string;
  sourceCountryCode: string;
  sourceFlag: string;
  sourceLat: number;
  sourceLng: number;
  destCountry: string;
  destCountryCode: string;
  destFlag: string;
  destLat: number;
  destLng: number;
  threatType: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  timestamp: string;
  orgName: string;
  targetSector: string;
  color: string;
  status: string;
}

export interface SimStats {
  totalThreats: number;
  criticalThreats: number;
  countriesInvolved: number;
  threatsToday: number;
  averageSeverity: string;
  eventsPerMinute: number;
}

export async function fetchEvents(): Promise<SimulatedEvent[]> {
  try {
    const res = await fetch("/api/events");
    if (!res.ok) throw new Error("Failed to fetch simulation events");
    return await res.json();
  } catch (error) {
    console.error("fetchEvents error:", error);
    return [];
  }
}

export async function fetchStats(): Promise<SimStats> {
  try {
    const res = await fetch("/api/stats");
    if (!res.ok) throw new Error("Failed to fetch simulation stats");
    return await res.json();
  } catch (error) {
    console.error("fetchStats error:", error);
    return {
      totalThreats: 0,
      criticalThreats: 0,
      countriesInvolved: 0,
      threatsToday: 0,
      averageSeverity: "Medium",
      eventsPerMinute: 0
    };
  }
}
