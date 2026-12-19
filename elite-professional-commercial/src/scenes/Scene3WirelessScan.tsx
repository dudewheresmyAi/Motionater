import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ProductStage } from "../product/ProductStage";
import { EliteAnalyzer } from "../product/EliteAnalyzer";
import { ObsidianStudio } from "../lighting/ObsidianStudio";
import { useCameraRig } from "../camera/CameraRig";
import { SCENE3_POSE, SCENE3_SHOTS, toWorld } from "../camera/CameraPaths";
import { projectToScreen } from "../camera/projection";
import { ANCHORS } from "../product/geometry";
import { HotMacTablet } from "../interface/HotMacTablet";
import { ScanComparison } from "../interface/ScanComparison";
import { AnalysisMarkers, Marker } from "../interface/AnalysisMarkers";
import { getFollicleSites, SCALP_VIEW } from "../interface/ScalpImage";
import { CinematicHeadline, SupportLine } from "../typography/CinematicHeadline";
import { CinematicPostProcessing } from "../effects/CinematicPostProcessing";
import { WirelessWaves } from "../effects/WirelessWaves";
import { ScanEffect } from "../effects/ScanEffect";
import { DataMorph } from "../transitions/DataMorph";
import { LensPushThrough } from "../transitions/LensPushThrough";
import { StudioBackdrop } from "../transitions/StudioLightTransition";
import { COLORS } from "../utils/colors";
import { COPY } from "../utils/constants";
import { breathe, inOut, progress, ramp } from "../utils/animation";
import { FONT_UI } from "../utils/assetLoader";
import { useLayout } from "../utils/layout";
import type { SceneProps } from "./types";

const SITES = getFollicleSites(42);

/**
 * SCENE 03 — THE INVISIBLE, REVEALED (00:09–00:15 · 360 frames)
 * WiFi indicator breathes → arcs → tablet wakes → push into live 50X imaging
 * → white/UV comparison → scan → sequential areas of interest → data morph.
 */
