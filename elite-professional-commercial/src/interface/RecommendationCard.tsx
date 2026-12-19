import { useCurrentFrame } from "remotion";
import { FONT_UI } from "../utils/assetLoader";
import { progress } from "../utils/animation";
import { COPY } from "../utils/constants";

const ROWS = [
  { k: "Areas of Attention", v: "Oil balance · Follicle clarity" },
  { k: "Recommended Care Routine", v: "Clarifying cleanse 2× weekly · Lightweight scalp serum" },
  { k: "Analysis History", v: "6 sessions · Re-scan in 4 weeks" },
];

/** Actionable, non-diagnostic recommendation panel (demonstration content). */
export const RecommendationCard: React.FC<{ start: number; u: number; width: number }> = ({ start, u, width }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width,
        padding: 36 * u,
        borderRadius: 30 * u,
        background: "rgba(255,255,255,0.78)",
        border: `${1 * u}px solid rgba(27,28,33,0.07)`,
        boxShadow: `0 ${24 * u}px ${70 * u}px rgba(40,30,20,0.10)`,
        fontFamily: FONT_UI,
        color: "#1B1C21",
      }}
    >
      <div style={{ fontSize: 15 * u, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#B9826A" }}>
        Recommendation
      </div>
      {ROWS.map((r, i) => {
        const p = progress(frame, start + 10 + i * 8, start + 40 + i * 8, "premiumReveal");
        return (
          <div
            key={r.k}
            style={{
              marginTop: (i === 0 ? 22 : 18) * u,
              paddingTop: i === 0 ? 0 : 18 * u,
              borderTop: i === 0 ? "none" : `${1 * u}px solid rgba(27,28,33,0.07)`,
              opacity: p,
              translate: `0 ${(1 - p) * 10 * u}px`,
            }}
          >
            <div style={{ fontSize: 15 * u, fontWeight: 500, color: "rgba(27,28,33,0.5)" }}>{r.k}</div>
            <div style={{ fontSize: 21 * u, fontWeight: 500, letterSpacing: "-0.01em", marginTop: 6 * u }}>{r.v}</div>
          </div>
        );
      })}
      <div style={{ marginTop: 22 * u, fontSize: 12 * u, color: "rgba(27,28,33,0.4)" }}>{COPY.disclaimer.data}</div>
    </div>
  );
};
