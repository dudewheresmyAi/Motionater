import { useCurrentFrame } from "remotion";
import { progress } from "../utils/animation";
import { TechnicalLabel } from "../typography/TechnicalLabel";

export type Callout = {
  /** Screen-space anchor (projected from 3D each frame, so it stays locked to geometry). */
  anchor: { x: number; y: number };
  /** Screen-space label position. */
  label: { x: number; y: number };
  value: string;
  text: string;
  start: number;
  align?: "left" | "right";
};

/** Ultra-thin SVG leader lines + tracking dots + documentation-style labels. */
export const TechnicalCallouts: React.FC<{
  callouts: Callout[];
  u: number;
  exit?: number;
  color?: string;
  dark?: boolean;
}> = ({ callouts, u, exit, color = "rgba(255,255,255,0.75)", dark = true }) => {
  const frame = useCurrentFrame();
  const out = exit !== undefined ? progress(frame, exit, exit + 18, "precisionExit") : 0;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - out, pointerEvents: "none" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        {callouts.map((c, i) => {
          const dot = progress(frame, c.start, c.start + 12, "premiumReveal");
          const line = progress(frame, c.start + 4, c.start + 26, "premiumReveal");
          const elbowX = c.label.x + (c.align === "right" ? 24 * u : -24 * u);
          const elbowY = c.label.y + 28 * u;
          const p1 = { x: c.anchor.x, y: c.anchor.y };
          const len1 = Math.hypot(elbowX - p1.x, elbowY - p1.y);
          const len2 = Math.abs(c.label.x - elbowX) + 60 * u;
          const total = len1 + len2;
          const drawn = total * line;
          const endX = c.align === "right" ? elbowX - 60 * u : elbowX + 60 * u;
          return (
            <g key={i}>
              <circle cx={p1.x} cy={p1.y} r={4.2 * u * dot} fill={dark ? "#fff" : "#1B1C21"} />
              <circle cx={p1.x} cy={p1.y} r={11 * u * dot} fill="none" stroke={color} strokeWidth={1 * u} opacity={dot * 0.6} />
              <path
                d={`M ${p1.x} ${p1.y} L ${elbowX} ${elbowY} L ${endX} ${elbowY}`}
                fill="none"
                stroke={color}
                strokeWidth={1.1 * u}
                strokeDasharray={total}
                strokeDashoffset={total - drawn}
              />
            </g>
          );
        })}
      </svg>
      {callouts.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.align === "right" ? undefined : c.label.x,
            right: c.align === "right" ? `calc(100% - ${c.label.x}px)` : undefined,
            top: c.label.y - 60 * u,
          }}
        >
          <TechnicalLabel
            value={c.value}
            label={c.text}
            start={c.start + 14}
            align={c.align ?? "left"}
            color={dark ? "#FFFFFF" : "#1B1C21"}
            accent={dark ? "rgba(255,255,255,0.62)" : "rgba(27,28,33,0.55)"}
            size={66}
          />
        </div>
      ))}
    </div>
  );
};
