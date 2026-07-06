import React from "react";

export interface AttackArcProps {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: string;
}

/**
 * AttackArc represents metadata and helper definitions for rendering 3D attack lines.
 * It is integrated inside the core Three.js / GlobeScene rendering loops.
 */
export const AttackArc: React.FC<AttackArcProps> = () => {
  return null; // Rendered via GlobeScene canvas contexts
};
