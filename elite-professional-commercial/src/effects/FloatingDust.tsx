import { useCurrentFrame, useVideoConfig } from "remotion";
import { hash01 } from "../utils/seededRandom";

/** Sparse, nearly imperceptible motes drifting through the macro key light. */
export const FloatingDust: React.FC<{ count?: number; opacity?: number; seed?: number }> = ({
  count = 26,
  opacity = 0.5,
  seed = 7,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = Math.min(width, height) / 1080;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}>
      {Array.from({ length: count }, (_, i) => {
        const bx = hash01(i, seed) * width;
        const by = hash01(i + 100, seed) * height;
        const depth = 0.3 + hash01(i + 200, seed) * 0.7;
        const vx = (hash01(i + 300, seed) - 0.5) * 0.35 * depth;
        const vy = (-0.12 - hash01(i + 400, seed) * 0.2) * depth;
        const x = (((bx + vx * frame * s) % width) + width) % width;
        const y = (((by + vy * frame * s) % height) + height) % height;
        const r = (1 + depth * 2.2) * s;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / (40 + i * 3) + i));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r,
              height: r,
              borderRadius: "50%",
              background: "rgba(255,244,232,0.9)",
              filter: `blur(${(1 - depth) * 2.5 * s}px)`,
              opacity: tw * depth,
            }}
          />
        );
      })}
    </div>
  );
};