export const Scene3WirelessScan: React.FC<SceneProps> = ({ assetMode }) => {
  const frame = useCurrentFrame();
  const { u, width, height, compact, pad } = useLayout();
  const { state } = useCameraRig(SCENE3_SHOTS);

  const wifi = progress(frame, 6, 22, "opticalFocus") * (0.45 + 0.55 * breathe(frame - 6, 34));
  const wifiPt = projectToScreen(state, toWorld(ANCHORS.wifi, SCENE3_POSE), width, height);

  // ── Tablet entrance and push-in ──
  const enter = progress(frame, 24, 72, "luxurySettle");
  const wake = progress(frame, 52, 80, "softTransition");
  const connected = frame >= 70 ? 1 : 0;
  const tabletW = compact ? width * 0.86 : width * 0.46;
  const tabletX = compact ? (width - tabletW) / 2 : width * 0.47;
  const tabletY = compact ? height * 0.5 : height * 0.1;

  // ── Full-frame imaging ──
  const full = progress(frame, 104, 126, "softTransition");
  const divider =
    frame < 150
      ? ramp(frame, [118, 148], [1, 0.5], "luxurySettle")
      : frame < 210
        ? 0.5 + 0.24 * Math.sin(((frame - 150) / 60) * Math.PI * 2) * progress(frame, 150, 160)
        : ramp(frame, [210, 232], [0.5, 1], "cinematicGlide");
  const labels = progress(frame, 126, 146) * (1 - progress(frame, 206, 220));

  // Map follicle sites (viewBox, slice-fit) → screen.
  const s = Math.max(width / SCALP_VIEW.w, height / SCALP_VIEW.h);
  const ox = (width - SCALP_VIEW.w * s) / 2;
  const oy = (height - SCALP_VIEW.h * s) / 2;
  const picks = SITES.filter((p) => {
    const x = ox + p.x * s;
    const y = oy + p.y * s;
    return p.sebum > 0 && x > width * 0.2 && x < width * 0.82 && y > height * 0.22 && y < height * 0.66;
  }).slice(0, 4);
  const baseMarkers = picks.map((p, i) => ({
    x: ox + p.x * s,
    y: oy + p.y * s,
    r: (p.pore * 2.6 + 10) * s,
    label: `Area of interest 0${i + 1}`,
  }));
  const zoom = ramp(frame, [286, 336], [1, 1.55], "cinematicGlide");
  const origin = baseMarkers[0] ?? { x: width / 2, y: height / 2 };
  const markers: Marker[] = baseMarkers.map((m) => ({
    ...m,
    x: origin.x + (m.x - origin.x) * zoom,
    y: origin.y + (m.y - origin.y) * zoom,
    r: m.r * zoom,
  }));
  const toAlabaster = progress(frame, 334, 360, "softTransition");
  const morphTarget = compact
    ? { x: width * 0.15, y: height * 0.35, w: width * 0.7, h: height * 0.4 }
    : { x: width * 0.12, y: height * 0.32, w: width * 0.76, h: height * 0.52 };

  return (
    <AbsoluteFill style={{ background: COLORS.obsidian }}>
      {/* ── 03A: Connected. Instantly. ── */}
      {frame < 130 && (
        <LensPushThrough from={98} to={128} origin={`${tabletX + tabletW / 2}px ${tabletY + tabletW * 0.35}px`} scaleTo={2.4} blurTo={10 * u} fadeTo={0}>
          <StudioBackdrop from={COLORS.obsidian} to={COLORS.graphite} t={0.4} glowStrength={0.05} />
          <ProductStage camera={state} exposure={1.05}>
            <ObsidianStudio keyLight={0.7} rim={1} warm={0.6} card={ramp(frame, [0, 90], [-0.6, 0.4])} cardIntensity={0.5} />
            <EliteAnalyzer {...SCENE3_POSE} wifi={wifi} assetMode={assetMode} />
          </ProductStage>
          <WirelessWaves x={wifiPt.x} y={wifiPt.y} start={18} u={u} angle={compact ? 60 : -8} spread={64} />
          <div
            style={{
              position: "absolute",
              left: tabletX,
              top: tabletY,
              opacity: enter,
              translate: compact ? `0 ${(1 - enter) * 120 * u}px` : `${(1 - enter) * 260 * u}px 0`,
              transform: `perspective(${2400 * u}px) rotateY(${compact ? 0 : -16 + 6 * enter}deg) rotateX(${compact ? 10 - 6 * enter : 0}deg)`,
              transformOrigin: "left center",
            }}
          >
            <HotMacTablet width={tabletW} u={u} wake={wake} connected={connected}>
              <ScanComparison divider={1} u={u * (tabletW / width)} labels={0} />
            </HotMacTablet>
          </div>
          <AbsoluteFill
            style={{
              justifyContent: compact ? "flex-start" : "flex-end",
              alignItems: compact ? "center" : "flex-end",
              padding: pad,
              paddingTop: compact ? pad * 1.5 : pad,
              paddingBottom: compact ? pad : pad * 0.75,
            }}
          >
            <CinematicHeadline lines={[COPY.connect.title]} start={34} exit={94} size={compact ? 80 : 72} align={compact ? "center" : "right"} />
            <SupportLine text={COPY.connect.sub} start={46} exit={94} size={compact ? 34 : 30} align={compact ? "center" : "right"} style={{ marginTop: 14 * u }} />
          </AbsoluteFill>
        </LensPushThrough>
      )}

      {/* ── 03B/C: Live optical imaging + intelligent analysis ── */}
      {frame >= 100 && (
        <AbsoluteFill style={{ opacity: full * (1 - toAlabaster) }}>
          <ScanComparison divider={divider} u={u} labels={labels} zoom={zoom} zoomOrigin={`${origin.x}px ${origin.y}px`} />
          <ScanEffect from={222} to={282} u={u} />
          <AnalysisMarkers markers={markers} start={244} stagger={12} u={u} exit={330} />
          {/* App bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 64 * u,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `0 ${pad * 0.5}px`,
              fontFamily: FONT_UI,
              color: "#F5F5F7",
              fontSize: 20 * u,
              background: "linear-gradient(180deg, rgba(8,9,12,0.7), rgba(8,9,12,0))",
            }}
          >
            <span>
              <b style={{ fontWeight: 600 }}>HotMac</b> <span style={{ opacity: 0.6 }}>Intelligence</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 10 * u, fontSize: 15 * u, opacity: 0.85 }}>
              <span style={{ width: 8 * u, height: 8 * u, borderRadius: "50%", background: COLORS.cyan, boxShadow: `0 0 ${8 * u}px ${COLORS.cyan}` }} />
              LIVE · 50X
            </span>
          </div>
          {/* Legibility scrim + copy */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: height * 0.42,
              background: "linear-gradient(0deg, rgba(8,9,12,0.78), rgba(8,9,12,0))",
              opacity: inOut(frame, 240, 262, 318, 336),
            }}
          />
          <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: compact ? "center" : "flex-start", padding: pad }}>
            <CinematicHeadline lines={[COPY.reveal.title]} start={252} exit={316} size={compact ? 84 : 92} align={compact ? "center" : "left"} />
            <SupportLine text={COPY.reveal.sub} start={264} exit={316} size={compact ? 34 : 32} align={compact ? "center" : "left"} style={{ marginTop: 14 * u }} />
          </AbsoluteFill>
          <div
            style={{
              position: "absolute",
              right: pad * 0.5,
              bottom: pad * 0.35,
              fontFamily: FONT_UI,
              fontSize: 13 * u,
              color: "rgba(255,255,255,0.55)",
              opacity: progress(frame, 130, 150),
            }}
          >
            {COPY.disclaimer.imagery}
          </div>
        </AbsoluteFill>
      )}

      {/* Transition: markers become data points, studio warms to alabaster */}
      <AbsoluteFill style={{ background: COLORS.alabaster, opacity: toAlabaster }} />
      <DataMorph sources={markers} target={morphTarget} from={318} to={356} u={u} />
      <CinematicPostProcessing vignette={0.45 * (1 - toAlabaster)} grain={0.045} />
    </AbsoluteFill>
  );
};
