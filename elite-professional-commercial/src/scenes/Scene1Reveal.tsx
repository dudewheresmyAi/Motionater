import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ProductStage } from "../product/ProductStage";
import { EliteAnalyzer } from "../product/EliteAnalyzer";
import { ObsidianStudio } from "../lighting/ObsidianStudio";
import { sweepAt } from "../lighting/SpecularSweep";
import { useCameraRig } from "../camera/CameraRig";
import { SCENE1_POSE, SCENE1_SHOTS } from "../camera/CameraPaths";
import { rackFocusBlur } from "../camera/FocusController";
import { CinematicHeadline } from "../typography/CinematicHeadline";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { StudioBackdrop } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { COPY } from "../utils/constants";
import { progress, ramp } from "../utils/animation";
import { useLayout } from "../utils/layout";
import type { SceneProps } from "./types";

/**
 * SCENE 01 — THE ART OF PRECISION (00:00–00:04 · 240 frames)
 * Darkness → a razor reflection on the optical bezel → macro signature
 * (button → rack focus → ELiTE professional) → three-quarter silhouette.
 */
export const Scene1Reveal: React.FC<SceneProps> = ({ assetMode }) => {
  const frame = useCurrentFrame();
  const { u, compact, pad } = useLayout();
  const { state } = useCameraRig(SCENE1_SHOTS);

  // Travelling reflections (env card + on-surface band), one per shot.
  const sA = sweepAt(frame, 6, 70, { range: [-1.2, 2.2], intensity: 1.2, dir: [0.55, 1, -0.2], width: 0.035 });
  const sB = sweepAt(frame, 104, 156, { range: [0.05, 0.7], intensity: 1.0, dir: [0.15, 1, 0], width: 0.03 });
  const sC = sweepAt(frame, 196, 240, { range: [-1.6, 1.5], intensity: 0.8, dir: [0, 1, 0], width: 0.05 });
  const active = frame < 72 ? sA : frame < 162 ? sB : sC;

  // Light builds from near-black: silhouette first, then form.
  const key = frame < 72 ? ramp(frame, [0, 70], [0.02, 0.12], "softTransition") : frame < 162 ? 0.45 : ramp(frame, [162, 220], [0.45, 1.05]);
  const rim = frame < 72 ? ramp(frame, [10, 60], [0.15, 0.6], "softTransition") : 0.9;
  const fadeIn = progress(frame, 0, 40, "softTransition");
  const blur = rackFocusBlur(frame, [{ from: 96, to: 150, peakBlur: 7 }]);

  return (
    <AbsoluteFill style={{ background: COLORS.obsidian }}>
      <StudioBackdrop from={COLORS.obsidian} to={COLORS.graphite} t={0.25} glowStrength={0.035} />
      <AbsoluteFill style={{ opacity: fadeIn, filter: blur > 0.05 ? `blur(${blur * u}px)` : undefined }}>
        <ProductStage camera={state} exposure={1.05}>
          <ObsidianStudio keyLight={key} rim={rim} warm={0.7} card={active.card} cardIntensity={active.cardIntensity} envIntensity={0.9} />
          <EliteAnalyzer {...SCENE1_POSE} sweep={active.band} assetMode={assetMode} />
        </ProductStage>
      </AbsoluteFill>

      {/* Shot 01C copy: "Precision. Magnified." */}
      <AbsoluteFill
        style={{
          padding: pad,
          justifyContent: compact ? "flex-start" : "center",
          alignItems: compact ? "center" : "flex-start",
          paddingTop: compact ? pad * 1.6 : pad,
        }}
      >
        <CinematicHeadline
          lines={COPY.open}
          start={176}
          stagger={6}
          size={compact ? 104 : 118}
          align={compact ? "center" : "left"}
          style={{ marginLeft: compact ? 0 : 40 * u }}
        />
      </AbsoluteFill>
      <CinematicPostProcessing vignette={0.6} grain={0.05} dust={frame < 162 ? 0.55 : 0.3} />
    </AbsoluteFill>
  );
};
