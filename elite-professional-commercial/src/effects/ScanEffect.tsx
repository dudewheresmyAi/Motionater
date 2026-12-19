import { interpolate, useCurrentFrame } from "remotion";
import { curve } from "../utils/easing";

/** Refined scanning line with a short luminous trail, traversing a box. */
export const ScanEffect: React.FC<{ from: number; to: number; color?: string; u: number }> = ({
  from,
  to,
  color = "255,255,255",
  u,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to + 10) return null;
  const t = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: curve("softTransition"),
  });
  const fade = interpolate(frame, [from, from + 8, to - 4, to + 10], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: fade, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${t * 100}%`,
          height: 120 * u,
          translate: `0 ${-120 * u}px`,
          background: `linear-gradient(180deg, rgba(${color},0) 0%, rgba(${color},0.10) 85%, rgba(${color},0.0) 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${t * 100}%`,
          height: Math.max(1, 1.5 * u),
          background: `rgba(${color},0.85)`,
          boxShadow: `0 0 ${14 * u}px rgba(${color},0.6)`,
        }}
      />
    </div>
  );
};
