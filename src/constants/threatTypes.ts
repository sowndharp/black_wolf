export interface ThreatTypeConfig {
  name: string;
  color: string; // hex
  bgColor: string; // tailwind-like bg color or rgba
  borderColor: string;
  description: string;
}

export const THREAT_TYPES: Record<string, ThreatTypeConfig> = {
  "Malware": {
    name: "Malware",
    color: "#10b981", // Emerald
    bgColor: "rgba(16, 185, 129, 0.15)",
    borderColor: "rgba(16, 185, 129, 0.4)",
    description: "Malicious software execution attempt detected on host endpoint."
  },
  "Phishing": {
    name: "Phishing",
    color: "#fbbf24", // Amber
    bgColor: "rgba(251, 191, 36, 0.15)",
    borderColor: "rgba(251, 191, 36, 0.4)",
    description: "Suspicious credential harvesting landing page redirect or email detected."
  },
  "Botnet": {
    name: "Botnet",
    color: "#f97316", // Orange
    bgColor: "rgba(249, 115, 22, 0.15)",
    borderColor: "rgba(249, 115, 22, 0.4)",
    description: "C2 (Command and Control) heartbeat signal or payload transfer monitored."
  },
  "Ransomware": {
    name: "Ransomware",
    color: "#a855f7", // Purple
    bgColor: "rgba(168, 85, 247, 0.15)",
    borderColor: "rgba(168, 85, 247, 0.4)",
    description: "Unauthorized mass file encryption sequence initiated on network share."
  },
  "Suspicious Traffic": {
    name: "Suspicious Traffic",
    color: "#3b82f6", // Blue
    bgColor: "rgba(59, 130, 246, 0.15)",
    borderColor: "rgba(59, 130, 246, 0.4)",
    description: "Anomaly in inbound/outbound traffic profiles outside baseline bounds."
  },
  "Exploit Attempt": {
    name: "Exploit Attempt",
    color: "#ef4444", // Red
    bgColor: "rgba(239, 68, 68, 0.15)",
    borderColor: "rgba(239, 68, 68, 0.4)",
    description: "Known vulnerability signatures target port/service listener."
  },
  "Credential Stuffing": {
    name: "Credential Stuffing",
    color: "#f97316", // Orange
    bgColor: "rgba(249, 115, 22, 0.15)",
    borderColor: "rgba(249, 115, 22, 0.4)",
    description: "Automated authentication attempts leveraging leaked credential lists."
  },
  "DDoS": {
    name: "DDoS",
    color: "#ec4899", // Pink/Crimson
    bgColor: "rgba(236, 72, 153, 0.15)",
    borderColor: "rgba(236, 72, 153, 0.4)",
    description: "Distributed Denial of Service flood on application gatekeepers."
  },
  "Brute Force": {
    name: "Brute Force",
    color: "#eab308", // Yellow
    bgColor: "rgba(234, 179, 8, 0.15)",
    borderColor: "rgba(234, 179, 8, 0.4)",
    description: "Rapid ssh/rdp login failure threshold triggered from single source."
  },
  "Supply Chain": {
    name: "Supply Chain",
    color: "#06b6d4", // Cyan
    bgColor: "rgba(6, 182, 212, 0.15)",
    borderColor: "rgba(6, 182, 212, 0.4)",
    description: "Third-party vendor library validation hash mismatch detected in pipeline."
  }
};

export const SEVERITY_CONFIGS = {
  "Low": { label: "LOW", color: "#10b981", bg: "rgba(16, 185, 129, 0.1)" },
  "Medium": { label: "MEDIUM", color: "#eab308", bg: "rgba(234, 179, 8, 0.1)" },
  "High": { label: "HIGH", color: "#f97316", bg: "rgba(249, 115, 22, 0.1)" },
  "Critical": { label: "CRITICAL", color: "#ef4444", bg: "rgba(239, 68, 68, 0.1)" }
};
