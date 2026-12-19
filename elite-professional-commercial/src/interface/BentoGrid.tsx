import { useCurrentFrame } from "remotion";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { hash01 } from "../utils/seededRandom";
import { useLayout } from "../utils/layout";

/**
 * Five-point scalp analysis (manufacturer feature names preserved).
 * All values are DEMONSTRATION DATA — replace with approved sample output.
 */
export const ANALYSIS = [
  { key: "oil", title: "Oil Control", metric: "62", unit: "%", status: "Balanced", value: 0.62 },
  { key: "pore", title: "Pore Clogging", metric: "18", unit: "%", status: "Low", value: 0.82 },
  { key: "allergy", title: "Scalp Allergy", metric: "Mild", unit: "", status: "Sensitivity indicator", value: 0.7 },
  { key: "loss", title: "Hair Loss", metric: "Stable", unit: "", status: "6-session trend", value: 0.76 },
  { key: "density", title: "Hair Density", metric: "142", unit: "/cm²", status: "Within typical range", value: 0.8 },
] as const;

type Kind = (typeof ANALYSIS)[number]["key"];

const INK = "#1B1C21";
const ROSE = "#D49A7E";

const Viz: React.FC<{ kind: Kind; p: number; w: number; h: number; u: number }> = ({ kind, p, w, h, u }) => {
  if (kind === "oil") {
    // Graduated radial measurement.
    const size = Math.min(w, h);
    const r = size * 0.42;
    const cx = w / 2;
    const cy = h * 0.55;
    const a0 = Math.PI * 0.8;
    const sweep = Math.PI * 1.4;
    const ticks = 41;
    return (
      <svg width={w} height={h}>
        {Array.from({ length: ticks }, (_, i) => {
          const k = i / (ticks - 1);
          const a = a0 + sweep * k;
          const on = k <= 0.62 * p;
          const len = (i % 5 === 0 ? 18 : 10) * u;
          return (
            <line key={i} x1={cx + Math.cos(a) * r} y1={cy + Math.sin(a) * r} x2={cx + Math.cos(a) * (r - len)} y2={cy + Math.sin(a) * (r - len)}
              stroke={on ? ROSE : "rgba(27,28,33,0.14)"} strokeWidth={(i % 5 === 0 ? 2 : 1.4) * u} strokeLinecap="round" />
          );
        })}
        {(() => {
          const a = a0 + sweep * 0.62 * p;
          return <circle cx={cx + Math.cos(a) * (r + 10 * u)} cy={cy + Math.sin(a) * (r + 10 * u)} r={4 * u} fill={INK} opacity={p} />;
        })()}
      </svg>
    );
  }
  if (kind === "pore") {
    // Magnified follicle field: a few follicles flagged.
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.44;
    return (
      <svg width={w} height={h}>
        <defs>
          <clipPath id="pore-clip"><circle cx={cx} cy={cy} r={R} /></clipPath>
          <radialGradient id="pore-bg"><stop offset="0%" stopColor="#F2D6C8" /><stop offset="100%" stopColor="#E7C0AD" /></radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={R} fill="url(#pore-bg)" />
        <g clipPath="url(#pore-clip)">
          {Array.from({ length: 26 }, (_, i) => {
            const x = cx + (hash01(i, 3) - 0.5) * 2 * R;
            const y = cy + (hash01(i, 5) - 0.5) * 2 * R;
            const flagged = i % 6 === 0;
            const s = progress(p * 60, i * 1.6, i * 1.6 + 14, "premiumReveal");
            return (
              <g key={i} opacity={s}>
                <circle cx={x} cy={y} r={6 * u} fill="#9b6553" opacity={0.6} />
                {flagged && <circle cx={x} cy={y} r={13 * u} fill="none" stroke="#F87171" strokeWidth={1.6 * u} />}
              </g>
            );
          })}
        </g>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(27,28,33,0.12)" strokeWidth={1 * u} />
      </svg>
    );
  }
  if (kind === "allergy") {
    const segs = 5;
    const gap = 8 * u;
    const sw = (w - gap * (segs - 1)) / segs;
    return (
      <svg width={w} height={h}>
        {Array.from({ length: segs }, (_, i) => {
          const on = i < 2;
          const s = progress(p * 60, 6 + i * 5, 22 + i * 5, "premiumReveal");
          return (
            <rect key={i} x={i * (sw + gap)} y={h / 2 - 7 * u} width={sw} height={14 * u} rx={7 * u}
              fill={on ? ROSE : "rgba(27,28,33,0.08)"} opacity={0.3 + 0.7 * s} />
          );
        })}
        <text x={0} y={h / 2 + 40 * u} fontFamily={FONT_UI} fontSize={13 * u} fill="rgba(27,28,33,0.45)">Low</text>
        <text x={w} y={h / 2 + 40 * u} textAnchor="end" fontFamily={FONT_UI} fontSize={13 * u} fill="rgba(27,28,33,0.45)">High</text>
      </svg>
    );
  }
  if (kind === "loss") {
    const pts = [0.52, 0.5, 0.55, 0.53, 0.56, 0.55];
    const ref = [0.48, 0.47, 0.49, 0.48, 0.5, 0.49];
    const path = (arr: number[]) =>
      arr.map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (arr.length - 1)) * w} ${h - v * h * 0.9}`).join(" ");
    const L = w * 1.6;
    return (
      <svg width={w} height={h} style={{ overflow: "visible" }}>
        {[0.25, 0.5, 0.75].map((k) => (
          <line key={k} x1={0} x2={w} y1={h * k} y2={h * k} stroke="rgba(27,28,33,0.06)" strokeWidth={1 * u} />
        ))}
        <path d={path(ref)} fill="none" stroke="rgba(27,28,33,0.22)" strokeWidth={1.4 * u} strokeDasharray={`${4 * u} ${5 * u}`} />
        <path d={path(pts)} fill="none" stroke={ROSE} strokeWidth={2.4 * u} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        {pts.map((v, i) => (
          <circle key={i} cx={(i / (pts.length - 1)) * w} cy={h - v * h * 0.9} r={3.6 * u} fill={INK}
            opacity={p >= i / (pts.length - 1) ? 1 : 0} />
        ))}
      </svg>
    );
  }
  // density: precision distribution field
  const cols = 14;
  const rows = 7;
  const cw = w / cols;
  const ch = h / rows;
  return (
    <svg width={w} height={h}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const d = 0.45 + 0.55 * hash01(i, 11) * (0.7 + 0.3 * Math.sin(c * 0.5));
        const s = progress(p * 60, (c + r) * 1.1, (c + r) * 1.1 + 14, "premiumReveal");
        return (
          <circle key={i} cx={c * cw + cw / 2} cy={r * ch + ch / 2} r={Math.min(cw, ch) * 0.3 * d * s}
            fill={d > 0.85 ? ROSE : INK} opacity={0.18 + 0.6 * d} />
        );
      })}
    </svg>
  );
};

/** Asymmetric modular bento grid of the five analysis dimensions. */
export const BentoGrid: React.FC<{
  start: number;
  vizStart: number;
  recede: number;
  style?: React.CSSProperties;
}> = ({ start, vizStart, recede, style }) => {
  const frame = useCurrentFrame();
  const { u, compact } = useLayout();
  const areas = compact
    ? `"oil oil" "pore allergy" "loss density"`
    : `"oil pore allergy density" "oil loss loss density"`;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateAreas: areas,
        gridTemplateColumns: compact ? "1fr 1fr" : "1.25fr 1fr 1fr 1.1fr",
        gridTemplateRows: compact ? "1.1fr 1fr 1fr" : "1fr 1fr",
        gap: 22 * u,
        scale: `${1 - 0.06 * recede}`,
        opacity: 1 - 0.55 * recede,
        filter: recede > 0 ? `blur(${recede * 6 * u}px)` : undefined,
        ...style,
      }}
    >
      {ANALYSIS.map((a, i) => {
        const cs = start + i * 7;
        const p = progress(frame, cs, cs + 36, "luxurySettle");
        const vp = progress(frame, vizStart + i * 18, vizStart + i * 18 + 60, "premiumReveal");
        const count = Math.round(Number.parseFloat(a.metric) * vp);
        const metric = Number.isNaN(Number.parseFloat(a.metric)) ? a.metric : String(count);
        return (
          <div
            key={a.key}
            style={{
              gridArea: a.key,
              position: "relative",
              borderRadius: 30 * u,
              padding: 30 * u,
              background: "linear-gradient(160deg, rgba(255,255,255,0.92), rgba(255,255,255,0.66))",
              border: `${1 * u}px solid rgba(27,28,33,0.07)`,
              boxShadow: `0 ${18 * u}px ${50 * u}px rgba(40,30,20,0.08), inset 0 ${1 * u}px 0 rgba(255,255,255,0.9)`,
              opacity: p,
              translate: `0 ${(1 - p) * 40 * u}px`,
              scale: `${0.97 + 0.03 * p}`,
              display: "flex",
              flexDirection: "column",
              fontFamily: FONT_UI,
              color: INK,
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div style={{ fontSize: 24 * u, fontWeight: 600, letterSpacing: "-0.01em" }}>{a.title}</div>
              <div style={{ fontSize: 13 * u, fontWeight: 500, color: "rgba(27,28,33,0.4)", fontVariantNumeric: "tabular-nums" }}>
                0{i + 1}
              </div>
            </div>
            <div style={{ marginTop: 10 * u, display: "flex", alignItems: "baseline", gap: 6 * u }}>
              <span style={{ fontSize: 58 * u, fontWeight: 600, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
                {metric}
              </span>
              <span style={{ fontSize: 22 * u, fontWeight: 500, color: "rgba(27,28,33,0.5)" }}>{a.unit}</span>
            </div>
            <div style={{ marginTop: 6 * u, fontSize: 18 * u, color: "rgba(27,28,33,0.55)" }}>{a.status}</div>
            <VizSlot kind={a.key} p={vp} u={u} />
          </div>
        );
      })}
    </div>
  );
};

/** Viz fills remaining card space; size is derived from fixed proportions to stay deterministic. */
const VizSlot: React.FC<{ kind: Kind; p: number; u: number }> = ({ kind, p, u }) => {
  const { compact } = useLayout();
  const dims: Record<Kind, [number, number]> = compact
    ? { oil: [560, 200], pore: [220, 150], allergy: [260, 90], loss: [260, 120], density: [260, 120] }
    : { oil: [380, 330], pore: [250, 150], allergy: [250, 80], loss: [560, 130], density: [300, 360] };
  const [w, h] = dims[kind];
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center", marginTop: 14 * u }}>
      <Viz kind={kind} p={p} w={w * u} h={h * u} u={u} />
    </div>
  );
};
