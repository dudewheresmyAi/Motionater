import { useCurrentFrame } from "remotion";
import { progress } from "../utils/animation";

/** Physically motivated push: the plate scales toward an origin and defocuses. */
export const LensPushThrough: React.FC<{
  from: number;
  to: number;
  origin: string;
  scaleTo?: number;
  blurTo?: number;
  fadeTo?: number;
  children: React.ReactNode;
}> = ({ from, to, origin, scaleTo = 3, blurTo = 8, fadeTo = 1, children }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, from, to, "precisionExit");
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        scale: `${1 + (scaleTo - 1) * p}`,
        transformOrigin: origin,
        filter: p > 0 ? `blur(${blurTo * p}px)` : undefined,
        opacity: 1 - (1 - fadeTo) * p,
      }}
    >
      {children}
    </div>
  );
};
