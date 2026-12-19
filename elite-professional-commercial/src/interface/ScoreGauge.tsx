import { FONT_UI } from "../utils/assetLoader";

/** Precision circular gauge. `value` 0..100, `p` 0..1 draw progress. */
export const ScoreGauge: React.FC<{
  value: number;
  p: number;
  size: number;
  u: number;
  stroke?: string;
  label?: string;
  ticks?: boolean;
}> = ({ value, p, size, u, stroke = "#E2B49A", label, ticks = true }) => {
  const r = size / 2 - 14 * u;
  const c = 2 * Math.PI * r;
  const shown = value * p;
  const arc = 0.78; // 280° sweep
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ rotate: `${90 + (1 - arc) * 180}deg` }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(27,28,33,0.08)" strokeWidth={10 * u}
          strokeDasharray={`${c * arc} ${c}`} strokeLinecap="round" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={stroke} strokeWidth={10 * u}
          strokeDasharray={`${c * arc * (shown / 100)} ${c}`} strokeLinecap="round" />
        {ticks &&
          Array.from({ length: 29 }, (_, i) => {
            const a = (i / 28) * arc * Math.PI * 2;
            const r0 = r - 22 * u;
            const r1 = r - (i % 7 === 0 ? 34 : 28) * u;
            return (
              <line key={i} x1={size / 2 + Math.cos(a) * r0} y1={size / 2 + Math.sin(a) * r0}
                x2={size / 2 + Math.cos(a) * r1} y2={size / 2 + Math.sin(a) * r1}
                stroke="rgba(27,28,33,0.22)" strokeWidth={1.2 * u} opacity={i / 28 <= p ? 1 : 0.25} />
            );
          })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FONT_UI }}>
        <div style={{ fontSize: size * 0.27, fontWeight: 600, letterSpacing: "-0.04em", color: "#1B1C21", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
          {Math.round(shown)}
        </div>
        {label && <div style={{ marginTop: 8 * u, fontSize: size * 0.068, fontWeight: 500, color: "rgba(27,28,33,0.55)", letterSpacing: "0.02em" }}>{label}</div>}
      </div>
    </div>
  );
};
