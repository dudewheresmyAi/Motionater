import { useCurrentFrame } from "remotion";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";

export type Marker = { x: number; y: number; r: number; label: string };

/** Precise coral rings marking areas of interest, resolving one at a time. */
export const AnalysisMarkers: React.FC<{
  markers: Marker[];
  start: number;
  stagger?: number;
  u: number;
  exit?: number;
}> = ({ markers, start, stagger = 14, u, exit }) => {
  const frame = useCurrentFrame();
  const out = exit !== undefined ? progress(frame, exit, exit + 18, "precisionExit") : 0;
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", opacity: 1 - out }}>
      {markers.map((m, i) => {
        const s = start + i * stagger;
        const p = progress(frame, s, s + 24, "premiumReveal");
        const t = progress(frame, s + 10, s + 32, "premiumReveal");
        if (p <= 0) return null;
        const c = 2 * Math.PI * m.r;
        return (
          <g key={i}>
            <circle
              cx={m.x}
              cy={m.y}
              r={m.r * (1.15 - 0.15 * p)}
              fill="none"
              stroke="#F87171"
              strokeWidth={2.6 * u}
              strokeDasharray={c}
              strokeDashoffset={c * (1 - p)}
              opacity={0.95}
            />
            <circle cx={m.x} cy={m.y} r={m.r * 1.5} fill="none" stroke="#F87171" strokeWidth={1.2 * u} opacity={0.4 * p} />
            <circle cx={m.x} cy={m.y} r={2.5 * u} fill="#F87171" opacity={p} />
            <line
              x1={m.x + m.r * 0.72}
              y1={m.y - m.r * 0.72}
              x2={m.x + m.r * 0.72 + 40 * u * t}
              y2={m.y - m.r * 0.72 - 40 * u * t}
              stroke="#F87171"
              strokeWidth={1 * u}
              opacity={t}
            />
            <text
              x={m.x + m.r * 0.72 + 48 * u}
              y={m.y - m.r * 0.72 - 44 * u}
              fill="#FFFFFF"
              fontFamily={FONT_UI}
              fontSize={19 * u}
              fontWeight={500}
              letterSpacing="0.02em"
              opacity={t}
              style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,0.35)", strokeWidth: 3 * u }}
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
