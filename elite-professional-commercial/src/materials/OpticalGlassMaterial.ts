/** Multi-element optical glass: transmissive, near-zero roughness, crown-glass IOR. */
export const OPTICAL_GLASS = {
  color: "#e8f2ff",
  metalness: 0,
  roughness: 0.02,
  ior: 1.52,
  reflectivity: 0.75,
  clearcoat: 1,
  clearcoatRoughness: 0.02,
  envMapIntensity: 1.8,
  transparent: true,
  opacity: 0.22,
  depthWrite: false,
} as const;
/*
 * Reflective/alpha glass rather than screen-space transmission: identical look
 * over the dark internal barrel, at half the per-frame render cost.
 */

/** Dark internal barrel behind the glass (gives the lens depth). */
export const LENS_BARREL = {
  color: "#0b0c10",
  metalness: 0.6,
  roughness: 0.35,
  envMapIntensity: 0.6,
} as const;
