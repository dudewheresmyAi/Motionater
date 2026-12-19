import { interpolate } from "remotion";
import { curve, CurveName } from "./easing";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Clamped, eased 0→1 progress between two frames. */
export const progress = (
  frame: number,
  start: number,
  end: number,
  ease: CurveName = "premiumReveal",
): number => interpolate(frame, [start, end], [0, 1], { ...clamp, easing: curve(ease) });

/** Clamped, eased value ramp. */
export const ramp = (
  frame: number,
  [start, end]: [number, number],
  [from, to]: [number, number],
  ease: CurveName = "premiumReveal",
): number => interpolate(frame, [start, end], [from, to], { ...clamp, easing: curve(ease) });

/** Fade in over [inStart,inEnd], hold, fade out over [outStart,outEnd]. */
export const inOut = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number,
): number =>
  Math.min(
    progress(frame, inStart, inEnd, "premiumReveal"),
    1 - progress(frame, outStart, outEnd, "precisionExit"),
  );

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type Vec3 = [number, number, number];
export const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/** Deterministic breathing pulse 0..1, period in frames. */
export const breathe = (frame: number, period: number, phase = 0): number =>
  0.5 - 0.5 * Math.cos(((frame + phase) / period) * Math.PI * 2);
