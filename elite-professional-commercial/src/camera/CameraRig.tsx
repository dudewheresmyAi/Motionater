import { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { evaluateShots, Shot } from "../utils/timeline";

/** Evaluate the scene's shot list at the current scene-local frame. */
export const useCameraRig = (shots: Shot[]) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const state = useMemo(() => evaluateShots(shots, frame), [shots, frame]);
  return { state, width, height, frame };
};
