import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { CUES } from "./AudioCueSheet";

/** Places every cue from the cue sheet at its exact frame. */
export const SoundDesign: React.FC<{ offset?: number; gain?: number; from?: number; to?: number }> = ({
  offset = 0,
  gain = 1,
  from = 0,
  to = Infinity,
}) => (
  <>
    {CUES.filter((c) => c.frame >= from && c.frame < to).map((c, i) => (
      <Sequence key={`${c.file}-${c.frame}-${i}`} from={c.frame - from + offset} layout="none" name={`SFX ${c.file}`}>
        <Audio src={staticFile(`audio/sfx/${c.file}.wav`)} volume={c.volume * gain} />
      </Sequence>
    ))}
  </>
);
