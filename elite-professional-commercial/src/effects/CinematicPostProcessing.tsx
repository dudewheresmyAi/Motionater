import { FilmGrain } from "./FilmGrain";
import { Vignette } from "./Vignette";
import { FloatingDust } from "./FloatingDust";

/**
 * Finishing stack applied over every scene: vignette, optional dust, grain.
 * (Bloom/halation is applied locally where light is emitted — LED sprites,
 * OpticalBloom — rather than globally, to keep whites from clipping.)
 */
export const CinematicPostProcessing: React.FC<{
  vignette?: number;
  vignetteColor?: string;
  grain?: number;
  dust?: number;
}> = ({ vignette = 0.5, vignetteColor, grain = 0.045, dust = 0 }) => (
  <>
    {vignette > 0 && <Vignette strength={vignette} color={vignetteColor} />}
    {dust > 0 && <FloatingDust opacity={dust} />}
    {grain > 0 && <FilmGrain opacity={grain} />}
  </>
);
