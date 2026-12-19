import { useId } from "react";
import { useCurrentFrame } from "remotion";
import { LOGO_SUB_PATHS, LOGO_TRANSFORM, LOGO_VIEWBOX, LOGO_WORD_BOTTOM, LOGO_WORD_PATHS } from "../branding/eliteLogo";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { useLayout } from "../utils/layout";
import { COPY } from "../utils/constants";

/**
 * The supplied ELiTE professional logo (vector-traced from
 * public/branding/elite-logo-source.png) filled with brushed rose gold.
 * `sheen` 0..1 moves a specular highlight through the letters.
 */
export const EliteWordmark: React.FC<{ size: number; sheen?: number; showSub?: boolean }> = ({
  size,
  sheen = -1,
  showSub = true,
}) => {
  const id = useId().replace(/:/g, "");
  const [vx, vy, vw, vhFull] = LOGO_VIEWBOX;
  const vh = showSub ? vhFull : LOGO_WORD_BOTTOM - vy + 4;
  // `size` = height of the ELiTE letters (cap height), matching the old API.
  const scale = size / (LOGO_WORD_BOTTOM - vy);
  const p = -0.3 + sheen * 1.6;
  return (
    <svg width={vw * scale} height={vh * scale} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={`rg${id}`} x1="0" y1={vy} x2="0" y2={vy + vhFull} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F7DDC9" />
          <stop offset="0.38" stopColor="#E2B49A" />
          <stop offset="0.66" stopColor="#C38A6E" />
          <stop offset="1" stopColor="#E9C2A8" />
        </linearGradient>
        <linearGradient id={`sh${id}`} x1="0" y1="0" x2="1" y2="0.25">
          <stop offset={p - 0.1} stopColor="#FFF7EE" stopOpacity="0" />
          <stop offset={p} stopColor="#FFF7EE" stopOpacity="0.95" />
          <stop offset={p + 0.1} stopColor="#FFF7EE" stopOpacity="0" />
        </linearGradient>
        <mask id={`m${id}`} maskUnits="userSpaceOnUse" x={vx} y={vy} width={vw} height={vhFull}>
          <g transform={LOGO_TRANSFORM} fill="#fff">
            {LOGO_WORD_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
            {showSub && LOGO_SUB_PATHS.map((d, i) => <path key={`s${i}`} d={d} />)}
          </g>
        </mask>
      </defs>
      <g mask={`url(#m${id})`}>
        <rect x={vx} y={vy} width={vw} height={vhFull} fill={`url(#rg${id})`} />
        {sheen >= 0 && <rect x={vx} y={vy} width={vw} height={vhFull} fill={`url(#sh${id})`} />}
      </g>
    </svg>
  );
};

/** Final three-stage lockup: identity → designation → campaign statement. */
export const BrandLockup: React.FC<{ start: number; align?: "left" | "center" }> = ({ start, align = "left" }) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const a = progress(frame, start, start + 40, "premiumReveal");
  const b = progress(frame, start + 26, start + 60, "premiumReveal");
  const c = progress(frame, start + 52, start + 90, "premiumReveal");
  const sheen = progress(frame, start + 20, start + 100, "cinematicGlide");
  return (
    <div style={{ textAlign: align, display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start" }}>
      <div
        style={{
          opacity: a,
          translate: `0 ${(1 - a) * 18 * u}px`,
          filter: `blur(${(1 - a) * 8 * u}px)`,
        }}
      >
        <EliteWordmark size={132 * u} sheen={sheen} />
      </div>
      <div
        style={{
          marginTop: 30 * u,
          fontFamily: FONT_UI,
          fontWeight: 500,
          fontSize: 26 * u,
          letterSpacing: "0.03em",
          color: "rgba(245,245,247,0.78)",
          opacity: b,
          translate: `0 ${(1 - b) * 12 * u}px`,
          whiteSpace: "nowrap",
        }}
      >
        {COPY.product}
      </div>
      <div
        style={{
          marginTop: 22 * u,
          width: 64 * u * b,
          height: Math.max(1, 1.5 * u),
          background: "linear-gradient(90deg, #E2B49A, rgba(226,180,154,0))",
          opacity: b,
        }}
      />
      <div
        style={{
          marginTop: 26 * u,
          fontFamily: FONT_UI,
          fontWeight: 600,
          fontSize: 54 * u,
          letterSpacing: "-0.035em",
          color: "#FFFFFF",
          opacity: c,
          translate: `0 ${(1 - c) * 16 * u}px`,
          filter: `blur(${(1 - c) * 6 * u}px)`,
          whiteSpace: "nowrap",
        }}
      >
        {COPY.close}
      </div>
    </div>
  );
};
