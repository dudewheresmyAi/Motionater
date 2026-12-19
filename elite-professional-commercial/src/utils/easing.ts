import { Easing } from "remotion";

/** Cubic-bezier control points of the unified motion language. */
export const motionCurves = {
  premiumReveal: [0.16, 1, 0.3, 1],
  cinematicGlide: [0.65, 0, 0.35, 1],
  precisionExit: [0.7, 0, 0.84, 0],
  softTransition: [0.45, 0, 0.55, 1],
  luxurySettle: [0.22, 1, 0.36, 1],
  opticalFocus: [0.33, 1, 0.68, 1],
} as const;

export type CurveName = keyof typeof motionCurves;

const cache = new Map<CurveName, (t: number) => number>();

export const curve = (name: CurveName): ((t: number) => number) => {
  let fn = cache.get(name);
  if (!fn) {
    const [a, b, c, d] = motionCurves[name];
    fn = Easing.bezier(a, b, c, d);
    cache.set(name, fn);
  }
  return fn;
};

export const premiumEase = curve("premiumReveal");
