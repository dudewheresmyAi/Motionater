import { useCurrentFrame } from "remotion";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { useLayout } from "../utils/layout";

export const SpecificationPill: React.FC<{
  text: string;
  start: number;
  dark?: boolean;
  exit?: number;
}> = ({ text, start, dark = false, exit }) => {
  const frame = useCurrentFrame();
  const { u } = useLayout();
  const p = progress(frame, start, start + 26, "luxurySettle");
  const out = exit !== undefined ? progress(frame, exit, exit + 18, "precisionExit") : 0;
  return (
    <div
      style={{
        fontFamily: FONT_UI,
        fontSize: 24 * u,
        fontWeight: 500,
        letterSpacing: "-0.005em",
        color: dark ? "#F5F5F7" : "#1B1C21",
        padding: `${14 * u}px ${28 * u}px`,
        borderRadius: 999,
        border: `${1 * u}px solid ${dark ? "rgba(255,255,255,0.18)" : "rgba(27,28,33,0.12)"}`,
        background: dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.72)",
        boxShadow: dark ? "none" : `0 ${8 * u}px ${30 * u}px rgba(30,25,20,0.08)`,
        backdropFilter: "blur(12px)",
        opacity: p * (1 - out),
        translate: `0 ${(1 - p) * 18 * u}px`,
        scale: `${0.96 + 0.04 * p}`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};
