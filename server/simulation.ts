import { generateRandomEvent, SimulatedEvent } from "../src/utils/eventGenerator";
import { COUNTRIES } from "../src/constants/countries";

export interface SimStats {
  totalThreats: number;
  criticalThreats: number;
  countriesInvolved: number;
  threatsToday: number;
  averageSeverity: string;
  eventsPerMinute: number;
}

export class SimulationEngine {
  private events: SimulatedEvent[] = [];
  private stats: SimStats = {
    totalThreats: 0,
    criticalThreats: 0,
    countriesInvolved: 0,
    threatsToday: 0,
    averageSeverity: "Medium",
    eventsPerMinute: 0,
  };
  private isPaused: boolean = false;
  private speed: number = 1; // Speed multiplier (1x = ~3s interval)
  private intervalId: NodeJS.Timeout | null = null;
  private onEventCallback: ((event: SimulatedEvent, stats: SimStats) => void) | null = null;

  constructor() {
    // Generate some warm backlog events on boot so the console isn't empty
    for (let i = 0; i < 15; i++) {
      const evt = generateRandomEvent();
      // Backdate them slightly
      evt.timestamp = new Date(Date.now() - (15 - i) * 10000).toISOString();
      this.events.unshift(evt);
      this.accumulateStats(evt);
    }
    this.startInterval();
  }

  public registerCallback(callback: (event: SimulatedEvent, stats: SimStats) => void) {
    this.onEventCallback = callback;
  }

  private startInterval() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    // Default interval of 3000ms divided by speed
    const baseInterval = 3000;
    const currentInterval = Math.max(200, baseInterval / this.speed);

    this.intervalId = setInterval(() => {
      if (this.isPaused) return;
      this.tick();
    }, currentInterval);
  }

  private tick() {
    const event = generateRandomEvent();
    this.events.unshift(event);
    if (this.events.length > 50) {
      this.events.pop(); // Cap memory at 50 events
    }

    this.accumulateStats(event);

    if (this.onEventCallback) {
      this.onEventCallback(event, this.stats);
    }
  }

  private accumulateStats(event: SimulatedEvent) {
    this.stats.totalThreats += 1;
    this.stats.threatsToday += 1;

    if (event.severity === "Critical") {
      this.stats.criticalThreats += 1;
    }

    // Determine unique countries involved
    const uniqueCountries = new Set<string>();
    this.events.forEach((e) => {
      uniqueCountries.add(e.sourceCountry);
      uniqueCountries.add(e.destCountry);
    });
    this.stats.countriesInvolved = uniqueCountries.size;

    // Dynamically calculate average severity index
    const severityScores = { Low: 1, Medium: 2, High: 3, Critical: 4 };
    let totalScore = 0;
    this.events.forEach((e) => {
      totalScore += severityScores[e.severity] || 2;
    });
    const avgScore = totalScore / (this.events.length || 1);
    if (avgScore > 3.2) this.stats.averageSeverity = "Critical";
    else if (avgScore > 2.5) this.stats.averageSeverity = "High";
    else if (avgScore > 1.5) this.stats.averageSeverity = "Medium";
    else this.stats.averageSeverity = "Low";

    // Dynamic events per minute index
    this.stats.eventsPerMinute = Math.round(15 * this.speed + Math.random() * 5);
  }

  public getEvents(): SimulatedEvent[] {
    return this.events;
  }

  public getStats(): SimStats {
    return this.stats;
  }

  public updateControl(paused: boolean, speed: number) {
    let speedChanged = this.speed !== speed;
    this.isPaused = paused;
    this.speed = speed;

    if (speedChanged) {
      this.startInterval();
    }
  }

  public injectEvent(type: string): SimulatedEvent {
    // Generate an event matching injected category
    const event = generateRandomEvent();
    event.threatType = type;
    
    // Custom properties based on injected type
    if (type === "Phishing") {
      event.severity = "Medium";
      event.color = "#fbbf24";
    } else if (type === "Malware") {
      event.severity = "High";
      event.color = "#10b981";
    } else if (type === "DDoS") {
      event.severity = "Critical";
      event.color = "#ec4899";
    } else if (type === "Exploit Attempt") {
      event.severity = "Critical";
      event.color = "#ef4444";
    }

    this.events.unshift(event);
    if (this.events.length > 50) {
      this.events.pop();
    }
    this.accumulateStats(event);

    if (this.onEventCallback) {
      this.onEventCallback(event, this.stats);
    }

    return event;
  }

  public getStatus() {
    return {
      paused: this.isPaused,
      speed: this.speed,
    };
  }
}

export const simEngine = new SimulationEngine();
