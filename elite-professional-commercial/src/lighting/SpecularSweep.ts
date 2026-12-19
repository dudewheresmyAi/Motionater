import { interpolate } from "remotion";
import { curve } from "../utils/easing";
import type { SweepState } from "../product/EliteAnalyzer";
import type { Vec3 } from "../utils/animation";

/**
 * A reflection card that travels across the product between two frames.
 * Returns both the env-card azimuth (for metallic reflections) and the
 * matching on-surface highlight band (SweepState) so they stay in sync.
 */
export const sweepAt = (
  frame: number,
  from: number,
  to: number,
  opts: { range?: [number, number]; intensity?: number; width?: number; dir?: Vec3 } = {},
): { card: number; cardIntensity: number; band: SweepState } => {
  const range = opts.range ?? [-1.8, 1.8];
  const t = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: curve("cinematicGlide"),
  });
  const env = Math.sin(Math.PI * Math.min(1, Math.max(0, (frame - from) / Math.max(1, to - from))));
  const intensity = (opts.intensity ?? 1) * env;
  return {
    card: -1 + 2 * t,
    cardIntensity: intensity,
    band: {
      pos: range[0] + (range[1] - range[0]) * t,
      intensity: intensity * 0.9,
      width: opts.width ?? 0.05,
      dir: opts.dir,
    },
  };
};
