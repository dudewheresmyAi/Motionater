import { useCurrentFrame } from "remotion";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { useLayout } from "../utils/layout";

/** Value + descriptor pair, styled like industrial-design documentation. */
export const TechnicalLabel: React.FC<{
  value: string;
  label: string;
  start: number;
  exit?: number;
  align?: "left" | "right" | "center";
  color?: string;
  accent?: string;
  size?: number;
}> = ({ value, label, start, exit, align = "left", color = "#FFFFFF", accent = "rgba(255,255,255,0.6)", size = 64 }) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const p = progress(frame, start, start + 24, "premiumReveal");
  const q = progress(frame, start + 5, start + 30, "premiumReveal");
  const out = exit !== undefined ? progress(frame, exit, exit + 16, "precisionExit") : 0;
  return (
    <div style={{ fontFamily: FONT_UI, textAlign: align, opacity: 1 - out, whiteSpace: "nowrap" }}>
      <div
        style={{
          fontSize: size * u,
          fontWeight: 600,
          letterSpacing: "-0.035em",
          lineHeight: 1,
          color,
          opacity: p,
          translate: `0 ${(1 - p) * 14 * u}px`,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </div>
      <div
        style={{
          marginTop: 10 * u,
          fontSize: Math.max(20, size * 0.36) * u,
          fontWeight: 500,
          letterSpacing: "0.02em",
          color: accent,
          opacity: q,
          translate: `0 ${(1 - q) * 10 * u}px`,
        }}
      >
        {label}
      </div>
    </div>
  );
};
