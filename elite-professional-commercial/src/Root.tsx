import { Composition, Folder } from "remotion";
import { EliteCommercial, defaultCommercialProps } from "./Composition";
import { Cutdown, EDITS, editLength } from "./variants/Cutdowns";
import { HeroLoop } from "./variants/HeroLoop";
import { Scene1Reveal } from "./scenes/Scene1Reveal";
import { Scene2Optics } from "./scenes/Scene2Optics";
import { Scene3WirelessScan } from "./scenes/Scene3WirelessScan";
import { Scene4BentoDiagnostics } from "./scenes/Scene4BentoDiagnostics";
import { Scene5Ergonomics } from "./scenes/Scene5Ergonomics";
import { Scene6HeroLockup } from "./scenes/Scene6HeroLockup";
import { SCENES, VIDEO_CONFIG } from "./utils/constants";
import { useFontsReady } from "./utils/assetLoader";

const FPS = VIDEO_CONFIG.fps;

/** Scene wrapper for isolated Studio editing (fonts gated like the master). */
const Isolated = (C: React.FC) => {
  const Wrapped: React.FC = () => (useFontsReady() ? <C /> : null);
  return Wrapped;
};

const FORMATS = [
  { id: "EliteProfessionalCommercial", width: 3840, height: 2160 },
  { id: "EliteProfessional-FHD", width: 1920, height: 1080 },
  { id: "EliteProfessional-Vertical", width: 1080, height: 1920 },
  { id: "EliteProfessional-Feed", width: 1080, height: 1350 },
  { id: "EliteProfessional-Square", width: 1080, height: 1080 },
] as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Master">
      {FORMATS.map((f) => (
        <Composition
          key={f.id}
          id={f.id}
          component={EliteCommercial}
          durationInFrames={VIDEO_CONFIG.durationInFrames}
          fps={FPS}
          width={f.width}
          height={f.height}
          defaultProps={defaultCommercialProps}
        />
      ))}
    </Folder>
    <Folder name="Cutdowns">
      <Composition id="EliteProfessional-15s" component={Cutdown} durationInFrames={editLength(EDITS.performance15)} fps={FPS} width={1920} height={1080} defaultProps={{ edit: EDITS.performance15 }} />
      <Composition id="EliteProfessional-6s-Bumper" component={Cutdown} durationInFrames={editLength(EDITS.bumper6)} fps={FPS} width={1920} height={1080} defaultProps={{ edit: EDITS.bumper6 }} />
      <Composition id="EliteProfessional-HeroLoop" component={HeroLoop} durationInFrames={600} fps={FPS} width={1920} height={1080} />
    </Folder>
    <Folder name="Scenes">
      <Composition id="S1-Reveal" component={Isolated(Scene1Reveal)} durationInFrames={SCENES.reveal.duration} fps={FPS} width={1920} height={1080} />
      <Composition id="S2-Optics" component={Isolated(Scene2Optics)} durationInFrames={SCENES.optics.duration} fps={FPS} width={1920} height={1080} />
      <Composition id="S3-WirelessScan" component={Isolated(Scene3WirelessScan)} durationInFrames={SCENES.wirelessScan.duration} fps={FPS} width={1920} height={1080} />
      <Composition id="S4-Diagnostics" component={Isolated(Scene4BentoDiagnostics)} durationInFrames={SCENES.diagnostics.duration} fps={FPS} width={1920} height={1080} />
      <Composition id="S5-Ergonomics" component={Isolated(Scene5Ergonomics)} durationInFrames={SCENES.ergonomics.duration} fps={FPS} width={1920} height={1080} />
      <Composition id="S6-HeroLockup" component={Isolated(Scene6HeroLockup)} durationInFrames={SCENES.heroLockup.duration} fps={FPS} width={1920} height={1080} />
    </Folder>
  </>
);
