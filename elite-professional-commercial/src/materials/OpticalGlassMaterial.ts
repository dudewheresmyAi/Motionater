/** Multi-element optical glass: transmissive, near-zero roughness, crown-glass IOR. */
export const OPTICAL_GLASS = {
  color: "#ffffff",
  metalness: 0,
  roughness: 0.02,
  transmission: 1,
  thickness: 0.06,
  ior: 1.52,
  clearcoat: 1,
  clearcoatRoughness: 0.02,
  attenuationColor: "#d9ecff",
  attenuationDistance: 0.6,
  envMapIntensity: 1.4,
  transparent: true,
} as const;

/** Dark internal barrel behind the glass (gives the lens depth). */
export const LENS_BARREL = {
  color: "#0b0c10",
  metalness: 0.6,
  roughness: 0.35,
  envMapIntensity: 0.6,
} as const;
