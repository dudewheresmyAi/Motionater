import { COLORS } from "../utils/colors";

/** Soft-touch pearl polymer. Metalness 0, roughness 0.28–0.40, light clearcoat. */
export const PEARL_WHITE = {
  color: COLORS.pearl,
  metalness: 0,
  roughness: 0.34,
  clearcoat: 0.18,
  clearcoatRoughness: 0.32,
  sheen: 0.25,
  sheenRoughness: 0.6,
  sheenColor: "#fff4ec",
  envMapIntensity: 1.0,
} as const;

/** Darker polymer for ports and seams. */
export const SEAM_POLYMER = {
  color: "#2a2a2e",
  metalness: 0,
  roughness: 0.6,
} as const;
