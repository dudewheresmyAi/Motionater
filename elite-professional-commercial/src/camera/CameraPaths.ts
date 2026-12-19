import { Euler, Vector3 } from "three";
import type { Shot } from "../utils/timeline";
import type { Vec3 } from "../utils/animation";
import { LENS } from "./LensPresets";
import { STAND_REST } from "../product/AcrylicStand";

/**
 * Motion-control camera choreography. Frame numbers are scene-local.
 * Product local frame: handle +Y, control face +Z, optical axis −Z.
 */

export type Pose = { position: Vec3; rotation: Vec3; scale?: number };

/** Transform a product-local point into world space for a given pose. */
export const toWorld = (local: Vec3, pose: Pose): Vec3 => {
  const v = new Vector3(...local).multiplyScalar(pose.scale ?? 1);
  v.applyEuler(new Euler(...pose.rotation));
  v.add(new Vector3(...pose.position));
  return [v.x, v.y, v.z];
};

/** Compose child pose (e.g. product on stand) inside a parent group pose (no parent rotation). */
export const onStand = (standPos: Vec3, lift = 0): Pose => ({
  position: [
    standPos[0] + STAND_REST.position[0],
    standPos[1] + STAND_REST.position[1] + lift,
    standPos[2] + STAND_REST.position[2],
  ],
  rotation: STAND_REST.rotation,
});

// ─── Scene 01 · The Art of Precision ───────────────────────────────────────────
export const SCENE1_POSE: Pose = { position: [0, 0, 0], rotation: [0, 0, 0] };
export const SCENE1_SHOTS: Shot[] = [
  {
    name: "01A Emerging from darkness",
    from: 0,
    to: 72,
    position: [
      [1.72, 1.24, -1.02],
      [1.56, 1.2, -1.22],
    ],
    target: [
      [0.1, 1.05, -0.36],
      [0.08, 1.04, -0.38],
    ],
    lens: [LENS.macro100, LENS.macro100],
    ease: "softTransition",
  },
  {
    name: "01B The signature",
    from: 72,
    to: 162,
    position: [
      [0.5, 1.26, 1.84],
      [0.42, 0.42, 1.98],
    ],
    target: [
      [0, 1.02, 0.3],
      [0, 0.33, 0.22],
    ],
    lens: [LENS.macro100, LENS.macro100],
    ease: "cinematicGlide",
  },
  {
    name: "01C The first reveal",
    from: 162,
    to: 240,
    position: [
      [2.2, 1.35, 3.6],
      [2.85, 1.2, 5.05],
    ],
    target: [
      [0, 0.35, 0],
      [0, 0.2, 0],
    ],
    lens: [LENS.normal50, LENS.normal50],
    shift: { x: 0.17, y: 0, compactX: 0, compactY: 0.12 },
    ease: "luxurySettle",
  },
];

// ─── Scene 02 · Engineered to See More ────────────────────────────────────────
export const SCENE2_POSE: Pose = { position: [0, 0, 0], rotation: [0, 0, 0] };
const LENS_CENTER: Vec3 = [0, 1.02, -0.4];
export const SCENE2_SHOTS: Shot[] = [
  {
    name: "02A Optical architecture",
    from: 0,
    to: 90,
    position: [LENS_CENTER, LENS_CENTER],
    target: [
      [0, 1.02, -0.45],
      [0, 1.02, -0.62],
    ],
    orbit: { radius: 2.5, height: 0.38, angle: [Math.PI + 1.05, Math.PI + 0.5] },
    lens: [LENS.feature70, LENS.feature70],
    ease: "cinematicGlide",
  },
  {
    name: "02B Precision specifications",
    from: 90,
    to: 180,
    position: [LENS_CENTER, LENS_CENTER],
    target: [
      [0, 1.0, -0.62],
      [0, 1.0, -0.6],
    ],
    orbit: { radius: 2.9, height: 0.3, angle: [Math.PI + 0.5, Math.PI + 0.36] },
    lens: [LENS.feature70, LENS.feature70],
    shift: { x: 0.02, y: 0, compactY: 0.04 },
    ease: "softTransition",
  },
  {
    name: "02C Dual-spectrum illumination",
    from: 180,
    to: 262,
    position: [
      [0.26, 1.1, -3.4],
      [0, 1.02, -2.75],
    ],
    target: [
      [0, 1.02, -0.4],
      [0, 1.02, -0.4],
    ],
    lens: [LENS.macro100, LENS.macro100],
    shift: { x: 0, y: 0.07, compactY: 0.08 },
    ease: "luxurySettle",
  },
  {
    name: "02C Lens push-through",
    from: 262,
    to: 300,
    position: [
      [0, 1.02, -2.75],
      [0, 1.02, -0.85],
    ],
    target: [
      [0, 1.02, -0.4],
      [0, 1.02, -0.4],
    ],
    lens: [LENS.macro100, LENS.macro100],
    ease: "precisionExit",
  },
];

