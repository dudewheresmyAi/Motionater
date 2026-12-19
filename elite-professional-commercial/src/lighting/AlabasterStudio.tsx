import { Studio, StudioProps } from "./ObsidianStudio";

/** Act II/III clinical warm-white infinity studio: oversized diffusion, soft modelling. */
export const AlabasterStudio: React.FC<Omit<StudioProps, "mix"> & { mix?: number }> = ({
  mix = 1,
  keyLight = 1,
  rim = 0.8,
  warm = 0.5,
  fill = 0.5,
  envIntensity = 0.8,
  ...rest
}) => (
  <Studio mix={mix} keyLight={keyLight} rim={rim} warm={warm} fill={fill} envIntensity={envIntensity} {...rest} />
);
