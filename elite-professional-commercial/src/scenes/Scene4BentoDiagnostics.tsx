import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BentoGrid, ANALYSIS } from "../interface/BentoGrid";
import { ScoreGauge } from "../interface/ScoreGauge";
import { RadarChart } from "../interface/RadarChart";
import { RecommendationCard } from "../interface/RecommendationCard";
import { CinematicHeadline } from "../typography/CinematicHeadline";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { StudioBackdrop } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { COPY } from "../utils/constants";
import { progress } from "../utils/animation";
import { FONT_UI } from "../utils/assetLoader";
import { useLayout } from "../utils/layout";

/**
 * SCENE 04 — INTELLIGENCE, BEAUTIFULLY SIMPLIFIED (00:15–00:22 · 420 frames)
 * Data points settle into an asymmetric bento of the five analysis dimensions,
 * each visualised in one design system; then a unified summary + care plan.
 */
export const Scene4BentoDiagnostics: React.FC = () => {
  const frame = useCurrentFrame();
  const { u, width, height, compact, pad } = useLayout();
  const recede = progress(frame, 298, 332, "cinematicGlide");
  const summaryIn = progress(frame, 312, 352, "luxurySettle");
  const gaugeP = progress(frame, 326, 384, "premiumReveal");
  const expand = progress(frame, 394, 420, "precisionExit");

  const headTop = compact ? pad * 1.4 : pad * 0.85;
  const gridTop = compact ? height * 0.27 : 330 * u;
  const summaryW = compact ? width - pad * 2 : 780 * u;
  const summaryX = pad;
  const summaryY = compact ? height * 0.25 : 320 * u;
  const gaugeSize = (compact ? 300 : 300) * u;
  const gaugeCx = summaryX + 36 * u + gaugeSize / 2;
  const gaugeCy = summaryY + 90 * u + gaugeSize / 2;
  const coverR = Math.hypot(Math.max(gaugeCx, width - gaugeCx), Math.max(gaugeCy, height - gaugeCy));

  return (
    <AbsoluteFill style={{ background: COLORS.alabaster }}>
      <StudioBackdrop from={COLORS.alabaster} to={COLORS.alabaster} t={0} glow="rgba(255,255,255,1)" glowStrength={0.9} />

      {/* Headline A */}
      <div style={{ position: "absolute", left: compact ? 0 : pad, right: compact ? 0 : undefined, top: headTop, display: "flex", justifyContent: compact ? "center" : "flex-start" }}>
        <CinematicHeadline lines={COPY.diagnostics.title} start={12} exit={290} stagger={6} size={compact ? 84 : 84} color={COLORS.ink} align={compact ? "center" : "left"} />
      </div>
      {/* Headline B */}
      <div style={{ position: "absolute", left: compact ? 0 : pad, right: compact ? 0 : undefined, top: headTop, display: "flex", justifyContent: compact ? "center" : "flex-start" }}>
        <CinematicHeadline lines={[COPY.diagnostics.insights, COPY.diagnostics.care]} start={318} stagger={7} size={compact ? 64 : 72} color={COLORS.ink} align={compact ? "center" : "left"} />
      </div>

      {/* Five-dimension bento */}
      <div style={{ position: "absolute", left: pad, right: pad, top: gridTop, bottom: compact ? pad * 1.2 : pad * 0.8, opacity: 1 - 0.75 * progress(frame, 320, 350) }}>
        <BentoGrid start={22} vizStart={118} recede={recede} style={{ width: "100%", height: "100%" }} />
      </div>

      {/* Summary + recommendation */}
      {frame >= 300 && (
        <>
          <div
            style={{
              position: "absolute",
              left: summaryX,
              top: summaryY,
              width: summaryW,
              padding: 36 * u,
              borderRadius: 34 * u,
              background: "rgba(255,255,255,0.94)",
              border: `${1 * u}px solid rgba(27,28,33,0.07)`,
              boxShadow: `0 ${34 * u}px ${90 * u}px rgba(40,30,20,0.14)`,
              opacity: summaryIn,
              translate: `0 ${(1 - summaryIn) * 50 * u}px`,
              scale: `${0.95 + 0.05 * summaryIn}`,
              fontFamily: FONT_UI,
              color: COLORS.ink,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div style={{ fontSize: 22 * u, fontWeight: 600, letterSpacing: "-0.01em" }}>Scalp Analysis Summary</div>
              <div style={{ fontSize: 14 * u, color: "rgba(27,28,33,0.45)" }}>Session 06</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 30 * u, marginTop: 24 * u }}>
              <ScoreGauge value={82} p={gaugeP} size={gaugeSize} u={u} label="Overall" />
              {!compact && (
                <RadarChart values={ANALYSIS.map((a) => a.value)} labels={["Oil", "Pores", "Sensitivity", "Loss", "Density"]} p={gaugeP} size={360 * u} u={u} />
              )}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: compact ? pad : summaryX + summaryW + 40 * u,
              top: compact ? summaryY + gaugeSize + 220 * u : summaryY + 40 * u,
              opacity: progress(frame, 336, 366),
              translate: `0 ${(1 - progress(frame, 336, 370, "luxurySettle")) * 40 * u}px`,
            }}
          >
            <RecommendationCard start={340} u={u} width={compact ? width - pad * 2 : width - pad * 2 - summaryW - 40 * u} />
          </div>
        </>
      )}

      {/* Match cut: the gauge's circle expands into the optical head of Scene 05 */}
      {expand > 0 && (
        <div
          style={{
            position: "absolute",
            left: gaugeCx - coverR,
            top: gaugeCy - coverR,
            width: coverR * 2,
            height: coverR * 2,
            borderRadius: "50%",
            background: COLORS.alabaster,
            scale: `${Math.max(0.001, expand)}`,
            boxShadow: `0 0 0 ${2 * u}px rgba(226,180,154,${0.6 * (1 - expand)})`,
          }}
        />
      )}
      <CinematicPostProcessing vignette={0.12} vignetteColor="120,100,80" grain={0.03} />
    </AbsoluteFill>
  );
};
