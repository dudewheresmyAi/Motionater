import { useCurrentFrame, useVideoConfig } from "remotion";
import { progress } from "../utils/animation";

/**
 * Optical match cut: the incoming plate is revealed through a circular
 * aperture that grows from the physical lens position until it fills frame.
 */
export const OpticalMatchCut: React.FC<{
  x: number;
  y: number;
  startRadius: number;
  from: number;
  to: number;
  children: React.ReactNode;
}> = ({ x, y, startRadius, from, to, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  if (frame < from) return null;
  const p = progress(frame, from, to, "cinematicGlide");
  const maxR = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  const r = startRadius + (maxR - startRadius) * p;
  const feather = 0.06 * (1 - p);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        WebkitMaskImage: `radial-gradient(circle ${r}px at ${x}px ${y}px, #000 ${(1 - feather) * 100}%, transparent 100%)`,
        maskImage: `radial-gradient(circle ${r}px at ${x}px ${y}px, #000 ${(1 - feather) * 100}%, transparent 100%)`,
        scale: `${1.35 - 0.35 * p}`,
        transformOrigin: `${x}px ${y}px`,
      }}
    >
      {children}
    </div>
  );
};
