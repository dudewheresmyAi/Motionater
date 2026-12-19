import { StudioEnvironment } from "./ReflectionCards";
import { StudioSoftbox } from "./StudioSoftbox";

export type StudioProps = {
  /** 0 = obsidian, 1 = alabaster (animatable for the Scene 5 → 6 light change). */
  mix?: number;
  keyLight?: number;
  rim?: number;
  warm?: number;
  fill?: number;
  /** Travelling reflection card azimuth −1..1 and its gain. */
  card?: number;
  cardIntensity?: number;
  envIntensity?: number;
};

/** Shared studio: environment reflections + direct light rig. */
export const Studio: React.FC<StudioProps> = ({
  mix = 0,
  keyLight = 1,
  rim = 1,
  warm = 0.6,
  fill = 0,
  card = 0,
  cardIntensity = 0,
  envIntensity = 1,
}) => (
  <>
    <StudioEnvironment
      params={{ mix, cardPos: card, cardIntensity, key: keyLight, warm }}
      intensity={envIntensity}
    />
    <StudioSoftbox mix={mix} keyLight={keyLight} rim={rim} warm={warm} fill={fill} />
  </>
);

/** Act I / Act III: deep black, sculptural shadows, champagne highlights. */
export const ObsidianStudio: React.FC<Omit<StudioProps, "mix">> = (p) => <Studio {...p} mix={0} />;
