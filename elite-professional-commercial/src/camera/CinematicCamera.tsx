import { useLayoutEffect } from "react";
import { useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "three";
import { CameraState } from "../utils/timeline";
import { configureCamera } from "./projection";

/**
 * Applies a frame-derived CameraState to the R3F default camera.
 * Runs in a layout effect so it lands before @remotion/three draws the frame.
 */
export const CinematicCamera: React.FC<{ state: CameraState; width: number; height: number }> = ({
  state,
  width,
  height,
}) => {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  useLayoutEffect(() => {
    configureCamera(camera, state, width, height);
  });
  return null;
};
