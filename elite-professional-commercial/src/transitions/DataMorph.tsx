import { useCurrentFrame } from "remotion";
import { progress, lerp } from "../utils/animation";
import { hash01 } from "../utils/seededRandom";

/**
 * Analysis markers become data points: each point travels from its source
 * coordinate into a structured grid position, shrinking into a node.
 */
export const DataMorph: React.FC<{
  sources: Array<{ x: number; y: number }>;
  target: { x: number; y: number; w: number; h: number };
  from: number;
  to: number;
  u: number;
  color?: string;
}> = ({ sources, target, from, to, u, color = "#F87171" }) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const extra = 24;
  const pts = [
    ...sources,
    ...Array.from({ length: extra }, (_, i) => ({
      x: target.x + hash01(i, 21) * target.w * 1.6 - target.w * 0.3,
      y: target.y + hash01(i, 23) * target.h * 1.6 - target.h * 0.3,
    })),
  ];
  const cols = 6;
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}>
      {pts.map((s, i) => {
        const p = progress(frame, from + (i % 9) * 1.5, to, "cinematicGlide");
        const c = i % cols;
        const r = Math.floor(i / cols);
        const rows = Math.ceil(pts.length / cols);
        const tx = target.x + (c / (cols - 1)) * target.w;
        const ty = target.y + (r / Math.max(1, rows - 1)) * target.h;
        const fade = 1 - progress(frame, to - 10, to + 6, "precisionExit");
        return (
          <circle
            key={i}
            cx={lerp(s.x, tx, p)}
            cy={lerp(s.y, ty, p)}
            r={lerp(i < sources.length ? 5 : 2, 3, p) * u}
            fill={i < sources.length ? color : "#FFFFFF"}
            opacity={(i < sources.length ? 1 : p * 0.6) * fade}
          />
        );
      })}
    </svg>
  );
};
