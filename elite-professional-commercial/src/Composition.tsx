import { AbsoluteFill, Sequence } from "remotion";
import { Scene1Reveal } from "./scenes/Scene1Reveal";
import { Scene2Optics } from "./scenes/Scene2Optics";
import { Scene3WirelessScan } from "./scenes/Scene3WirelessScan";
import { Scene4BentoDiagnostics } from "./scenes/Scene4BentoDiagnostics";
import { Scene5Ergonomics } from "./scenes/Scene5Ergonomics";
import { Scene6HeroLockup } from "./scenes/Scene6HeroLockup";
import { AudioMaster } from "./audio/AudioMaster";
import { SCENES, AssetMode, DEFAULT_ASSET_MODE } from "./utils/constants";
import { useFontsReady } from "./utils/assetLoader";
import { COLORS } from "./utils/colors";

export type CommercialProps = {
  /** Version B: luxury narration (requires public/audio/voice-over.wav). */
  voiceOver: boolean;
  assetMode: AssetMode;
};

export const defaultCommercialProps: CommercialProps = {
  voiceOver: false,
  assetMode: DEFAULT_ASSET_MODE,
};

/** Picture only — the six scenes on the frame-accurate master timeline. */
export const FilmPicture: React.FC<{ assetMode?: AssetMode }> = ({ assetMode = DEFAULT_ASSET_MODE }) => {
  const ready = useFontsReady();
  if (!ready) return null;
  return (
    <AbsoluteFill style={{ background: COLORS.obsidian }}>
      <Sequence name="01 · The Art of Precision" from={SCENES.reveal.start} durationInFrames={SCENES.reveal.duration} premountFor={30}>
        <Scene1Reveal assetMode={assetMode} />
      </Sequence>
      <Sequence name="02 · Engineered to See More" from={SCENES.optics.start} durationInFrames={SCENES.optics.duration} premountFor={30}>
        <Scene2Optics assetMode={assetMode} />
      </Sequence>
      <Sequence name="03 · The Invisible, Revealed" from={SCENES.wirelessScan.start} durationInFrames={SCENES.wirelessScan.duration} premountFor={30}>
        <Scene3WirelessScan assetMode={assetMode} />
      </Sequence>
      <Sequence name="04 · Intelligence, Beautifully Simplified" from={SCENES.diagnostics.start} durationInFrames={SCENES.diagnostics.duration} premountFor={30}>
        <Scene4BentoDiagnostics />
      </Sequence>
      <Sequence name="05 · Effortless by Design" from={SCENES.ergonomics.start} durationInFrames={SCENES.ergonomics.duration} premountFor={30}>
        <Scene5Ergonomics assetMode={assetMode} />
      </Sequence>
      <Sequence name="06 · The Definitive Hero" from={SCENES.heroLockup.start} durationInFrames={SCENES.heroLockup.duration} premountFor={30}>
        <Scene6HeroLockup assetMode={assetMode} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** ELiTE professional — "Beyond the Surface" 30s flagship film. */
export const EliteCommercial: React.FC<CommercialProps> = ({ voiceOver, assetMode }) => (
  <AbsoluteFill>
    <FilmPicture assetMode={assetMode} />
    <AudioMaster voiceOver={voiceOver} />
  </AbsoluteFill>
);
