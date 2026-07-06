import React from "react";

export interface CountryMarkerProps {
  lat: number;
  lng: number;
  label: string;
}

/**
 * CountryMarker represents geographical annotations on the 3D Globe Scene.
 */
export const CountryMarker: React.FC<CountryMarkerProps> = () => {
  return null; // Rendered through Three-Globe labels data structures
};
