import React from 'react';
import { Overlay } from 'react-native-maps';

/**
 * Renders the ski resort trail map image as a geo-referenced overlay
 * on top of the base map. The image is anchored to GPS coordinates
 * so it aligns with the real terrain.
 */
export default function TrailMapOverlay({ overlay, trailMapImage, opacity = 0.85 }) {
  if (!trailMapImage) return null;

  const bounds = [
    [overlay.south, overlay.west], // SW corner
    [overlay.north, overlay.east], // NE corner
  ];

  return (
    <Overlay
      image={trailMapImage}
      bounds={bounds}
      opacity={opacity}
      bearing={0}
      tappable={false}
    />
  );
}
