import { curve, CurveName } from "./easing";
import { lerp, lerp3, Vec3 } from "./animation";

/**
 * A shot is a camera move between two frames (scene-local).
 * Shots are evaluated in order; the last shot whose `from` <= frame wins (hard cut).
 */
export type Shot = {
  name: string;
  from: number;
  to: number;
  position: [Vec3, Vec3];
  target: [Vec3, Vec3];
  /** Focal length in mm (35mm full-frame equivalent). */
  lens: [number, number];
  /** Optional orbit: overrides `position` by orbiting `target` on Y. */
  orbit?: { radius: number; height: number; angle: [number, number] };
  /** Lens shift as a fraction of frame width/height (landscape / compact). */
  shift?: { x: number; y: number; compactX?: number; compactY?: number };
  ease?: CurveName;
};

export type CameraState = {
  position: Vec3;
  target: Vec3;
  focalLength: number;
  shiftX: number;
  shiftY: number;
  compactShiftX: number;
  compactShiftY: number;
  shotName: string;
  shotProgress: number;
};

export const evaluateShots = (shots: Shot[], frame: number): CameraState => {
  let shot = shots[0];
  for (const s of shots) {
    if (frame >= s.from) shot = s;
  }
  const raw = (frame - shot.from) / Math.max(1, shot.to - shot.from);
  const t = curve(shot.ease ?? "cinematicGlide")(Math.min(1, Math.max(0, raw)));
  const target = lerp3(shot.target[0], shot.target[1], t);
  let position = lerp3(shot.position[0], shot.position[1], t);
  if (shot.orbit) {
    const a = lerp(shot.orbit.angle[0], shot.orbit.angle[1], t);
    position = [
      target[0] + Math.sin(a) * shot.orbit.radius,
      target[1] + shot.orbit.height,
      target[2] + Math.cos(a) * shot.orbit.radius,
    ];
  }
  return {
    position,
    target,
    focalLength: lerp(shot.lens[0], shot.lens[1], t),
    shiftX: shot.shift?.x ?? 0,
    shiftY: shot.shift?.y ?? 0,
    compactShiftX: shot.shift?.compactX ?? 0,
    compactShiftY: shot.shift?.compactY ?? 0,
    shotName: shot.name,
    shotProgress: t,
  };
};

/** Scene-local frame → is it inside [a,b)? */
export const within = (frame: number, a: number, b: number) => frame >= a && frame < b;
