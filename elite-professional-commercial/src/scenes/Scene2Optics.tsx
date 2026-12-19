import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ProductStage } from "../product/ProductStage";
import { EliteAnalyzer } from "../product/EliteAnalyzer";
import { ObsidianStudio } from "../lighting/ObsidianStudio";
import { sweepAt } from "../lighting/SpecularSweep";
import { useCameraRig } from "../camera/CameraRig";
import { SCENE2_POSE, SCENE2_SHOTS, toWorld } from "../camera/CameraPaths";
import { projectToScreen } from "../camera/projection";
import { ANCHORS, LENS } from "../product/geometry";
import { TechnicalCallouts } from "../interface/TechnicalCallouts";
import { ScalpImage } from "../interface/ScalpImage";
import { CinematicHeadline, SupportLine } from "../typography/CinematicHeadline";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { OpticalBloom } from "../effects/OpticalBloom";
import { OpticalMatchCut } from "../transitions/OpticalMatchCut";
import { StudioBackdrop } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { COPY } from "../utils/constants";
import { progress, ramp, Vec3 } from "../utils/animation";
import { useLayout } from "../utils/layout";
import type { SceneProps } from "./types";

/** LED drive levels: six white in a circular progression, hold, then six UV. */
export const ledLevels = (frame: number) => {
  const white = Array.from({ length: 6 }, (_, i) => {
    const on = progress(frame, 196 + i * 4, 201 + i * 4, "opticalFocus");
    const off = progress(frame, 234, 252, "softTransition");
    return on * (1 - off);
  });
  const uv = Array.from({ length: 6 }, (_, i) => progress(frame, 238 + i * 4, 243 + i * 4, "opticalFocus"));
  return { white, uv };
};

/**
 * SCENE 02 — ENGINEERED TO SEE MORE (00:04–00:09 · 300 frames)
 * Orbit + exploded optical head → anchored spec callouts → dual-spectrum
 * LED activation → push through the glass into 50X imaging.
 */
export const Scene2Optics: React.FC<SceneProps> = ({ assetMode }) => {
  const frame = useCurrentFrame();
  const { u, width, height, compact, pad } = useLayout();
  const { state } = useCameraRig(SCENE2_SHOTS);

  const separation =
    frame < 180 ? ramp(frame, [28, 88], [0, 0.42], "luxurySettle") : ramp(frame, [180, 218], [0.42, 0], "cinematicGlide");
  const { white, uv } = ledLevels(frame);
  const sweep = sweepAt(frame, 0, 90, { range: [-0.6, 2], intensity: 0.9, dir: [1, 0.4, 0], width: 0.04 });

  // HUD anchors follow the detached optic along its real axis.
  const sep: Vec3 = [0, 0, -separation];
  const at = (p: Vec3, detached = true) =>
    projectToScreen(state, toWorld(detached ? [p[0] + sep[0], p[1] + sep[1], p[2] + sep[2]] : p, SCENE2_POSE), width, height);
  const glass = at(ANCHORS.lensGlass);
  const ring = at(ANCHORS.lensRing);
  const sensor = at(ANCHORS.sensor, false);
  const lensCenter = at([0, LENS.centerY, LENS.faceZ - 0.03]);
  const lensEdge = at([LENS.glassRadius, LENS.centerY, LENS.faceZ - 0.03]);
  const glassR = Math.hypot(lensEdge.x - lensCenter.x, lensEdge.y - lensCenter.y);

  const right = compact ? width - pad : width * 0.79;
  const left = compact ? pad : width * 0.2;
  const callouts = [
    { anchor: glass, label: { x: right, y: compact ? height * 0.2 : height * 0.3 }, value: COPY.optics.magnification.value, text: COPY.optics.magnification.label, start: 96, align: "right" as const },
    { anchor: ring, label: { x: right, y: compact ? height * 0.76 : height * 0.66 }, value: COPY.optics.focus.value, text: COPY.optics.focus.label, start: 108, align: "right" as const },
    { anchor: sensor, label: { x: left, y: compact ? height * 0.82 : height * 0.56 }, value: COPY.optics.sensor.value, text: COPY.optics.sensor.label, start: 120, align: "left" as const },
  ];

  const avgWhite = white.reduce((a, b) => a + b, 0) / 6;
  const avgUv = uv.reduce((a, b) => a + b, 0) / 6;
  const fadeIn = progress(frame, 0, 18, "softTransition");

  return (
    <AbsoluteFill style={{ background: COLORS.obsidian }}>
      <StudioBackdrop from={COLORS.obsidian} to={COLORS.graphite} t={0.35} glowStrength={0.04} />
      <AbsoluteFill style={{ opacity: fadeIn }}>
        <ProductStage camera={state} exposure={1.05}>
          <ObsidianStudio
            keyLight={frame < 180 ? 0.75 : ramp(frame, [180, 230], [0.75, 0.35])}
            rim={1}
            warm={0.8}
            card={sweep.card}
            cardIntensity={sweep.cardIntensity}
            envIntensity={1}
          />
          <EliteAnalyzer {...SCENE2_POSE} separation={separation} white={white} uv={uv} sweep={sweep.band} assetMode={assetMode} />
        </ProductStage>
      </AbsoluteFill>
      <OpticalBloom x={lensCenter.x} y={lensCenter.y} size={glassR * 5} color="rgba(255,246,232,0.55)" intensity={avgWhite * 0.6} />
      <OpticalBloom x={lensCenter.x} y={lensCenter.y} size={glassR * 5.5} color="rgba(168,85,247,0.55)" intensity={avgUv * 0.55} />

      {frame >= 90 && frame < 200 && <TechnicalCallouts callouts={callouts} u={u} exit={172} />}

      {frame >= 190 && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: pad * (compact ? 1.6 : 0.85) }}>
          <CinematicHeadline lines={[COPY.optics.illumination]} start={200} exit={258} size={compact ? 68 : 64} align="center" />
          <SupportLine
            text={COPY.optics.leds}
            start={214}
            exit={258}
            align="center"
            size={compact ? 32 : 28}
            style={{ marginTop: 16 * u }}
          />
        </AbsoluteFill>
      )}

      <OpticalMatchCut x={lensCenter.x} y={lensCenter.y} startRadius={glassR * 0.9} from={270} to={300}>
        <AbsoluteFill>
          <ScalpImage mode="white" />
        </AbsoluteFill>
      </OpticalMatchCut>
      <CinematicPostProcessing vignette={0.55} grain={0.05} dust={0.25} />
    </AbsoluteFill>
  );
};
