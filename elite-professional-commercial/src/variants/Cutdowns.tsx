import { AbsoluteFill, interpolate, Sequence, Series, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { FilmPicture } from "../Composition";
import { SoundDesign } from "../audio/SoundDesign";
import { ASSET_MANIFEST } from "../utils/assetLoader";

/** A cutdown is an ordered list of master-timeline ranges [start, end). */
export type Edit = Array<[number, number]>;

export const EDITS = {
  /** 15s performance ad: reveal → LEDs → scan → dashboard → hero. */
  performance15: [
    [0, 240],
    [420, 540],
    [740, 900],
    [1000, 1200],
    [1620, 1800],
  ] as Edit,
  /** 6s bumper: silhouette → dual spectrum → lockup. */
  bumper6: [
    [162, 242],
    [420, 520],
    [1620, 1800],
  ] as Edit,
};

export const editLength = (e: Edit) => e.reduce((a, [s, t]) => a + (t - s), 0);

export const Cutdown: React.FC<{ edit: Edit }> = ({ edit }) => {
  const { fps, durationInFrames } = useVideoConfig();
  let cursor = 0;
  const audio = edit.map(([s, e]) => {
    const at = cursor;
    cursor += e - s;
    return (
      <Sequence key={`a${s}`} from={at} durationInFrames={e - s} layout="none">
        <SoundDesign from={s} to={e} />
      </Sequence>
    );
  });
  return (
    <AbsoluteFill>
      <Series>
        {edit.map(([s, e]) => (
          <Series.Sequence key={s} durationInFrames={e - s}>
            <Sequence from={-s}>
              <FilmPicture />
            </Sequence>
          </Series.Sequence>
        ))}
      </Series>
      <Audio
        src={staticFile(ASSET_MANIFEST.audio.score)}
        volume={(f) =>
          interpolate(f, [0, 0.5 * fps, durationInFrames - 1.2 * fps, durationInFrames], [0, 0.85, 0.85, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      {audio}
    </AbsoluteFill>
  );
};
