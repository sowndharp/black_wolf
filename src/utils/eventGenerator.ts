import { COUNTRIES, Country } from "../constants/countries";
import { THREAT_TYPES, SEVERITY_CONFIGS } from "../constants/threatTypes";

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
  timestamp: string; // ISO String
  orgName: string;
  targetSector: string;
  color: string;
  status: "Blocked" | "Detected" | "Mitigated" | "Investigating";
}

const ORG_PREFIXES = ["Global", "Federal", "Apex", "Nova", "Stellar", "Quantum", "Nexus", "Securitas", "Aegis", "Vanguard"];
const ORG_MIDDLES = ["Systems", "Dynamics", "Bank", "Grid", "Labs", "Network", "Tech", "Energy", "Health", "Logistics"];
const ORG_SUFFIXES = ["Corp", "Inc", "LLC", "Ltd", "Authority", "Agency"];

const SECTORS = [
  "Government",
  "Financial Services",
  "Healthcare",
  "Defense",
  "Energy & Utilities",
  "Technology",
  "Education",
  "Logistics & Transport",
  "Critical Infrastructure",
  "Retail"
];

const STATUSES: ("Blocked" | "Detected" | "Mitigated" | "Investigating")[] = [
  "Blocked",
  "Detected",
  "Mitigated",
  "Investigating"
];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateRandomEvent(): SimulatedEvent {
  const source: Country = getRandomItem(COUNTRIES);
  let dest: Country = getRandomItem(COUNTRIES);
  
  // Ensure source and destination are different
  while (dest.code === source.code) {
    dest = getRandomItem(COUNTRIES);
  }

  const threatKeys = Object.keys(THREAT_TYPES);
  const threatType = getRandomItem(threatKeys);
  const config = THREAT_TYPES[threatType];

  // Determine severity based on some threat types
  let severity: "Low" | "Medium" | "High" | "Critical" = "Medium";
  if (threatType === "Ransomware" || threatType === "DDoS") {
    severity = getRandomItem(["High", "Critical"]);
  } else if (threatType === "Exploit Attempt" || threatType === "Supply Chain") {
    severity = getRandomItem(["Medium", "High", "Critical"]);
  } else if (threatType === "Suspicious Traffic" || threatType === "Malware") {
    severity = getRandomItem(["Low", "Medium", "High"]);
  } else {
    severity = getRandomItem(["Low", "Medium"]);
  }

  const org = `${getRandomItem(ORG_PREFIXES)} ${getRandomItem(ORG_MIDDLES)} ${getRandomItem(ORG_SUFFIXES)}`;
  const targetSector = getRandomItem(SECTORS);
  const status = getRandomItem(STATUSES);

  return {
    id: `EVT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    sourceCountry: source.name,
    sourceCountryCode: source.code,
    sourceFlag: source.flag,
    sourceLat: source.lat,
    sourceLng: source.lng,
    destCountry: dest.name,
    destCountryCode: dest.code,
    destFlag: dest.flag,
    destLat: dest.lat,
    destLng: dest.lng,
    threatType,
    severity,
    timestamp: new Date().toISOString(),
    orgName: org,
    targetSector,
    color: config.color,
    status
  };
}
