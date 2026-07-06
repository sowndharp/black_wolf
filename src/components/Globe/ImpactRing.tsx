import React from "react";

export interface ImpactRingProps {
  lat: number;
  lng: number;
  color: string;
  size: number;
}

/**
 * ImpactRing represents target ripple/shivering animations indicating incident impacts.
 */
export const ImpactRing: React.FC<ImpactRingProps> = () => {
  return null; // Managed inside GlobeScene rings data binding
};
