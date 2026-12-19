import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ProductStage, ContactShadow } from "../product/ProductStage";
import { EliteAnalyzer } from "../product/EliteAnalyzer";
import { AcrylicStand } from "../product/AcrylicStand";
import { ObsidianStudio } from "../lighting/ObsidianStudio";
import { sweepAt } from "../lighting/SpecularSweep";
import { useCameraRig } from "../camera/CameraRig";
import { onStand, SCENE6_SHOTS, STAND_POS } from "../camera/CameraPaths";
import { BrandLockup } from "../typography/BrandLockup";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { StudioBackdrop } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { useLayout } from "../utils/layout";
import type { SceneProps } from "./types";

/**
 * SCENE 06 — THE DEFINITIVE HERO (00:27–00:30 · 180 frames)
 * 35° three-quarter hero on acrylic, champagne rim, a single reflection across
 * the handle mark, then the three-stage brand lockup. Hold. No CTA.
 */
export const Scene6HeroLockup: React.FC<SceneProps> = ({ assetMode }) => {
  const frame = useCurrentFrame();
  const { compact, pad } = useLayout();
  const { state } = useCameraRig(SCENE6_SHOTS);
  const sweep = sweepAt(frame, 14, 84, { range: [-1.2, 1.5], intensity: 1.0, dir: [0.6, 1, 0], width: 0.05 });
  const pose = onStand(STAND_POS);
  return (
    <AbsoluteFill style={{ background: COLORS.obsidian }}>
      <StudioBackdrop from={COLORS.obsidian} to={COLORS.graphite} t={0.3} glow="rgba(244,216,195,1)" glowStrength={0.05} />
      <ProductStage camera={state} exposure={1.06}>
        <ObsidianStudio keyLight={0.85} rim={1.1} warm={1} card={sweep.card} cardIntensity={0.25 + sweep.cardIntensity} envIntensity={1} />
        <AcrylicStand position={STAND_POS} />
        <EliteAnalyzer {...pose} sweep={sweep.band} assetMode={assetMode} />
        <ContactShadow position={[STAND_POS[0], STAND_POS[1] + 0.002, STAND_POS[2] + 0.15]} scale={[2.4, 1.9]} opacity={0.55} />
      </ProductStage>
      <AbsoluteFill
        style={{
          justifyContent: compact ? "flex-end" : "center",
          alignItems: compact ? "center" : "flex-end",
          padding: pad,
          paddingBottom: compact ? pad * 1.3 : pad,
          paddingRight: compact ? pad : pad * 1.5,
        }}
      >
        <BrandLockup start={44} align={compact ? "center" : "left"} />
      </AbsoluteFill>
      <CinematicPostProcessing vignette={0.6} grain={0.045} />
    </AbsoluteFill>
  );
};
