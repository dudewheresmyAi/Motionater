import { useMemo } from "react";
import { seededRandom } from "../utils/seededRandom";

/**
 * ILLUSTRATIVE microscopic scalp imagery (procedural, not product-captured).
 * Replace with approved scans (scans/white-light-scan.webp, scans/uv-light-scan.webp)
 * in production mode. White-light and UV renders share the same seed, so the
 * comparison divider reveals the same field of view in both spectra.
 */
export const SCALP_VIEW = { w: 1600, h: 1000 } as const;

export type FollicleSite = {
  x: number;
  y: number;
  hairs: Array<{ angle: number; length: number; width: number; bend: number }>;
  pore: number;
  sebum: number;
};

export const getFollicleSites = (seed = 42): FollicleSite[] => {
  const rnd = seededRandom(seed);
  const sites: FollicleSite[] = [];
  let guard = 0;
  while (sites.length < 46 && guard < 4000) {
    guard++;
    const x = -60 + rnd() * (SCALP_VIEW.w + 120);
    const y = -60 + rnd() * (SCALP_VIEW.h + 120);
    if (sites.some((s) => Math.hypot(s.x - x, s.y - y) < 150)) continue;
    const n = rnd() < 0.18 ? 1 : rnd() < 0.7 ? 2 : 3;
    const base = -0.55 + (rnd() - 0.5) * 0.5;
    sites.push({
      x,
      y,
      pore: 16 + rnd() * 12,
      sebum: rnd() < 0.32 ? 0.4 + rnd() * 0.6 : 0,
      hairs: Array.from({ length: n }, () => ({
        angle: base + (rnd() - 0.5) * 0.35,
        length: 260 + rnd() * 420,
        width: 10 + rnd() * 7,
        bend: (rnd() - 0.5) * 120,
      })),
    });
  }
  return sites;
};

const hairPath = (s: FollicleSite, h: FollicleSite["hairs"][number]) => {
  const dx = Math.cos(h.angle) * h.length;
  const dy = Math.sin(h.angle) * h.length;
  const nx = -Math.sin(h.angle) * h.bend;
  const ny = Math.cos(h.angle) * h.bend;
  return `M ${s.x} ${s.y} Q ${s.x + dx * 0.5 + nx} ${s.y + dy * 0.5 + ny} ${s.x + dx} ${s.y + dy}`;
};

export const ScalpImage: React.FC<{ mode: "white" | "uv"; seed?: number; style?: React.CSSProperties }> = ({
  mode,
  seed = 42,
  style,
}) => {
  const sites = useMemo(() => getFollicleSites(seed), [seed]);
  const uv = mode === "uv";
  const id = `${mode}-${seed}`;
  return (
    <svg
      viewBox={`0 0 ${SCALP_VIEW.w} ${SCALP_VIEW.h}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: "100%", height: "100%", display: "block", ...style }}
    >
      <defs>
        <filter id={`skin-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves={3} seed={seed} result="low" />
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={2} seed={seed + 3} result="fine" />
          <feColorMatrix
            in="low"
            type="matrix"
            values={
              uv
                ? "0 0 0 0 0.16  0 0 0 0 0.07  0 0 0 0 0.30  0.55 0 0 0 0"
                : "0 0 0 0 0.80  0 0 0 0 0.52  0 0 0 0 0.44  0.65 0 0 0 0"
            }
            result="mottle"
          />
          <feColorMatrix
            in="fine"
            type="matrix"
            values={
              uv
                ? "0 0 0 0 0.45  0 0 0 0 0.30  0 0 0 0 0.75  0 0 0.35 0 0"
                : "0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.88  0 0 0.28 0 0"
            }
            result="pores"
          />
          <feMerge>
            <feMergeNode in="mottle" />
            <feMergeNode in="pores" />
          </feMerge>
        </filter>
        <radialGradient id={`pore-${id}`}>
          <stop offset="0%" stopColor={uv ? "#05030a" : "#6d4234"} stopOpacity={0.95} />
          <stop offset="60%" stopColor={uv ? "#120a22" : "#a8705c"} stopOpacity={0.55} />
          <stop offset="100%" stopColor={uv ? "#1c0f33" : "#d9a891"} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`sebum-${id}`}>
          <stop offset="0%" stopColor={uv ? "#FFB37A" : "#FFF3CF"} stopOpacity={uv ? 0.95 : 0.85} />
          <stop offset="55%" stopColor={uv ? "#F87171" : "#F1D79A"} stopOpacity={uv ? 0.45 : 0.4} />
          <stop offset="100%" stopColor={uv ? "#F87171" : "#E8C27E"} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`vig-${id}`} cx="50%" cy="50%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={uv ? 0.7 : 0.38} />
        </radialGradient>
        <filter id={`soft-${id}`}>
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <rect width="100%" height="100%" fill={uv ? "#140a24" : "#e6b9a3"} />
      <rect width="100%" height="100%" filter={`url(#skin-${id})`} />
      {/* Follicle openings */}
      {sites.map((s, i) => (
        <ellipse key={`p${i}`} cx={s.x} cy={s.y} rx={s.pore * 1.6} ry={s.pore * 1.25} fill={`url(#pore-${id})`} />
      ))}
      {/* Sebum deposits */}
      {sites.map((s, i) =>
        s.sebum > 0 ? (
          <ellipse
            key={`s${i}`}
            cx={s.x + 4}
            cy={s.y + 2}
            rx={s.pore * (2.2 + s.sebum)}
            ry={s.pore * (1.7 + s.sebum * 0.8)}
            fill={`url(#sebum-${id})`}
            opacity={uv ? 0.55 + s.sebum * 0.45 : 0.45 + s.sebum * 0.35}
          />
        ) : null,
      )}
      {/* Hair shafts: cortex + cuticle highlight */}
      <g filter={`url(#soft-${id})`}>
        {sites.map((s, i) =>
          s.hairs.map((h, j) => (
            <g key={`h${i}-${j}`}>
              <path d={hairPath(s, h)} stroke={uv ? "#0b0614" : "#2a1a14"} strokeWidth={h.width} strokeLinecap="round" fill="none" />
              <path
                d={hairPath(s, h)}
                stroke={uv ? "#9b74e8" : "#7a5644"}
                strokeWidth={h.width * 0.22}
                strokeLinecap="round"
                fill="none"
                opacity={uv ? 0.55 : 0.7}
                transform={`translate(${-h.width * 0.18} ${-h.width * 0.18})`}
              />
            </g>
          )),
        )}
      </g>
      {/* Specular glints on sebum (white light only) */}
      {!uv &&
        sites.map((s, i) =>
          s.sebum > 0.6 ? <circle key={`g${i}`} cx={s.x - 6} cy={s.y - 5} r={3.5} fill="#fff" opacity={0.8} /> : null,
        )}
      <rect width="100%" height="100%" fill={`url(#vig-${id})`} />
    </svg>
  );
};
