import { useCurrentFrame } from "remotion";
import { mixHex } from "../utils/colors";
import { progress } from "../utils/animation";

/**
 * 2D background plate under the WebGL canvas. Interpolates between two
 * studio environments; a soft radial key keeps the infinity-cove depth.
 */
export const StudioBackdrop: React.FC<{ from: string; to: string; t: number; glow?: string; glowStrength?: number }> = ({
  from,
  to,
  t,
  glow = "rgba(255,255,255,1)",
  glowStrength = 0.06,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse 70% 60% at 50% 42%, ${glow.replace(/[\d.]+\)$/, `${glowStrength})`)} 0%, rgba(0,0,0,0) 70%), ${mixHex(from, to, t)}`,
    }}
  />
);

/** Broad shadow sweep used when the alabaster studio falls into obsidian. */
export const StudioLightTransition: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, from, to, "cinematicGlide");
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background: `linear-gradient(100deg, rgba(8,9,12,0.95) ${p * 140 - 60}%, rgba(8,9,12,0) ${p * 140 - 10}%)`,
      }}
    />
  );
};
