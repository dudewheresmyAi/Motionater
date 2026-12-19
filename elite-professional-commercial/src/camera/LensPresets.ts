/** Full-frame sensor height (mm) used to convert focal length → vertical FOV. */
export const SENSOR_HEIGHT_MM = 24;

export const LENS = {
  macro100: 100,
  portrait85: 85,
  feature70: 70,
  normal50: 50,
  wide35: 35,
} as const;

export const focalToVerticalFov = (focalMm: number): number =>
  (2 * Math.atan(SENSOR_HEIGHT_MM / (2 * focalMm)) * 180) / Math.PI;
