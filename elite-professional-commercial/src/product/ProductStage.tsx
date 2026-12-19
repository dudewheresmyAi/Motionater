import { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AgXToneMapping, PlaneGeometry } from "three";
import { useVideoConfig } from "remotion";
import { CinematicCamera } from "../camera/CinematicCamera";
import { CameraState } from "../utils/timeline";
import { createShadowTexture } from "../utils/canvasTextures";
import type { Vec3 } from "../utils/animation";

/** Linear workflow + filmic (AgX) tone mapping for neutral whites and rich blacks. */
const RendererSettings: React.FC<{ exposure: number }> = ({ exposure }) => {
  const gl = useThree((s) => s.gl);
  useLayoutEffect(() => {
    gl.toneMapping = AgXToneMapping;
    gl.toneMappingExposure = exposure;
  }, [gl, exposure]);
  return null;
};

/** Soft grounded contact shadow (no shadow-map flicker, fully deterministic). */
export const ContactShadow: React.FC<{ position: Vec3; scale: [number, number]; opacity: number }> = ({
  position,
  scale,
  opacity,
}) => {
  const tex = useMemo(() => createShadowTexture(), []);
  const geo = useMemo(() => new PlaneGeometry(1, 1), []);
  if (opacity <= 0.001) return null;
  return (
    <mesh geometry={geo} position={position} rotation={[-Math.PI / 2, 0, 0]} scale={[scale[0], scale[1], 1]} renderOrder={-1}>
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};

/** A WebGL plate: transparent canvas (backgrounds are graded in 2D underneath). */
export const ProductStage: React.FC<{
  camera: CameraState;
  exposure?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ camera, exposure = 1, style, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, ...style }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" }}
      dpr={1}
    >
      <RendererSettings exposure={exposure} />
      <CinematicCamera state={camera} width={width} height={height} />
      {children}
    </ThreeCanvas>
  );
};
