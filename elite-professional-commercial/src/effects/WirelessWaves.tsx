import { interpolate, useCurrentFrame } from "remotion";
import { curve } from "../utils/easing";

/** Two/three delicate cyan transmission arcs propagating from a screen point. */
export const WirelessWaves: React.FC<{
  x: number;
  y: number;
  start: number;
  u: number;
  count?: number;
  angle?: number;
  spread?: number;
}> = ({ x, y, start, u, count = 3, angle = -20, spread = 64 }) => {
  const frame = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}>
      {Array.from({ length: count }, (_, i) => {
        const s = start + i * 12;
        const t = interpolate(frame, [s, s + 54], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: curve("premiumReveal"),
        });
        if (frame < s) return null;
        const r = (30 + t * 260) * u;
        const op = Math.sin(Math.PI * Math.min(1, t * 1.05)) * 0.9;
        const a0 = ((angle - spread / 2) * Math.PI) / 180;
        const a1 = ((angle + spread / 2) * Math.PI) / 180;
        const p0 = [x + Math.cos(a0) * r, y + Math.sin(a0) * r];
        const p1 = [x + Math.cos(a1) * r, y + Math.sin(a1) * r];
        return (
          <path
            key={i}
            d={`M ${p0[0]} ${p0[1]} A ${r} ${r} 0 0 1 ${p1[0]} ${p1[1]}`}
            stroke="#38BDF8"
            strokeWidth={1.6 * u}
            strokeLinecap="round"
            fill="none"
            opacity={op}
            style={{ filter: `drop-shadow(0 0 ${6 * u}px rgba(56,189,248,0.6))` }}
          />
        );
      })}
    </svg>
  );
};
