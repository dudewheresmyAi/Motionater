import { PerspectiveCamera, Vector3 } from "three";
import { CameraState } from "../utils/timeline";
import { focalToVerticalFov } from "./LensPresets";
import type { Vec3 } from "../utils/animation";

const DESIGN_ASPECT = 16 / 9;

/**
 * Configure a three.js camera from a CameraState for any output aspect.
 * Compact formats (vertical / square / 4:5) widen the vertical FOV so the
 * product keeps its scale relative to the frame's short side (intelligent
 * reframing rather than a crop), and use their own lens shift.
 */
export const configureCamera = (
  cam: PerspectiveCamera,
  state: CameraState,
  width: number,
  height: number,
) => {
  const aspect = width / height;
  const compact = aspect < 1.2;
  let fov = focalToVerticalFov(state.focalLength);
  if (aspect < DESIGN_ASPECT) {
    const k = Math.pow(DESIGN_ASPECT / aspect, compact ? 0.62 : 1);
    fov = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 180) / Math.PI;
  }
  cam.fov = fov;
  cam.aspect = aspect;
  cam.near = 0.01;
  cam.far = 200;
  cam.position.set(...state.position);
  cam.up.set(0, 1, 0);
  cam.lookAt(...state.target);
  const sx = compact ? state.compactShiftX : state.shiftX;
  const sy = compact ? state.compactShiftY : state.shiftY;
  if (sx !== 0 || sy !== 0) {
    cam.setViewOffset(width, height, -sx * width, sy * height, width, height);
  } else {
    cam.clearViewOffset();
  }
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
};

const scratchCam = new PerspectiveCamera();
const v = new Vector3();

/** Project a world-space point to pixel coordinates for 2D overlays (HUD anchoring). */
export const projectToScreen = (
  state: CameraState,
  point: Vec3,
  width: number,
  height: number,
): { x: number; y: number; visible: boolean } => {
  configureCamera(scratchCam, state, width, height);
  v.set(...point).project(scratchCam);
  return {
    x: (v.x * 0.5 + 0.5) * width,
    y: (-v.y * 0.5 + 0.5) * height,
    visible: v.z < 1 && v.z > -1,
  };
};
