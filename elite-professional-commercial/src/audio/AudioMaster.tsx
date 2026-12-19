import { interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { SoundDesign } from "./SoundDesign";
import { SCORE_GAIN } from "./AudioCueSheet";
import { ASSET_MANIFEST } from "../utils/assetLoader";

/**
 * Master mix: original score + frame-accurate SFX + optional voice-over (Version B).
 * When VO is on, the score ducks by ~5 dB under narration.
 */
export const AudioMaster: React.FC<{ voiceOver?: boolean }> = ({ voiceOver = false }) => {
  const { fps } = useVideoConfig();
  const duck = voiceOver ? 0.56 : 1;
  return (
    <>
      <Audio
        src={staticFile(ASSET_MANIFEST.audio.score)}
        volume={(f) =>
          interpolate(
            f / fps,
            SCORE_GAIN.map(([t]) => t),
            SCORE_GAIN.map(([, g]) => g * duck),
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />
      <SoundDesign gain={voiceOver ? 0.8 : 1} />
      {voiceOver && (
        <Sequence layout="none" name="Voice-over (Version B)">
          <Audio src={staticFile(ASSET_MANIFEST.audio.voiceOver)} volume={1} />
        </Sequence>
      )}
    </>
  );
};
