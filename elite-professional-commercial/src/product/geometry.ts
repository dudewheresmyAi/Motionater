import { CatmullRomCurve3, Shape, Vector2, Vector3 } from "three";

/**
 * Parametric digital-twin dimensions (scene units; 1 unit ≈ 52 mm).
 * Overall length ≈ 2.98 units (≈155 mm) — a believable 150 g handheld wand.
 */
export const OVAL = 0.78; // depth/width ratio of the handle cross-section
export const HEAD_Y = 1.02; // centre of the optical head
export const BODY_BOTTOM = -1.58;
export const BODY_TOP = 1.378;
export const NECK_Y = 0.6;
export const LOGO_Y: [number, number] = [0.14, 0.38];
export const WIFI_Y = -0.04;

/** Silhouette control points (radius, y). Smoothed with a Catmull-Rom spline. */
const CONTROL: Array<[number, number]> = [
  [0.0, -1.58],
  [0.14, -1.572],
  [0.225, -1.545],
  [0.262, -1.48],
  [0.276, -1.32],
  [0.284, -0.9],
  [0.28, -0.35],
  [0.266, 0.1],
  [0.256, 0.42],
  [0.27, 0.66],
  [0.31, 0.82],
  [0.348, 0.95],
  [0.36, 1.04],
  [0.352, 1.14],
  [0.318, 1.235],
  [0.255, 1.31],
  [0.15, 1.362],
  [0.0, 1.378],
];

export const bodyProfile = (): Vector2[] => {
  const curve = new CatmullRomCurve3(
    CONTROL.map(([r, y]) => new Vector3(r, y, 0)),
    false,
    "centripetal",
  );
  return curve.getPoints(140).map((p) => new Vector2(Math.max(0, p.x), p.y));
};

const PROFILE = bodyProfile();

/** Radius of the body silhouette at height y (linear search on the sampled profile). */
export const radiusAt = (y: number): number => {
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const a = PROFILE[i];
    const b = PROFILE[i + 1];
    if ((y >= a.y && y <= b.y) || (y <= a.y && y >= b.y)) {
      const t = (y - a.y) / (b.y - a.y || 1);
      return a.x + (b.x - a.x) * t;
    }
  }
  return 0;
};

/** Front (+Z) surface depth at height y. */
export const frontZ = (y: number) => radiusAt(y) * OVAL;

/** Optical assembly (on the −Z face of the head). */
export const LENS = {
  centerY: HEAD_Y,
  mountZ: -0.22,
  faceZ: -0.405,
  housingRadius: 0.2,
  glassRadius: 0.115,
  ledRadius: 0.159,
};

/** Cross-shaped button cluster outline (four flared, rounded arms). */
export const crossShape = (reach = 0.165, halfWidth = 0.056): Shape => {
  const w = halfWidth;
  const L = reach;
  const s = new Shape();
  s.moveTo(w, w);
  s.lineTo(w * 0.92, L - w);
  s.absarc(0, L - w, w * 0.92, 0, Math.PI, false);
  s.lineTo(-w, w);
  s.lineTo(-(L - w), w * 0.92);
  s.absarc(-(L - w), 0, w * 0.92, Math.PI / 2, (3 * Math.PI) / 2, false);
  s.lineTo(-w, -w);
  s.lineTo(-w * 0.92, -(L - w));
  s.absarc(0, -(L - w), w * 0.92, Math.PI, 2 * Math.PI, false);
  s.lineTo(w, -w);
  s.lineTo(L - w, -w * 0.92);
  s.absarc(L - w, 0, w * 0.92, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(w, w);
  return s;
};

/** Rounded rectangle shape centred on the origin. */
export const roundedRect = (w: number, h: number, r: number): Shape => {
  const s = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
};

/** World-space anchors (product-local) used for HUD callouts. */
export const ANCHORS = {
  lensGlass: [0, HEAD_Y, LENS.faceZ - 0.03] as [number, number, number],
  lensRing: [LENS.housingRadius * 0.98, HEAD_Y + 0.02, LENS.faceZ + 0.02] as [number, number, number],
  sensor: [-0.19, HEAD_Y - 0.06, LENS.mountZ - 0.08] as [number, number, number],
  wifi: [0, WIFI_Y, frontZ(WIFI_Y) + 0.01] as [number, number, number],
  usbPort: [0, BODY_BOTTOM - 0.01, 0] as [number, number, number],
  battery: [0.22, -1.05, 0.12] as [number, number, number],
  logo: [0, (LOGO_Y[0] + LOGO_Y[1]) / 2, frontZ(0.32)] as [number, number, number],
  button: [0, HEAD_Y, frontZ(HEAD_Y) + 0.05] as [number, number, number],
};
