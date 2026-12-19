/**
 * Polished rose gold. Base colour is chosen so that, under a neutral studio
 * environment, the specular reads metallic-champagne — not orange, not pink.
 */
export const ROSE_GOLD = {
  color: "#E9BCA2",
  metalness: 1,
  roughness: 0.2,
  anisotropy: 0.35,
  anisotropyRotation: Math.PI / 2,
  clearcoat: 0.3,
  clearcoatRoughness: 0.12,
  envMapIntensity: 1.6,
} as const;

/** Brushed variant for trim bands. */
export const ROSE_GOLD_BRUSHED = {
  ...ROSE_GOLD,
  roughness: 0.27,
  anisotropy: 0.7,
} as const;