// ─── Scene 03 · The Invisible, Revealed ───────────────────────────────────────
export const SCENE3_POSE: Pose = { position: [0, 0, 0], rotation: [0.05, -0.35, 0] };
export const SCENE3_SHOTS: Shot[] = [
  {
    name: "03A Connected instantly",
    from: 0,
    to: 90,
    position: [
      [0.45, 0.5, 2.75],
      [0.25, 0.42, 2.5],
    ],
    target: [
      [0, 0.08, 0.1],
      [0, 0.06, 0.1],
    ],
    lens: [LENS.portrait85, LENS.portrait85],
    shift: { x: -0.27, y: 0, compactX: 0, compactY: -0.2 },
    ease: "softTransition",
  },
];

// ─── Scene 05 · Effortless by Design ──────────────────────────────────────────
export const scene5FloatPose = (frame: number): Pose => ({
  position: [0, 0.1 + Math.sin(frame / 38) * 0.035, 0],
  rotation: [0.12, -1.0 + frame * 0.0075, -0.5],
});
export const SCENE5_PORT_POSE: Pose = { position: [0, 0.4, 0], rotation: [-0.95, 0.55, -0.15] };
export const STAND_POS: Vec3 = [0, -0.95, 0];
const portWorld = toWorld([0, -1.45, 0.05], SCENE5_PORT_POSE);

export const SCENE5_SHOTS: Shot[] = [
  {
    name: "05A Weightless elegance",
    from: 0,
    to: 90,
    position: [
      [0, 0.3, 10.4],
      [0.35, 0.34, 9.7],
    ],
    target: [
      [0, 0.1, 0],
      [0, 0.1, 0],
    ],
    lens: [LENS.portrait85, LENS.portrait85],
    shift: { x: -0.17, y: 0, compactX: 0, compactY: 0.12 },
    ease: "softTransition",
  },
  {
    name: "05B Cordless freedom",
    from: 90,
    to: 180,
    position: [
      [portWorld[0] + 0.95, portWorld[1] - 0.55, portWorld[2] + 1.6],
      [portWorld[0] + 0.55, portWorld[1] - 0.4, portWorld[2] + 1.85],
    ],
    target: [
      [portWorld[0], portWorld[1] + 0.25, portWorld[2]],
      [portWorld[0], portWorld[1] + 0.15, portWorld[2]],
    ],
    lens: [LENS.portrait85, LENS.portrait85],
    shift: { x: 0.12, y: 0, compactX: 0, compactY: -0.1 },
    ease: "cinematicGlide",
  },
  {
    name: "05C Designed around you",
    from: 180,
    to: 300,
    position: [
      [3.3, 1.55, 7.2],
      [2.85, 1.35, 6.35],
    ],
    target: [
      [0, 0.55, 0.1],
      [0, 0.5, 0.1],
    ],
    lens: [LENS.normal50, LENS.normal50],
    shift: { x: -0.12, y: 0.04, compactX: 0, compactY: 0.1 },
    ease: "luxurySettle",
  },
];

// ─── Scene 06 · The Definitive Hero ───────────────────────────────────────────
const HERO_ANGLE = (35 * Math.PI) / 180;
export const SCENE6_SHOTS: Shot[] = [
  {
    name: "06 Hero portrait",
    from: 0,
    to: 180,
    position: [
      [Math.sin(HERO_ANGLE) * 12.4, 1.55, Math.cos(HERO_ANGLE) * 12.4],
      [Math.sin(HERO_ANGLE) * 11.7, 1.48, Math.cos(HERO_ANGLE) * 11.7],
    ],
    target: [
      [0, 0.52, 0.1],
      [0, 0.52, 0.1],
    ],
    lens: [LENS.portrait85, LENS.portrait85],
    shift: { x: -0.2, y: 0, compactX: 0, compactY: 0.15 },
    ease: "luxurySettle",
  },
];
