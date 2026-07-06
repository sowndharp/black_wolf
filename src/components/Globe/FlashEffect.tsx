import React from "react";

export interface FlashEffectProps {
  active: boolean;
}

/**
 * FlashEffect represents visual strobe highlights used when high-severity threats impact.
 */
export const FlashEffect: React.FC<FlashEffectProps> = () => {
  return null; // Implemented via ambient lights in the main rendering pass
};
