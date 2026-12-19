import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ProductStage, ContactShadow } from "../product/ProductStage";
import { EliteAnalyzer } from "../product/EliteAnalyzer";
import { AcrylicStand, STAND_REST } from "../product/AcrylicStand";
import { ObsidianStudio } from "../lighting/ObsidianStudio";
import { evaluateShots } from "../utils/timeline";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { StudioBackdrop } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { useFontsReady } from "../utils/assetLoader";
import { LENS } from "../camera/LensPresets";

/**
 * Website hero loop: a seamless turntable on the acrylic stand. One full
 * revolution and one full reflection-card cycle per loop → frame N ≡ frame 0.
 */
export const HeroLoop: React.FC = () => {
  const ready = useFontsReady();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames;
  const state = evaluateShots(
    [{ name: "loop", from: 0, to: 1, position: [[0, 1.6, 12.2], [0, 1.6, 12.2]], target: [[0, 0.55, 0], [0, 0.55, 0]], lens: [LENS.portrait85, LENS.portrait85] }],
    0,
  );
  if (!ready) return null;
  const spin = t * Math.PI * 2;
  return (
    <AbsoluteFill style={{ background: COLORS.obsidian }}>
      <StudioBackdrop from={COLORS.obsidian} to={COLORS.graphite} t={0.3} glow="rgba(244,216,195,1)" glowStrength={0.05} />
      <ProductStage camera={state} exposure={1.05}>
        <ObsidianStudio keyLight={0.85} rim={1.1} warm={1} card={Math.sin(spin)} cardIntensity={0.35 + 0.25 * Math.cos(spin)} />
        <group position={[0, -0.95, 0]} rotation={[0, spin, 0]}>
          <AcrylicStand />
          <EliteAnalyzer position={STAND_REST.position} rotation={STAND_REST.rotation} />
        </group>
        <ContactShadow position={[0, -0.948, 0.15]} scale={[2.4, 2.4]} opacity={0.5} />
      </ProductStage>
      <CinematicPostProcessing vignette={0.6} grain={0.04} />
    </AbsoluteFill>
  );
};
