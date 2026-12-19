import { interpolate } from "remotion";
import { curve } from "../utils/easing";

export type FocusPull = { from: number; to: number; peakBlur: number };

/**
 * Rack focus. Returns the CSS blur (px at 1080p) of the plate at `frame`:
 * sharp → soft at the midpoint of the pull → sharp on the new subject.
 * Uses the opticalFocus curve so the focus "lands" rather than drifts.
 */
export const rackFocusBlur = (frame: number, pulls: FocusPull[]): number => {
  let blur = 0;
  for (const p of pulls) {
    const mid = (p.from + p.to) / 2;
    const a = interpolate(frame, [p.from, mid], [0, p.peakBlur], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: curve("softTransition"),
    });
    const b = interpolate(frame, [mid, p.to], [p.peakBlur, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: curve("opticalFocus"),
    });
    blur = Math.max(blur, frame < mid ? a : b);
  }
  return blur;
};
