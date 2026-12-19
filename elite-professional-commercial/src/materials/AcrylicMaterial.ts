/** Polished cast acrylic (PMMA). IOR ≈ 1.49, high clarity, visible thickness. */
export const ACRYLIC = {
  color: "#f4fbfa",
  metalness: 0,
  roughness: 0.03,
  ior: 1.49,
  reflectivity: 0.6,
  clearcoat: 1,
  clearcoatRoughness: 0.02,
  specularIntensity: 1,
  envMapIntensity: 1.6,
  transparent: true,
  /** Body opacity; edges/bevels carry the reflections that sell the material. */
  opacity: 0.16,
  depthWrite: false,
} as const;
/*
 * Note: screen-space transmission samples only opaque WebGL geometry, and the
 * studio backdrop is graded in 2D beneath a transparent canvas — so the stand
 * uses reflective, low-opacity acrylic shading to stay clear on any backdrop.
 */
