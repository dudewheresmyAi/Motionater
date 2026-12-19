import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ProductStage, ContactShadow } from "../product/ProductStage";
import { EliteAnalyzer } from "../product/EliteAnalyzer";
import { AcrylicStand } from "../product/AcrylicStand";
import { AlabasterStudio } from "../lighting/AlabasterStudio";
import { sweepAt } from "../lighting/SpecularSweep";
import { useCameraRig } from "../camera/CameraRig";
import { onStand, Pose, scene5FloatPose, SCENE5_PORT_POSE, SCENE5_SHOTS, STAND_POS, toWorld } from "../camera/CameraPaths";
import { projectToScreen } from "../camera/projection";
import { ANCHORS } from "../product/geometry";
import { TechnicalCallouts } from "../interface/TechnicalCallouts";
import { CinematicHeadline, SupportLine } from "../typography/CinematicHeadline";
import { SpecificationPill } from "../typography/SpecificationPill";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { StudioBackdrop, StudioLightTransition } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { COPY } from "../utils/constants";
import { lerp, progress, ramp } from "../utils/animation";
import { useLayout } from "../utils/layout";
import type { SceneProps } from "./types";

/**
 * SCENE 05 — EFFORTLESS BY DESIGN (00:22–00:27 · 300 frames)
 * Weightless rotation in a warm infinity studio → USB-C / battery detail →
 * the analyzer settles into its acrylic stand → light falls to obsidian.
 */
export const Scene5Ergonomics: React.FC<SceneProps> = ({ assetMode }) => {
  const frame = useCurrentFrame();
  const { u, width, height, compact, pad } = useLayout();
  const { state } = useCameraRig(SCENE5_SHOTS);

  const lift = ramp(frame, [192, 250], [1.15, 0], "luxurySettle");
  let pose: Pose;
  if (frame < 90) pose = scene5FloatPose(frame);
  else if (frame < 180)
    pose = { ...SCENE5_PORT_POSE, rotation: [SCENE5_PORT_POSE.rotation[0], SCENE5_PORT_POSE.rotation[1] + (frame - 90) * 0.0022, SCENE5_PORT_POSE.rotation[2]] };
  else {
    const docked = onStand(STAND_POS, lift);
    pose = { ...docked, rotation: [docked.rotation[0], lerp(0, -0.35, lift / 1.15), docked.rotation[2]] };
  }

  const dark = progress(frame, 262, 298, "cinematicGlide");
  const mix = 1 - dark;
  const stand = progress(frame, 180, 204, "softTransition");
  const sweep = sweepAt(frame, 10, 86, { range: [-1.6, 1.6], intensity: 0.45, dir: [0.3, 1, 0], width: 0.08 });

  const port = projectToScreen(state, toWorld(ANCHORS.usbPort, pose), width, height);
  const batt = projectToScreen(state, toWorld(ANCHORS.battery, pose), width, height);
  const callouts = [
    { anchor: port, label: { x: compact ? pad : width * 0.08, y: compact ? height * 0.4 : height * 0.58 }, value: COPY.ergonomics.port.value, text: COPY.ergonomics.port.label, start: 102, align: "left" as const },
    { anchor: batt, label: { x: compact ? width - pad : width * 0.92, y: compact ? height * 0.16 : height * 0.22 }, value: COPY.ergonomics.battery.value, text: COPY.ergonomics.battery.label, start: 116, align: "right" as const },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.alabaster }}>
      <StudioBackdrop from={COLORS.obsidian} to={COLORS.alabaster} t={mix} glow="rgba(255,255,255,1)" glowStrength={0.8 * mix} />
      <StudioLightTransition from={258} to={296} />
      <ProductStage camera={state} exposure={lerp(1.0, 0.98, mix)}>
        <AlabasterStudio
          mix={mix}
          keyLight={lerp(0.8, 1, mix)}
          rim={lerp(1, 0.9, mix)}
          warm={lerp(0.9, 0.45, mix)}
          fill={0.45 * mix}
          card={frame < 90 ? sweep.card : 0.25}
          cardIntensity={frame < 90 ? sweep.cardIntensity : 0.2}
          envIntensity={lerp(1, 0.8, mix)}
        />
        <EliteAnalyzer {...pose} sweep={frame < 90 ? sweep.band : undefined} assetMode={assetMode} />
        {frame < 90 && <ContactShadow position={[0, -1.95, 0]} scale={[2.2, 1.2]} opacity={0.22 * mix} />}
        {frame >= 180 && (
          <>
            <AcrylicStand position={STAND_POS} opacity={stand} />
            <ContactShadow position={[STAND_POS[0], STAND_POS[1] + 0.002, STAND_POS[2] + 0.15]} scale={[2.2, 1.8]} opacity={0.3 * stand * mix} />
          </>
        )}
      </ProductStage>

      {/* 05A — Just 150g. */}
      {frame < 92 && (
        <AbsoluteFill
          style={{
            justifyContent: compact ? "flex-start" : "center",
            alignItems: compact ? "center" : "flex-end",
            padding: pad,
            paddingTop: compact ? pad * 1.5 : pad,
            paddingRight: compact ? pad : pad * 1.2,
          }}
        >
          <CinematicHeadline lines={[COPY.ergonomics.weight]} start={10} exit={80} size={compact ? 130 : 150} color={COLORS.ink} align={compact ? "center" : "right"} />
          <SupportLine text={COPY.ergonomics.weightSub} start={24} exit={80} size={compact ? 36 : 32} color="rgba(27,28,33,0.6)" align={compact ? "center" : "right"} style={{ marginTop: 16 * u }} />
        </AbsoluteFill>
      )}

      {/* 05B — Cordless freedom */}
      {frame >= 90 && frame < 190 && <TechnicalCallouts callouts={callouts} u={u} exit={170} dark={false} color="rgba(27,28,33,0.45)" />}

      {/* 05C — Designed around you */}
      {frame >= 240 && (
        <AbsoluteFill
          style={{
            flexDirection: compact ? "column" : "row",
            justifyContent: compact ? "flex-end" : "flex-end",
            alignItems: compact ? "center" : "flex-end",
            gap: 16 * u,
            padding: pad,
            paddingBottom: compact ? pad * 1.4 : pad,
          }}
        >
          {COPY.ergonomics.pills.map((p, i) => (
            <SpecificationPill key={p} text={p} start={250 + i * 7} exit={274} />
          ))}
        </AbsoluteFill>
      )}
      <CinematicPostProcessing vignette={0.18 + dark * 0.4} vignetteColor={dark > 0.5 ? "0,0,0" : "120,100,80"} grain={0.035} />
    </AbsoluteFill>
  );
};
